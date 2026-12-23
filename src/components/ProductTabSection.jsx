"use client";
import OptimizedImage from "./OptimizedImage";
import React, { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { trackAddToCart } from "@/lib/metaPixel";
import { pushAddToCart } from "@/lib/dataLayer";
import toast from "react-hot-toast";
import { getProductUrl } from "@/lib/product-url";
import { formatMoney } from "@/lib/money";

export const ProductCard = ({ product, color = "main-600", badgeColors }) => {
  const router = useRouter();
  const { addToCart, addDropshippingToCart, refreshCart } = useCart
    ? useCart()
    : {
        addToCart: async () => ({ success: false }),
        addDropshippingToCart: async () => ({ success: false }),
        refreshCart: () => {},
      };
  const [addingId, setAddingId] = useState(null);

  const { name, brand, default_variant, images, store, badge } = product;
  const isExclusive = Boolean(product?.is_exclusive);
  const exclusiveId = Number(
    product?.exclusive_id ??
      product?.exclusive_product_id ??
      String(product?.id || "").replace("exclusive-", "")
  );
  const detailUrl =
    isExclusive && Number.isFinite(exclusiveId) && exclusiveId > 0
      ? `/exclusive/${exclusiveId}`
      : getProductUrl(product);
  const imageUrl =
    images?.[0]?.image || "https://via.placeholder.com/200x200?text=No+Image";
  const ratingValue = Number(product.rating);
  const reviewsValue = product.reviews ?? product.review_count;
  const hasRating = Number.isFinite(ratingValue) && ratingValue > 0;
  const hasReviews =
    reviewsValue !== null &&
    reviewsValue !== undefined &&
    reviewsValue !== "" &&
    Number(reviewsValue) !== 0;

  // Price: prefer the variant, then fall back to product-level prices so a
  // missing variant price does not render as "৳-/Qty" when the product
  // itself has a valid price.
  const firstPositivePrice = (values) => {
    for (const value of values) {
      const amount = Number(value);
      if (Number.isFinite(amount) && amount > 0) return amount;
    }
    return 0;
  };
  const displayPrice = firstPositivePrice([
    default_variant?.final_price,
    default_variant?.price,
    product?.display_price,
    product?.selling_price,
    product?.price,
    product?.regular_price,
  ]);
  const originalPrice = firstPositivePrice([
    default_variant?.price,
    product?.regular_price,
  ]);
  const hasValidPrice = displayPrice > 0;
  const hasDiscount = hasValidPrice && originalPrice > displayPrice;
 
  const handleProductClick = () => {
    router.push(detailUrl);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!hasValidPrice) {
      toast.error("Price is not available for this product yet.");
      return;
    }
    if (isExclusive) {
      if (product?.is_variable && (product?.product_images?.length || 0) > 0) {
        router.push(detailUrl);
        return;
      }
      if (!Number.isFinite(exclusiveId) || exclusiveId <= 0) {
        toast.error("Exclusive product is not ready yet.");
        return;
      }
      const unitPrice =
        default_variant?.final_price ??
        default_variant?.price ??
        product?.display_price ??
        product?.selling_price ??
        product?.regular_price ??
        0;
      setAddingId(product.id);
      const result = await addDropshippingToCart({
        productId: exclusiveId,
        droplooImageId: null,
        size: "",
        color: "",
        unitPrice,
        quantity: 1,
      });
      setAddingId(null);
      if (result.success) {
        refreshCart();
        toast.success("Added to cart!");
      } else {
        toast.error(result.error || "Failed to add to cart");
      }
      return;
    }

    if (!default_variant?.id) {
      toast.error("No variant available for this product.");
      return;
    }
    // Capture position before async call
    const btnRect = e.currentTarget.getBoundingClientRect();
    const flyStartX = btnRect.left + btnRect.width / 2;
    const flyStartY = btnRect.top;
    const flyImage = images?.[0]?.image || "/assets/images/thumbs/product-two-img1.png";

    setAddingId(product.id);
    const result = await addToCart(default_variant.id, 1);
    setAddingId(null);
    if (result.success) {
      refreshCart();
      trackAddToCart({
        product,
        variant: default_variant,
        contentName: name,
        value: default_variant?.final_price ?? default_variant?.price ?? 0,
        quantity: 1,
      });
      pushAddToCart({
        id: product?.id,
        name,
        price: default_variant?.final_price ?? default_variant?.price ?? 0,
        quantity: 1,
        category: product?.category?.name || "",
      });
      // Trigger fly-to-cart animation
      window.dispatchEvent(new CustomEvent("flyToCart", {
        detail: { imageUrl: flyImage, startX: flyStartX, startY: flyStartY }
      }));
      toast.success(
        <span>
          Added to cart!{" "}
          <button
            style={{
              color: "#FA6400",
              textDecoration: "underline",
              background: "none",
              border: "none",
              cursor: "pointer",
              marginLeft: 8,
              fontWeight: 500,
            }}
            onClick={() => router.push("/cart")}
          >
            View Cart
          </button>
        </span>,
        { duration: 4000 }
      );
    } else {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  // Badge color logic. A discount badge only shows for a real discount:
  // a valid final price that is lower than the original price.
  const computedDiscountPercent = hasDiscount
    ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100)
    : 0;
  let badgeText =
    computedDiscountPercent > 0
      ? `-${computedDiscountPercent}% Off`
      : badge || product.badgeText;
  let badgeClass =
    badgeColors?.[badgeText] ||
    badgeColors?.[badgeText?.toLowerCase()] ||
    badgeColors?.Default ||
    "bg-main-600";

  return (
    <div className="product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
      <div
        className="product-card__thumb flex-center rounded-8 bg-gray-50 position-relative cursor-pointer overflow-hidden"
        onClick={handleProductClick}
        style={{ cursor: "pointer", height: "200px" }}
      >
        {badgeText && (
          <span
            className={`product-card__badge ${
              computedDiscountPercent > 0 ? "product-card__discount-badge bg-danger-600" : badgeClass
            } px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0`}
          >
            {badgeText}
          </span>
        )}
        <OptimizedImage
          src={imageUrl}
          alt={name}
          className="product-card__image"
          style={{
            width: "100%",
            height: "100%",
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
            objectPosition: "center",
            display: "block",
          }}
        />
      </div>
      <div className="product-card__content mt-16">
        {(hasRating || hasReviews) && (
          <div className="flex-align gap-6">
            {hasRating && (
              <>
                <span className="text-xs fw-medium text-gray-500">
                  {ratingValue}
                </span>
                <span className="text-15 fw-medium text-warning-600 d-flex">
                  <i className="ph-fill ph-star" />
                </span>
              </>
            )}
            {hasReviews && (
              <span className="text-xs fw-medium text-gray-500">
                ({reviewsValue})
              </span>
            )}
          </div>
        )}
        <h6 className="title text-lg fw-semibold mt-12 mb-8">
          <div
            className="link text-line-2 cursor-pointer"
            onClick={handleProductClick}
          >
            {name}
          </div>
        </h6>
        <div className="flex-align gap-4">
          <span className={`text-${color} text-md d-flex`}>
            <i className="ph-fill ph-storefront" />
          </span>
          <span className="text-gray-500 text-xs">
            By {store?.name || "SobarBazarBD"}
          </span>
        </div>
        <div className="product-card__price my-20">
          {hasDiscount && (
            <span className="text-gray-400 text-md fw-semibold text-decoration-line-through me-2">
              ৳{formatMoney(originalPrice)}
            </span>
          )}
          {hasValidPrice ? (
            <span className="text-heading text-md fw-semibold ">
              ৳{formatMoney(displayPrice)}
              <span className="text-gray-500 fw-normal">/Qty</span>{" "}
            </span>
          ) : (
            <span className="text-gray-500 text-md fw-semibold">
              Price unavailable
            </span>
          )}
        </div>
        <div
          className={`product-card__cart btn bg-main-50 text-${color} hover-bg-${color} hover-text-white py-11 px-24 rounded-pill flex-align gap-8 mt-24 w-100 justify-content-center cursor-pointer`}
          onClick={handleAddToCart}
          aria-disabled={!hasValidPrice}
          style={{
            pointerEvents:
              addingId === product.id || !hasValidPrice ? "none" : "auto",
            opacity: addingId === product.id ? 0.7 : hasValidPrice ? 1 : 0.5,
          }}
        >
          {addingId === product.id ? (
            "Adding..."
          ) : !hasValidPrice ? (
            "Unavailable"
          ) : (
            <>
              Add To Cart <i className="ph ph-shopping-cart" />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductTabSection = ({
  sectionTitle = "Trending Products",
  categories = [],
  data = [],
  exclusiveProducts = [],
  activeCatId,
  onTabChange,
  isLoading = false,
  color = "main-600",
  badgeColors = {
    "Best Seller": "bg-tertiary-600",
    "New": "bg-warning-600",
    "Sale": "bg-danger-600",
    "Sold": "bg-success-600",
    "Default": "bg-main-600"
  },
  tabClassName = "common-tab nav-pills",
}) => {
  const router = useRouter();

  // If controlled from outside (e.g. RecommendedOne), use external state; otherwise manage internally
  const [internalActive, setInternalActive] = useState("all");
  const activeCategory = activeCatId !== undefined ? activeCatId : internalActive;

  // Filtered products — when controlled externally, `data` is already filtered
  const filteredProducts = useMemo(() => {
    if (activeCatId !== undefined) return data; // parent controls filtering
    if (activeCategory === "all") return data;
    if (String(activeCategory).startsWith("exclusive-")) {
      return exclusiveProducts.length > 0
        ? exclusiveProducts
        : data.filter((p) => Boolean(p?.is_exclusive));
    }
    return data.filter((product) => {
      if (Array.isArray(product.categories)) return product.categories.some((c) => c.id === activeCategory);
      if (product.category_id) return product.category_id === activeCategory;
      if (Array.isArray(product.subcategories)) return product.subcategories.some((s) => s.id === activeCategory);
      if (product.subcategory_id) return product.subcategory_id === activeCategory;
      return false;
    });
  }, [data, activeCategory, activeCatId, exclusiveProducts]);

  const handleTabClick = (categoryId) => {
    if (onTabChange) {
      onTabChange(categoryId);
    } else {
      setInternalActive(categoryId);
    }
  };

  return (
    <section className="trending-productss pt-80">
      <div className="container container-lg">
        <div className="border border-gray-100 p-24 rounded-16">
          <div className="section-heading mb-24">
            <div className="flex-between flex-wrap gap-8">
              <h5 className="mb-0">{sectionTitle}</h5>
              <ul className={`nav ${tabClassName}`} id="pills-tab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${activeCategory === "all" ? "active" : ""}`}
                    onClick={() => handleTabClick("all")}
                    type="button"
                  >
                    All
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id} className="nav-item" role="presentation">
                    <button
                      className={`nav-link ${activeCategory === cat.id ? "active" : ""}`}
                      onClick={() => handleTabClick(cat.id)}
                      type="button"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Single products grid — no duplicate tab-panes */}
          <div className="row g-12">
            {isLoading ? (
              <div className="text-center w-100 py-5 text-gray-500">
                <i className="ph ph-spinner" /> Loading products...
              </div>
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="col-xxl-2 col-lg-3 col-sm-4 col-6" key={product.id}>
                  <ProductCard product={product} color={color} badgeColors={badgeColors} />
                </div>
              ))
            ) : (
              <div className="text-center w-100 py-5 text-gray-500">
                No products available in this category.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductTabSection;
