"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [dropshippingItems, setDropshippingItems] = useState([]);
  const [cartId, setCartId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [deliveryZone, setDeliveryZone] = useState("IN");

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  // Initialize cart ID from localStorage
  useEffect(() => {
    const savedCartId = localStorage.getItem("cart_id");
    if (savedCartId) {
      setCartId(savedCartId);
    }
  }, []);

  // Create a new cart
  const createCart = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1.0/customers/carts/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();
      if (result.success && result.data) {
        const newCartId = result.data.id;
        setCartId(newCartId);
        localStorage.setItem("cart_id", newCartId);
        return newCartId;
      }
      throw new Error("Failed to create cart");
    } catch (err) {
      console.error("Error creating cart:", err);
      setError(err.message);
      return null;
    }
  };

  // Fetch cart items (regular + dropshipping)
  const fetchCartItems = async (currentCartId = cartId) => {
    if (!currentCartId) {
      setCartItems([]);
      setDropshippingItems([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch items, cart details, and products in parallel
      const [itemsResponse, cartResponse, productsResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/api/v1.0/customers/carts/${currentCartId}/items/`),
        fetch(`${API_BASE_URL}/api/v1.0/customers/carts/${currentCartId}/`),
        fetch(`${API_BASE_URL}/api/v1.0/customers/products/?page_size=500`),
      ]);

      const itemsResult = await itemsResponse.json();

      if (!itemsResponse.ok) {
        const action = itemsResult.details?.action;
        if (itemsResponse.status === 404 || itemsResponse.status === 400 || action === 'create_new_cart') {
          localStorage.removeItem("cart_id");
          setCartId(null);
          setCartItems([]);
          setDropshippingItems([]);
          return;
        }
        throw new Error(itemsResult.message || "Failed to fetch cart items");
      }

      // Build variant_id → product map from products API
      let variantProductMap = {};
      let productNameMap = {};
      let productIdMap = {};
      if (productsResponse.ok) {
        const productsResult = await productsResponse.json();
        const products = productsResult.data?.results || productsResult.results || [];
        for (const p of products) {
          const featureImg = p.images?.find((img) => img.is_feature) || p.images?.[0];
          const productInfo = {
            id: p.id,
            name: p.name || "",
            slug: p.slug || "",
            image: featureImg?.image || null,
          };
          // Map by product id for direct lookup
          if (p.id) {
            productIdMap[p.id] = productInfo;
          }
          // Map each variant id to this product (from detail API's variants array)
          if (p.variants && Array.isArray(p.variants)) {
            for (const v of p.variants) {
              variantProductMap[v.id] = productInfo;
            }
          }
          // Map default_variant id
          if (p.default_variant?.id) {
            variantProductMap[p.default_variant.id] = productInfo;
          }
          // Map by product name for fallback matching
          if (p.name) {
            productNameMap[p.name.toLowerCase()] = productInfo;
          }
        }
      }

      // Parse cart items and enrich with product data
      let items = [];
      if (itemsResult.success && Array.isArray(itemsResult.data)) {
        items = itemsResult.data;
      } else if (Array.isArray(itemsResult.data)) {
        items = itemsResult.data;
      } else if (Array.isArray(itemsResult)) {
        items = itemsResult;
      }

      // Enrich each cart item with product info and fallback image
      const enrichedItems = items.map((item) => {
        const variantId = item.variant?.id;
        let productInfo = variantProductMap[variantId];

        // Fallback: look up by product id
        if (!productInfo && item.product?.id) {
          productInfo = productIdMap[item.product.id];
        }

        // Fallback: try matching by variant name (variant name often contains product name)
        if (!productInfo && item.variant?.name) {
          const variantName = item.variant.name.toLowerCase();
          for (const [pName, pInfo] of Object.entries(productNameMap)) {
            if (variantName.includes(pName) || pName.includes(variantName)) {
              productInfo = pInfo;
              break;
            }
          }
        }

        const enriched = { ...item };

        // Add or fill missing product info
        if (!enriched.product && productInfo) {
          enriched.product = { id: productInfo.id, name: productInfo.name, slug: productInfo.slug };
        } else if (enriched.product && productInfo) {
          if (!enriched.product.id) enriched.product = { ...enriched.product, id: productInfo.id };
          if (!enriched.product.name) enriched.product = { ...enriched.product, name: productInfo.name };
          if (!enriched.product.slug) enriched.product = { ...enriched.product, slug: productInfo.slug };
        }

        // If variant has no image, use product feature image
        if (enriched.variant && !enriched.variant.image && productInfo?.image) {
          enriched.variant = { ...enriched.variant, image: productInfo.image };
        }

        return enriched;
      });

      setCartItems(enrichedItems);

      // Process cart response for dropshipping items
      if (cartResponse.ok) {
        const cartResult = await cartResponse.json();
        const ds = cartResult.dropshipping_items || cartResult.data?.dropshipping_items || [];
        setDropshippingItems(Array.isArray(ds) ? ds : []);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
      setError(err.message);
      setCartItems([]);
      setDropshippingItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Add item to cart (or update quantity)
  const addToCart = async (variantId, quantity = 1, retryCount = 0) => {
    setLoading(true);
    setError(null);

    try {
      let currentCartId = cartId;

      // Create cart if doesn't exist
      if (!currentCartId) {
        currentCartId = await createCart();
        if (!currentCartId) {
          throw new Error("Failed to create cart");
        }
      }

      const response = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/carts/${currentCartId}/items/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            variant_id: variantId,
            quantity: quantity,
          }),
        }
      );

      const result = await response.json();

      // Handle invalid cart ID error
      if (!response.ok) {
        // Check if it's an invalid cart ID error
        const errorMessage = result.message || result.details?.[0] || result.details?.error || result.error || "";
        const action = result.details?.action;

        // Check for invalid cart ID (malformed UUID or non-existent cart)
        if ((errorMessage.includes("Invalid cart ID") ||
             errorMessage.includes("Invalid cart") ||
             action === 'create_new_cart') && retryCount < 1) {
          // Clear old cart ID
          localStorage.removeItem("cart_id");
          setCartId(null);

          // Create new cart and retry once
          const newCartId = await createCart();
          if (newCartId) {
            setLoading(false);
            return addToCart(variantId, quantity, retryCount + 1);
          }
        }

        throw new Error(errorMessage || "Failed to add item to cart");
      }

      // Check if backend created a new cart (auto-recovery)
      if (result.new_cart_id) {
        setCartId(result.new_cart_id);
        localStorage.setItem("cart_id", result.new_cart_id);
      }

      if (result.success && Array.isArray(result.data)) {
        // Refresh cart to get enriched items with product images
        await fetchCartItems(currentCartId);
        return { success: true, data: result.data };
      } else if (Array.isArray(result)) {
        await fetchCartItems(currentCartId);
        return { success: true, data: result };
      }

      return { success: true };
    } catch (err) {
      console.error("Error adding to cart:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Update item quantity
  const updateQuantity = async (itemId, newQuantity) => {
    if (!cartId) return;
    const quantity = Math.max(1, parseInt(newQuantity, 10) || 1);

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/carts/${cartId}/items/${itemId}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ quantity }),
        }
      );

      if (!response.ok) {
        // Handle invalid cart
        if (response.status === 404 || response.status === 400) {
          localStorage.removeItem("cart_id");
          setCartId(null);
          setCartItems([]);
          return;
        }
        throw new Error("Failed to update quantity");
      }

      await fetchCartItems();
    } catch (err) {
      console.error("Error updating quantity:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Remove item from cart
  const removeFromCart = async (itemId) => {
    if (!cartId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/carts/${cartId}/items/${itemId}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        // Handle invalid cart
        if (response.status === 404 || response.status === 400) {
          localStorage.removeItem("cart_id");
          setCartId(null);
          setCartItems([]);
          return;
        }
        throw new Error("Failed to remove item");
      }

      await fetchCartItems();
    } catch (err) {
      console.error("Error removing item:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Add a Droploo exclusive product to the cart
  const addDropshippingToCart = async ({ productId, droplooImageId, size, color, unitPrice, quantity = 1 }) => {
    setLoading(true);
    setError(null);
    try {
      let currentCartId = cartId;
      if (!currentCartId) {
        currentCartId = await createCart();
        if (!currentCartId) throw new Error("Failed to create cart");
      }

      const response = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/carts/${currentCartId}/add-dropshipping/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            product_id: productId,
            droploo_image_id: droplooImageId,
            size,
            color,
            unit_price: unitPrice,
            quantity,
          }),
        }
      );

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to add exclusive item to cart");

      const ds = result.data?.dropshipping_items || [];
      setDropshippingItems(Array.isArray(ds) ? ds : []);
      return { success: true };
    } catch (err) {
      console.error("Error adding exclusive item to cart:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Remove a Droploo exclusive item from the cart
  const removeDropshippingFromCart = async (itemId) => {
    if (!cartId) return;
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/carts/${cartId}/remove-dropshipping/${itemId}/`,
        { method: "DELETE" }
      );
      if (response.ok) {
        const result = await response.json();
        const ds = result.data?.dropshipping_items || [];
        setDropshippingItems(Array.isArray(ds) ? ds : []);
      }
    } catch (err) {
      console.error("Error removing exclusive item:", err);
    } finally {
      setLoading(false);
    }
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    setDropshippingItems([]);
    setCartId(null);
    localStorage.removeItem("cart_id");
  };

  // Refresh cart
  const refreshCart = () => {
    if (cartId) {
      fetchCartItems();
    }
  };

  // Load cart on mount
  useEffect(() => {
    if (cartId) {
      fetchCartItems();
    }
  }, [cartId]);

  const cartCount =
    cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0) +
    dropshippingItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

  // Checkout function with full customer info sync (authenticated + guest)
  const checkout = async (cartId, paymentMethod, area, shippingAddress, guestData = null, deliveryMethod = null) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("access_token") || localStorage.getItem("access");
      const headers = {
        "Content-Type": "application/json",
      };

      // Keep local google_profile synced with checkout customer details
      if (guestData) {
        try {
          const rawGp = localStorage.getItem("google_profile");
          if (rawGp) {
            const gp = JSON.parse(rawGp);
            localStorage.setItem(
              "google_profile",
              JSON.stringify({
                ...gp,
                name: guestData.name || gp.name || "",
                email: guestData.email || gp.email || "",
                phone: guestData.phone || gp.phone || "",
                shipping_address: shippingAddress || gp.shipping_address || "",
              })
            );
          }
        } catch {
          /* ignore */
        }
      }

      if (token) {
        headers["Authorization"] = `JWT ${token}`;

        // Sync customer name, email, phone & shipping_address to backend profile BEFORE creating order
        // because backend links order.customer = Customer(user=request.user) for authenticated orders
        if (guestData) {
          try {
            await fetch(`${API_BASE_URL}/auth/users/me/`, {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
                Authorization: `JWT ${token}`,
              },
              body: JSON.stringify({
                customer: {
                  name: (guestData.name || "").trim().slice(0, 20),
                  email: (guestData.email || "").trim(),
                  phone: (guestData.phone || "").trim(),
                  shipping_address: shippingAddress,
                },
              }),
            });
          } catch (syncErr) {
            console.warn("Could not sync customer profile before order:", syncErr);
          }
        }
      }

      const requestBody = {
        cart_id: cartId,
        payment_method: paymentMethod,
        area: area,
        shipping_address: shippingAddress,
      };

      if (deliveryMethod) {
        requestBody.delivery_method = deliveryMethod;
      }

      if (guestData) {
        requestBody.name = (guestData.name || "").trim();
        requestBody.email = (guestData.email || "").trim();
        requestBody.phone = (guestData.phone || "").trim();
      }

      let response = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/orders/`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(requestBody),
        }
      );

      // If token was invalid/expired, fallback to guest order creation so name, phone, email & address still go through
      if ((response.status === 401 || response.status === 403) && token && guestData) {
        const guestHeaders = { "Content-Type": "application/json" };
        response = await fetch(
          `${API_BASE_URL}/api/v1.0/customers/orders/`,
          {
            method: "POST",
            headers: guestHeaders,
            body: JSON.stringify(requestBody),
          }
        );
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || result.error || "Checkout failed");
      }

      // Clear cart on success
      clearCart();

      // If online payment, return gateway URL
      if (paymentMethod === "OP" && result.GatewayPageURL) {
        return {
          success: true,
          paymentGatewayUrl: result.GatewayPageURL,
        };
      }

      // For COD, return success
      return {
        success: true,
        order: result,
      };
    } catch (err) {
      console.error("Checkout error:", err);
      setError(err.message);
      return {
        success: false,
        error: err.message,
      };
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        dropshippingItems,
        cartId,
        cartCount,
        loading,
        error,
        addToCart,
        updateQuantity,
        removeFromCart,
        addDropshippingToCart,
        removeDropshippingFromCart,
        clearCart,
        refreshCart,
        fetchCartItems,
        checkout,
        isSidebarOpen,
        openSidebar,
        closeSidebar,
        toggleSidebar,
        deliveryZone,
        setDeliveryZone,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
