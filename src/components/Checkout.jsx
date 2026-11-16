"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { trackPurchase, trackInitiateCheckout } from "@/lib/metaPixel";
import { pushBeginCheckout } from "@/lib/dataLayer";
import OrderBumps from "@/components/OrderBumps";
import { formatMoney } from "@/lib/money";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";

const DELIVERY_LABELS = {
  steadfast: { name: "Steadfast", eta: "2–3 business days", icon: "ph-truck" },
  pathao: { name: "Pathao", eta: "1–2 business days", icon: "ph-motorcycle" },
  custom: { name: "Custom Delivery", eta: "Varies", icon: "ph-package" },
};

/* ─── Reusable Field ─── */
const Field = ({ label, required, children, hint }) => (
  <div className="mb-20">
    <label
      className="d-block fw-medium text-neutral-900 mb-8"
      style={{ fontSize: "14px" }}
    >
      {label}
      {required && <span className="text-danger ms-4">*</span>}
    </label>
    {children}
    {hint && (
      <span className="d-block mt-4 text-gray-400" style={{ fontSize: "12px" }}>
        {hint}
      </span>
    )}
  </div>
);

const Checkout = () => {
  const router = useRouter();
  const { cartItems, dropshippingItems, cartId, checkout, loading, deliveryZone, setDeliveryZone } = useCart();
  const { user: authUser, checkAuth } = useAuth();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  const [selectedPayment, setSelectedPayment] = useState("COD");
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [availableMethods, setAvailableMethods] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token") || localStorage.getItem("access");
    const rawGp = localStorage.getItem("google_profile");
    let gp = null;
    try {
      gp = rawGp ? JSON.parse(rawGp) : null;
    } catch {
      gp = null;
    }

    if (token || authUser || gp) {
      setIsAuthenticated(true);
    }

    if (authUser || gp) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || authUser?.name || authUser?.customer?.name || gp?.name || "",
        email: prev.email || authUser?.email || authUser?.customer?.email || gp?.email || "",
        phone: prev.phone || (authUser?.customer?.phone || gp?.phone || "").trim(),
        address: prev.address || authUser?.customer?.shipping_address || gp?.shipping_address || "",
      }));
    }

    if (token) {
      fetchUserData();
    }
  }, [authUser]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/v1.0/stores/delivery/available-methods/`)
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (data?.methods?.length) {
          setAvailableMethods(data.methods);
          setSelectedDelivery(data.methods[0]);
        }
      })
      .catch(() => {});
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("access_token") || localStorage.getItem("access");
      if (!token) return;
      const response = await fetch(`${API_BASE_URL}/auth/users/me/`, {
        headers: { Authorization: `JWT ${token}` },
      });
      if (response.ok) {
        const raw = await response.json();
        const data = raw?.data ?? raw;
        setUserData(data);
        let gp = null;
        try {
          const rawGp = localStorage.getItem("google_profile");
          gp = rawGp ? JSON.parse(rawGp) : null;
        } catch {
          gp = null;
        }
        const cust = data?.customer || {};
        setFormData((prev) => ({
          ...prev,
          name: prev.name || gp?.name || cust.name || data?.name || data?.username || "",
          email: prev.email || gp?.email || cust.email || data?.email || "",
          phone: prev.phone || (cust.phone || gp?.phone || "").trim(),
          address: prev.address || cust.shipping_address || gp?.shipping_address || "",
        }));
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  /* ─── Calculations ─── */
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.discounted_price || 0),
    0
  );
  const exclusiveSubtotal = dropshippingItems.reduce(
    (sum, item) => sum + (parseFloat(item.subtotal) || 0),
    0
  );
  const totalDiscount = cartItems.reduce((sum, item) => {
    const originalPrice = (item.variant?.price || 0) * item.quantity;
    return sum + (originalPrice - (item.discounted_price || 0));
  }, 0);
  const shippingCharge = deliveryZone === "IN" ? 60 : 120;
  const total = subtotal + exclusiveSubtotal + shippingCharge;
  const totalItems = cartItems.length + dropshippingItems.length;

  /* ─── Build Pixel content list (covers both regular + dropshipping) ─── */
  const buildPixelContents = () => {
    const regular = cartItems
      .map((item) => {
        const quantity = Number(item.quantity) || 1;
        const lineTotal = Number(item.discounted_price ?? item.total_price ?? 0);
        return {
          product: item.product,
          variant: item.variant,
          quantity,
          itemPrice: quantity ? lineTotal / quantity : lineTotal,
        };
      })
      .filter((entry) => entry.product || entry.variant);

    const exclusive = dropshippingItems
      .map((item) => {
        const quantity = Number(item.quantity) || 1;
        const lineTotal = parseFloat(item.subtotal) || 0;
        const productId = item.product_id || item.product?.id || item.id;
        return {
          contentId: productId ? String(productId) : null,
          product: item.product || {
            id: productId,
            name: item.product_name,
            sku: item.product_code,
          },
          variant: item.droploo_image_id
            ? { sku: `droploo-${item.droploo_image_id}` }
            : undefined,
          quantity,
          itemPrice: quantity ? lineTotal / quantity : lineTotal,
        };
      })
      .filter((entry) => entry.contentId || entry.product);

    return [...regular, ...exclusive];
  };

  /* ─── Build GTM dataLayer items (covers both regular + dropshipping) ─── */
  const buildDataLayerItems = () => {
    const regular = cartItems.map((item) => {
      const qty = Number(item.quantity) || 1;
      const lineTotal = Number(item.discounted_price ?? item.total_price ?? 0);
      const name =
        item.product?.name ||
        item.variant?.product_name ||
        item.product_name ||
        "";
      return {
        id: item.product?.id ?? item.variant?.product ?? item.id,
        name,
        price: qty ? lineTotal / qty : lineTotal,
        quantity: qty,
        category: item.product?.category?.name || "",
      };
    });
    const exclusive = dropshippingItems.map((item) => {
      const qty = Number(item.quantity) || 1;
      const lineTotal = parseFloat(item.subtotal) || 0;
      return {
        id: item.product_id || item.product?.id || item.id,
        name: item.product_name || item.product?.name || "",
        price: qty ? lineTotal / qty : lineTotal,
        quantity: qty,
        category: item.size || item.color || "",
      };
    });
    return [...regular, ...exclusive].filter((i) => i.id != null);
  };

  /* ─── Fire InitiateCheckout once when checkout page loads with items ─── */
  const [icFired, setIcFired] = useState(false);
  useEffect(() => {
    if (icFired) return;
    if (totalItems === 0) return;
    const contents = buildPixelContents();
    if (!contents.length) return;
    trackInitiateCheckout({
      contents,
      value: total,
      numItems: contents.reduce((sum, c) => sum + (Number(c.quantity) || 1), 0),
    });
    pushBeginCheckout({
      items: buildDataLayerItems(),
      value: subtotal + exclusiveSubtotal,
    });
    setIcFired(true);
  }, [totalItems, total, icFired]);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const normalizeBdPhone = (phoneStr) => {
    const digits = (phoneStr || "").replace(/\D/g, "");
    if (digits.startsWith("880") && digits.length === 13) {
      return digits.slice(2);
    }
    if (digits.length === 10 && digits.startsWith("1")) {
      return "0" + digits;
    }
    return digits;
  };

  const validateForm = () => {
    const required = ["name", "email", "phone", "address"];
    for (const field of required) {
      if (!formData[field] || !String(formData[field]).trim()) {
        toast.error(
          `Please fill in ${field.replace(/([A-Z])/g, " $1").toLowerCase()}`
        );
        return false;
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      toast.error("Please enter a valid email address");
      return false;
    }
    const normalizedPhone = normalizeBdPhone(formData.phone);
    if (!/^01[3-9]\d{8}$/.test(normalizedPhone)) {
      toast.error("Please enter a valid Bangladesh phone number (01XXXXXXXXX)");
      return false;
    }
    return true;
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!cartId || totalItems === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const paymentMethodMap = { COD: "COD", payment2: "OP", payment3: "OP" };
      const paymentMethod = paymentMethodMap[selectedPayment] || "COD";
      const normalizedPhone = normalizeBdPhone(formData.phone);
      const customerData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: normalizedPhone,
      };
      const result = await checkout(
        cartId,
        paymentMethod,
        deliveryZone,
        formData.address.trim(),
        customerData,
        selectedDelivery
      );
      if (result.success && checkAuth) {
        checkAuth();
      }
      if (result.success) {
        // Track Purchase for Facebook catalogue matching (covers both regular + dropshipping)
        const purchaseContents = buildPixelContents();

        if (purchaseContents.length > 0) {
          trackPurchase({
            contents: purchaseContents,
            value: total,
            numItems: purchaseContents.reduce(
              (sum, item) => sum + (Number(item.quantity) || 1),
              0
            ),
          });
        }

        // Stash GTM purchase payload for order-success page to fire `purchase` dataLayer event
        try {
          const orderObj = result.order || {};
          const txId =
            orderObj.transaction_id ||
            orderObj.order_id ||
            orderObj.id ||
            orderObj.data?.id ||
            orderObj.data?.order_id ||
            orderObj.data?.transaction_id ||
            orderObj.order?.id ||
            "";
          const payload = {
            transactionId: String(txId || Date.now()),
            items: buildDataLayerItems(),
            value: total,
            shipping: shippingCharge,
            tax: 0,
            newCustomer: !isAuthenticated,
            userData: {
              first_name:
                (formData.name || userData?.customer?.name || "")?.split(" ")?.[0] || "",
              email:
                (formData.email || userData?.customer?.email || userData?.email || "") || "",
              phone:
                (normalizedPhone || userData?.customer?.phone || "") || "",
              street: formData.address || "",
              city: "",
              region: deliveryZone === "IN" ? "BD-13" : "",
              postal_code: "",
              country: "BD",
            },
          };
          sessionStorage.setItem("dl_purchase", JSON.stringify(payload));
        } catch {
          /* ignore */
        }

        if (result?.order?.data?.GatewayPageURL) {
          toast.success("Redirecting to payment gateway...");
          window.location.href = result.order.data.GatewayPageURL;
        } else {
          toast.success("Order placed successfully!");
          router.push("/order-success");
        }
      } else {
        toast.error(result.error || "Checkout failed. Please try again.");
        setTimeout(() => router.push("/order-failed"), 1500);
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("An error occurred during checkout");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "common-input rounded-8";

  /* ─── Empty / Loading State ─── */
  if (loading || totalItems === 0) {
    return (
      <section style={{ background: "#f5f7f6", minHeight: "60vh" }}>
        <div className="container container-lg py-80">
          <div className="text-center">
            {loading ? (
              <div
                className="spinner-border"
                role="status"
                style={{ color: "var(--main-600)" }}
              >
                <span className="visually-hidden">Loading...</span>
              </div>
            ) : (
              <div>
                <i
                  className="ph ph-shopping-cart-simple"
                  style={{ fontSize: "64px", color: "#ccc" }}
                />
                <h5 className="mt-16 text-gray-500">Your cart is empty</h5>
                <Link
                  href="/shop"
                  className="btn rounded-pill px-32 py-12 fw-semibold mt-16"
                  style={{ background: "var(--main-600)", color: "#fff" }}
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div className="container container-lg py-40">
        {/* Page Header */}
        <div className="d-flex align-items-center gap-12 mb-32">
          <Link
            href="/cart"
            className="d-flex align-items-center gap-6 text-gray-500"
            style={{ fontSize: "14px", textDecoration: "none" }}
          >
            <i className="ph ph-shopping-cart" style={{ fontSize: "18px" }} />
            Cart
          </Link>
          <i
            className="ph ph-caret-right text-gray-300"
            style={{ fontSize: "14px" }}
          />
          <span className="fw-semibold" style={{ color: "var(--main-600)", fontSize: "14px" }}>
            Checkout
          </span>
        </div>

        {/* Guest Banner */}
        {!isAuthenticated && (
          <div
            className="d-flex align-items-center gap-12 p-16 rounded-12 mb-24"
            style={{
              background: "rgba(41,158,96,0.06)",
              border: "1px solid rgba(41,158,96,0.15)",
            }}
          >
            <i
              className="ph ph-info"
              style={{ fontSize: "20px", color: "var(--main-600)" }}
            />
            <span style={{ fontSize: "14px", color: "#3d5248" }}>
              Checking out as guest.{" "}
              <Link
                href="/login"
                className="fw-semibold"
                style={{ color: "var(--main-600)" }}
              >
                Login
              </Link>{" "}
              for faster checkout next time.
            </span>
          </div>
        )}

        <form onSubmit={handleCheckout}>
          <div className="row g-4">
            {/* ══════════ LEFT COLUMN ══════════ */}
            <div className="col-lg-7">
              {/* ── Order Items Card ── */}
              <div
                className="bg-white rounded-16 p-24 mb-24"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
              >
                <div className="d-flex align-items-center gap-12 mb-20">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-10"
                    style={{
                      width: "36px",
                      height: "36px",
                      background: "rgba(41,158,96,0.1)",
                    }}
                  >
                    <i
                      className="ph ph-package"
                      style={{ fontSize: "18px", color: "var(--main-600)" }}
                    />
                  </div>
                  <h6 className="fw-semibold mb-0">
                    Order Items ({totalItems})
                  </h6>
                  <Link
                    href="/cart"
                    className="ms-auto fw-medium"
                    style={{ fontSize: "13px", color: "var(--main-600)" }}
                  >
                    Edit Cart
                  </Link>
                </div>

                <div className="d-flex flex-column gap-12">
                  {cartItems.map((item) => {
                    const originalPrice =
                      (item.variant?.price || 0) * item.quantity;
                    const hasDiscount =
                      originalPrice > (item.discounted_price || 0);

                    return (
                      <div
                        key={item.id}
                        className="d-flex align-items-center gap-16 p-12 rounded-12"
                        style={{ background: "#fafbfc", border: "1px solid #f0f0f0" }}
                      >
                        {/* Product Image */}
                        <div
                          className="flex-shrink-0 rounded-10 overflow-hidden"
                          style={{
                            width: "72px",
                            height: "72px",
                            background: "#fff",
                            border: "1px solid #eee",
                          }}
                        >
                          <img
                            src={
                              item.variant?.image
                                ? (item.variant.image.startsWith("http") ? item.variant.image : `${API_BASE_URL}${item.variant.image}`)
                                : "/assets/images/thumbs/placeholder.png"
                            }
                            alt={item.product?.name || item.variant?.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                            onError={(e) => {
                              e.target.src =
                                "/assets/images/thumbs/placeholder.png";
                            }}
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-grow-1" style={{ minWidth: 0 }}>
                          <h6
                            className="fw-semibold mb-2 text-truncate"
                            style={{ fontSize: "14px" }}
                          >
                            {item.product?.name || "Product"}{item.is_free_gift && <span className="ms-8 text-success" style={{fontSize:"11px"}}>FREE GIFT</span>}
                          </h6>
                          <span
                            className="d-block text-gray-500"
                            style={{ fontSize: "12px" }}
                          >
                            {item.variant?.name || "Variant"} &times;{" "}
                            {item.quantity}
                          </span>
                        </div>

                        {/* Price */}
                        <div className="text-end flex-shrink-0">
                          <span
                            className="d-block fw-bold"
                            style={{ fontSize: "15px", color: "#1a1a2e" }}
                          >
                            ৳{formatMoney(item.discounted_price)}
                          </span>
                          {hasDiscount && (
                            <span
                              className="text-decoration-line-through text-gray-400"
                              style={{ fontSize: "12px" }}
                            >
                              ৳{formatMoney(originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Exclusive Products */}
                  {dropshippingItems.map((item) => (
                    <div
                      key={`exclusive-${item.id}`}
                      className="d-flex align-items-center gap-16 p-12 rounded-12 position-relative"
                      style={{ background: "#fafbfc", border: "1px solid #f0f0f0" }}
                    >
                      {/* Badge */}
                      <div className="position-absolute" style={{ top: "8px", right: "8px" }}>
                        <span
                          className="badge bg-danger-600 text-white"
                          style={{ fontSize: "10px", padding: "3px 8px" }}
                        >
                          Exclusive
                        </span>
                      </div>

                      {/* Product Image */}
                      <div
                        className="flex-shrink-0 rounded-10 overflow-hidden"
                        style={{
                          width: "72px",
                          height: "72px",
                          background: "#fff",
                          border: "1px solid #eee",
                        }}
                      >
                        <img
                          src={
                            item.product_image_url
                              ? (item.product_image_url.startsWith("http") ? item.product_image_url : `${API_BASE_URL}${item.product_image_url}`)
                              : "/assets/images/thumbs/placeholder.png"
                          }
                          alt={item.product_name || "Exclusive Product"}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                          onError={(e) => {
                            e.target.src = "/assets/images/thumbs/placeholder.png";
                          }}
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-grow-1" style={{ minWidth: 0 }}>
                        <h6
                          className="fw-semibold mb-2 text-truncate"
                          style={{ fontSize: "14px" }}
                        >
                          {item.product_name || "Exclusive Product"}
                        </h6>
                        <span
                          className="d-block text-gray-500"
                          style={{ fontSize: "12px" }}
                        >
                          {[item.size, item.color].filter(Boolean).join(" / ") || "N/A"} &times;{" "}
                          {item.quantity}
                        </span>
                      </div>

                      {/* Price */}
                      <div className="text-end flex-shrink-0">
                        <span
                          className="d-block fw-bold"
                          style={{ fontSize: "15px", color: "#1a1a2e" }}
                        >
                          ৳{formatMoney(item.subtotal)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Shipping Details Card ── */}
              <div
                className="bg-white rounded-16 p-24"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
              >
                <div className="d-flex align-items-center gap-12 mb-20">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-10"
                    style={{
                      width: "36px",
                      height: "36px",
                      background: "rgba(41,158,96,0.1)",
                    }}
                  >
                    <i
                      className="ph ph-map-pin"
                      style={{ fontSize: "18px", color: "var(--main-600)" }}
                    />
                  </div>
                  <h6 className="fw-semibold mb-0">
                    {isAuthenticated
                      ? "Shipping Information"
                      : "Your Details"}
                  </h6>
                </div>

                {/* Authenticated user info */}
                {isAuthenticated && (formData.name || formData.email) && (
                  <div
                    className="d-flex align-items-center gap-12 p-14 rounded-10 mb-20"
                    style={{
                      background: "rgba(41,158,96,0.05)",
                      border: "1px solid rgba(41,158,96,0.12)",
                    }}
                  >
                    <i
                      className="ph-fill ph-check-circle"
                      style={{ fontSize: "20px", color: "var(--main-600)" }}
                    />
                    <div style={{ fontSize: "13px" }}>
                      <span className="fw-semibold d-block" style={{ color: "#2d4a3e" }}>
                        Ordering as {formData.name || authUser?.name || "Customer"}
                      </span>
                      <span className="text-gray-500">
                        {formData.phone || "Please provide phone number below"}
                        {formData.email && ` | ${formData.email}`}
                      </span>
                    </div>
                  </div>
                )}

                {/* Customer contact fields (shown for both logged-in and guest users) */}
                <div className="row g-3 mb-8">
                  <div className="col-md-12">
                    <Field label="Full Name" required>
                      <input
                        type="text"
                        name="name"
                        className={inputClass}
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </Field>
                  </div>
                  <div className="col-md-6">
                    <Field label="Email Address" required>
                      <input
                        type="email"
                        name="email"
                        className={inputClass}
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Field>
                  </div>
                  <div className="col-md-6">
                    <Field label="Phone Number" required hint="Format: 01XXXXXXXXX">
                      <input
                        type="tel"
                        name="phone"
                        className={inputClass}
                        placeholder="01XXXXXXXXX"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </Field>
                  </div>
                </div>

                <Field label="Shipping Address" required>
                  <textarea
                    name="address"
                    className={inputClass}
                    placeholder="House/Flat no, Street, Area, City, Post Code"
                    rows={3}
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </Field>

                <div className="row g-3">
                  <div className="col-md-6">
                    <Field label="Delivery Area" required>
                      <select
                        value={deliveryZone}
                        onChange={(e) => setDeliveryZone(e.target.value)}
                        className={inputClass}
                        required
                      >
                        <option value="IN">Inside Dhaka (৳60)</option>
                        <option value="OUT">Outside Dhaka (৳120)</option>
                      </select>
                    </Field>
                  </div>
                  <div className="col-md-6">
                    <Field label="Order Notes">
                      <input
                        type="text"
                        name="notes"
                        className={inputClass}
                        placeholder="Special instructions..."
                        value={formData.notes}
                        onChange={handleInputChange}
                      />
                    </Field>
                  </div>
                </div>
              </div>
            </div>

            {/* ══════════ RIGHT COLUMN — ORDER SUMMARY ══════════ */}
            <div className="col-lg-5">
              <div
                className="bg-white rounded-16 p-24 position-sticky"
                style={{
                  top: "100px",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                }}
              >
                <OrderBumps />
                <h6 className="fw-semibold mb-20">Order Summary</h6>

                {/* Price Breakdown */}
                <div
                  className="p-16 rounded-12 mb-20"
                  style={{ background: "#fafbfc", border: "1px solid #f0f0f0" }}
                >
                  {subtotal > 0 && (
                    <div className="d-flex justify-content-between mb-12">
                      <span className="text-gray-500" style={{ fontSize: "14px" }}>
                        Products ({cartItems.length} items)
                      </span>
                      <span className="fw-medium" style={{ fontSize: "14px" }}>
                        ৳{formatMoney(subtotal)}
                      </span>
                    </div>
                  )}
                  {exclusiveSubtotal > 0 && (
                    <div className="d-flex justify-content-between mb-12">
                      <span className="text-gray-500" style={{ fontSize: "14px" }}>
                        Exclusive ({dropshippingItems.length} items)
                      </span>
                      <span className="fw-medium" style={{ fontSize: "14px" }}>
                        ৳{formatMoney(exclusiveSubtotal)}
                      </span>
                    </div>
                  )}
                  {totalDiscount > 0 && (
                    <div className="d-flex justify-content-between mb-12">
                      <span style={{ fontSize: "14px", color: "var(--main-600)" }}>
                        Discount
                      </span>
                      <span
                        className="fw-medium"
                        style={{ fontSize: "14px", color: "var(--main-600)" }}
                      >
                        -৳{formatMoney(totalDiscount)}
                      </span>
                    </div>
                  )}
                  <div className="d-flex justify-content-between mb-12">
                    <span className="text-gray-500" style={{ fontSize: "14px" }}>
                      Shipping
                    </span>
                    <span className="fw-medium" style={{ fontSize: "14px" }}>
                      ৳{formatMoney(shippingCharge)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "1px",
                      background: "#e8e8e8",
                      margin: "12px 0",
                    }}
                  />
                  <div className="d-flex justify-content-between">
                    <span className="fw-bold" style={{ fontSize: "17px" }}>
                      Total
                    </span>
                    <span
                      className="fw-bold"
                      style={{ fontSize: "17px", color: "var(--main-600)" }}
                    >
                      ৳{formatMoney(total)}
                    </span>
                  </div>
                </div>

                {/* Delivery Method */}
                {availableMethods.length > 0 && (
                  <div className="mb-20">
                    <label
                      className="d-block fw-medium text-neutral-900 mb-12"
                      style={{ fontSize: "14px" }}
                    >
                      Delivery Method
                    </label>
                    <div className="d-flex flex-column gap-10">
                      {availableMethods.map((method) => {
                        const info = DELIVERY_LABELS[method] || {
                          name: method,
                          eta: "",
                          icon: "ph-truck",
                        };
                        return (
                          <label
                            key={method}
                            className="d-flex align-items-center gap-12 p-14 rounded-10"
                            style={{
                              border: `1.5px solid ${selectedDelivery === method ? "var(--main-600)" : "#e8e8e8"}`,
                              background:
                                selectedDelivery === method
                                  ? "rgba(41,158,96,0.04)"
                                  : "#fff",
                              cursor: "pointer",
                            }}
                          >
                            <input
                              type="radio"
                              name="delivery"
                              checked={selectedDelivery === method}
                              onChange={() => setSelectedDelivery(method)}
                              style={{ accentColor: "var(--main-600)", width: "16px", height: "16px" }}
                            />
                            <div
                              className="d-flex align-items-center justify-content-center rounded-8"
                              style={{
                                width: "36px",
                                height: "36px",
                                background: "rgba(41,158,96,0.1)",
                                flexShrink: 0,
                              }}
                            >
                              <i
                                className={`ph ${info.icon}`}
                                style={{ fontSize: "18px", color: "var(--main-600)" }}
                              />
                            </div>
                            <div>
                              <span className="fw-semibold d-block" style={{ fontSize: "14px" }}>
                                {info.name}
                              </span>
                              {info.eta && (
                                <span className="text-gray-400" style={{ fontSize: "12px" }}>
                                  {info.eta}
                                </span>
                              )}
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Payment Method */}
                <div className="mb-20">
                  <label
                    className="d-block fw-medium text-neutral-900 mb-12"
                    style={{ fontSize: "14px" }}
                  >
                    Payment Method
                  </label>

                  {/* COD */}
                  <label
                    className="d-flex align-items-center gap-12 p-14 rounded-10 mb-10"
                    style={{
                      border: `1.5px solid ${selectedPayment === "COD" ? "var(--main-600)" : "#e8e8e8"}`,
                      background:
                        selectedPayment === "COD"
                          ? "rgba(41,158,96,0.04)"
                          : "#fff",
                      cursor: "pointer",
                    }}
                    htmlFor="COD"
                  >
                    <input
                      type="radio"
                      name="payment"
                      id="COD"
                      checked={selectedPayment === "COD"}
                      onChange={() => setSelectedPayment("COD")}
                      style={{ accentColor: "var(--main-600)", width: "16px", height: "16px" }}
                    />
                    <div
                      className="d-flex align-items-center justify-content-center rounded-8"
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "rgba(41,158,96,0.1)",
                        flexShrink: 0,
                      }}
                    >
                      <i
                        className="ph ph-money"
                        style={{ fontSize: "18px", color: "var(--main-600)" }}
                      />
                    </div>
                    <div>
                      <span
                        className="fw-semibold d-block"
                        style={{ fontSize: "14px" }}
                      >
                        Cash on Delivery
                      </span>
                      <span
                        className="text-gray-400"
                        style={{ fontSize: "12px" }}
                      >
                        Pay when you receive
                      </span>
                    </div>
                  </label>

                  {/* Online Payment */}
                  <label
                    className="d-flex align-items-center gap-12 p-14 rounded-10"
                    style={{
                      border: `1.5px solid ${selectedPayment === "payment2" ? "var(--main-600)" : "#e8e8e8"}`,
                      background:
                        selectedPayment === "payment2"
                          ? "rgba(41,158,96,0.04)"
                          : "#fff",
                      cursor: "pointer",
                    }}
                    htmlFor="payment2"
                  >
                    <input
                      type="radio"
                      name="payment"
                      id="payment2"
                      checked={selectedPayment === "payment2"}
                      onChange={() => setSelectedPayment("payment2")}
                      style={{ accentColor: "var(--main-600)", width: "16px", height: "16px" }}
                    />
                    <div
                      className="d-flex align-items-center justify-content-center rounded-8"
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "rgba(41,158,96,0.1)",
                        flexShrink: 0,
                      }}
                    >
                      <i
                        className="ph ph-credit-card"
                        style={{ fontSize: "18px", color: "var(--main-600)" }}
                      />
                    </div>
                    <div>
                      <span
                        className="fw-semibold d-block"
                        style={{ fontSize: "14px" }}
                      >
                        Online Payment
                      </span>
                      <span
                        className="text-gray-400"
                        style={{ fontSize: "12px" }}
                      >
                        Bkash / Nagad / Card via SSLCommerz
                      </span>
                    </div>
                  </label>
                </div>

                {/* Place Order Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || loading}
                  className="w-100 d-flex align-items-center justify-content-center gap-8 rounded-12 py-16 fw-semibold border-0"
                  style={{
                    background:
                      isSubmitting || loading ? "#8bc4a3" : "var(--main-600)",
                    color: "#fff",
                    fontSize: "16px",
                    boxShadow: "0 4px 16px rgba(41,158,96,0.3)",
                    cursor:
                      isSubmitting || loading ? "not-allowed" : "pointer",
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                      />
                      Processing...
                    </>
                  ) : (
                    <>
                      <i
                        className="ph ph-lock-simple"
                        style={{ fontSize: "18px" }}
                      />
                      Place Order — ৳{formatMoney(total)}
                    </>
                  )}
                </button>

                {/* Security Note */}
                <div className="d-flex align-items-center justify-content-center gap-8 mt-14">
                  <i
                    className="ph ph-shield-check"
                    style={{ fontSize: "14px", color: "var(--main-600)" }}
                  />
                  <span
                    className="text-gray-400"
                    style={{ fontSize: "12px" }}
                  >
                    Your payment is secure and encrypted
                  </span>
                </div>

                {/* Delivery Info */}
                <div
                  className="d-flex flex-column gap-10 mt-20 p-14 rounded-10"
                  style={{
                    background: "#fafbfc",
                    border: "1px solid #f0f0f0",
                  }}
                >
                  <div className="d-flex align-items-center gap-10">
                    <i
                      className="ph ph-truck"
                      style={{ fontSize: "16px", color: "var(--main-600)" }}
                    />
                    <span style={{ fontSize: "13px", color: "#3d5248" }}>
                      Estimated delivery: 2-5 business days
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-10">
                    <i
                      className="ph ph-arrow-counter-clockwise"
                      style={{ fontSize: "16px", color: "var(--main-600)" }}
                    />
                    <span style={{ fontSize: "13px", color: "#3d5248" }}>
                      Easy returns within 7 days
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-10">
                    <i
                      className="ph ph-phone"
                      style={{ fontSize: "16px", color: "var(--main-600)" }}
                    />
                    <span style={{ fontSize: "13px", color: "#3d5248" }}>
                      24/7 customer support
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Checkout;
