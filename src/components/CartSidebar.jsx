"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useTranslation } from "react-i18next";
import "@/context/i18nConfig";
import { formatMoney } from "@/lib/money";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";
const resolveImg = (url, fallback = "/assets/images/thumbs/product-img1.png") => {
  if (!url) return fallback;
  if (url.startsWith("http")) return url;
  return `${API_BASE_URL}${url}`;
};

const CartSidebar = () => {
  const { t } = useTranslation();
  const {
    cartItems,
    dropshippingItems,
    cartCount,
    loading,
    updateQuantity,
    removeFromCart,
    removeDropshippingFromCart,
    refreshCart,
    isSidebarOpen,
    closeSidebar,
    deliveryZone,
    setDeliveryZone,
  } = useCart();

  useEffect(() => {
    if (isSidebarOpen) {
      refreshCart();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemove = async (itemId) => {
    await removeFromCart(itemId);
  };

  const handleRemoveExclusive = async (itemId) => {
    await removeDropshippingFromCart(itemId);
  };

  // Calculate subtotal for regular items
  const subtotal = cartItems.reduce((sum, item) => {
    return sum + (item.discounted_price || 0);
  }, 0);

  // Calculate subtotal for exclusive items
  const exclusiveSubtotal = dropshippingItems.reduce((sum, item) => {
    return sum + (parseFloat(item.subtotal) || 0);
  }, 0);

  const totalDiscount = cartItems.reduce((sum, item) => {
    const originalPrice = (item.variant?.price || 0) * item.quantity;
    const discountedPrice = item.discounted_price || 0;
    return sum + (originalPrice - discountedPrice);
  }, 0);

  const shipping = deliveryZone === "IN" ? 60 : 120;
  const total = subtotal + exclusiveSubtotal + shipping;

  const hasItems = cartItems.length > 0 || dropshippingItems.length > 0;

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <div className={`cart-sidebar ${isSidebarOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="cart-sidebar__header">
          <div className="cart-sidebar__header-top">
            <div className="cart-sidebar__title">
              <i className="ph ph-shopping-cart-simple" />
              <span>{t("cart.shoppingCart")}</span>
              <span className="cart-sidebar__badge">{cartCount}</span>
            </div>
            <button
              type="button"
              className="cart-sidebar__close"
              onClick={closeSidebar}
              aria-label="Close cart"
            >
              <i className="ph ph-x" />
            </button>
          </div>
          {/* {totalDiscount > 0 && (
            <div className="cart-sidebar__notice">
              <i className="ph ph-truck" />
              <span>You have reduced delivery charge by saving ৳{formatMoney(totalDiscount)}!</span>
            </div>
          )} */}
          {/* {totalDiscount === 0 && cartItems.length > 0 && (
            <div className="cart-sidebar__notice">
              <i className="ph ph-package" />
              <span>Free delivery on orders above ৳500!</span>
            </div>
          )} */}
        </div>

        {/* Items */}
        <div className="cart-sidebar__items">
          {loading && !hasItems ? (
            <div className="cart-sidebar__empty">
              <div className="spinner-border" style={{ color: "var(--main-600)" }} role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : !hasItems ? (
            <div className="cart-sidebar__empty">
              <i className="ph ph-shopping-cart-simple cart-sidebar__empty-icon" />
              <p className="cart-sidebar__empty-text">{t("cart.emptyCart")}</p>
              <Link
                href="/shop"
                className="cart-sidebar__btn-shop"
                onClick={closeSidebar}
              >
                {t("cart.browseProducts")}
              </Link>
            </div>
          ) : (
            <>
              {/* Regular Products */}
              {cartItems.map((item) => (
              <div key={item.id} className="cart-sidebar__item">
                <Link
                  href={`/product/${item.product?.slug || ""}`}
                  className="cart-sidebar__item-img"
                  onClick={closeSidebar}
                >
                  <img
                    src={resolveImg(item.variant?.image)}
                    alt={item.product?.name || "Product"}
                    onError={(e) => { e.target.onerror = null; e.target.src = "/assets/images/thumbs/product-img1.png"; }}
                  />
                </Link>
                <div className="cart-sidebar__item-details">
                  <div className="cart-sidebar__item-top">
                    <Link
                      href={`/product/${item.product?.slug || ""}`}
                      className="cart-sidebar__item-name"
                      onClick={closeSidebar}
                    >
                      {item.product?.name}
                    </Link>
                    <button
                      type="button"
                      className="cart-sidebar__item-remove"
                      onClick={() => handleRemove(item.id)}
                      disabled={loading}
                      aria-label="Remove item"
                    >
                      <i className="ph ph-trash" />
                    </button>
                  </div>
                  <span className="cart-sidebar__item-variant">
                    {item.variant?.name}
                  </span>
                  <div className="cart-sidebar__item-bottom">
                    <div className="cart-sidebar__qty">
                      <button
                        type="button"
                        className="cart-sidebar__qty-btn"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                        disabled={loading || item.quantity <= 1}
                      >
                        <i className="ph ph-minus" />
                      </button>
                      <span className="cart-sidebar__qty-value">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="cart-sidebar__qty-btn"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                        disabled={
                          loading ||
                          item.quantity >= (item.variant?.available_stock || 99)
                        }
                      >
                        <i className="ph ph-plus" />
                      </button>
                    </div>
                    <div className="cart-sidebar__item-price">
                      <span className="cart-sidebar__price-current">
                        ৳{formatMoney(item.discounted_price)}
                      </span>
                      {item.total_price !== item.discounted_price && (
                        <span className="cart-sidebar__price-original">
                          ৳{formatMoney(item.total_price)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              ))}

              {/* Exclusive Products */}
              {dropshippingItems.map((item) => (
                <div key={`exclusive-${item.id}`} className="cart-sidebar__item">
                  <Link
                    href={`/exclusive/${item.product || ""}`}
                    className="cart-sidebar__item-img"
                    onClick={closeSidebar}
                  >
                    <img
                      src={resolveImg(item.product_image_url)}
                      alt={item.product_name || "Exclusive Product"}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/assets/images/thumbs/product-img1.png";
                      }}
                    />
                  </Link>
                  <div className="cart-sidebar__item-details">
                    <div className="cart-sidebar__item-top">
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
                        <span className="badge bg-danger-600 text-white" style={{ 
                          fontSize: "10px", 
                          padding: "2px 8px", 
                          alignSelf: "flex-start",
                          borderRadius: "4px"
                        }}>
                          {t("cart.exclusive")}
                        </span>
                        <Link
                          href={`/exclusive/${item.product || ""}`}
                          className="cart-sidebar__item-name"
                          onClick={closeSidebar}
                        >
                          {item.product_name || t("cart.exclusive")}
                        </Link>
                      </div>
                      <button
                        type="button"
                        className="cart-sidebar__item-remove"
                        onClick={() => handleRemoveExclusive(item.id)}
                        disabled={loading}
                        aria-label="Remove item"
                      >
                        <i className="ph ph-trash" />
                      </button>
                    </div>
                    {(item.size || item.color) && (
                      <span className="cart-sidebar__item-variant">
                        {[item.size, item.color].filter(Boolean).join(" / ")}
                      </span>
                    )}
                    <div className="cart-sidebar__item-bottom">
                      <div style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
                        <span style={{ fontSize: "13px", color: "#666", whiteSpace: "nowrap" }}>
                          {t("cart.quantity")}: {item.quantity}
                        </span>
                      </div>
                      <div className="cart-sidebar__item-price">
                        <span className="cart-sidebar__price-current">
                          ৳{formatMoney(item.subtotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        {hasItems && (
          <div className="cart-sidebar__footer">
            {/* Delivery Zone */}
            <div className="cart-sidebar__delivery">
              <p className="cart-sidebar__delivery-label">{t("cart.delivery")}</p>
              <div className="cart-sidebar__delivery-toggle">
                <button
                  type="button"
                  className={`cart-sidebar__zone-btn${deliveryZone === "IN" ? " active" : ""}`}
                  onClick={() => setDeliveryZone("IN")}
                >
                  <i className="ph ph-map-pin" />
                  <span>Inside Dhaka</span>
                  <strong>৳60</strong>
                </button>
                <button
                  type="button"
                  className={`cart-sidebar__zone-btn${deliveryZone === "OUT" ? " active" : ""}`}
                  onClick={() => setDeliveryZone("OUT")}
                >
                  <i className="ph ph-truck" />
                  <span>Outside Dhaka</span>
                  <strong>৳120</strong>
                </button>
              </div>
            </div>

            {/* Promo Code */}
            <div className="cart-sidebar__promo">
              <input
                type="text"
                className="cart-sidebar__promo-input"
                placeholder={t("cart.enterPromoCode")}
              />
              <button type="button" className="cart-sidebar__promo-btn">
                {t("cart.apply")}
              </button>
            </div>

            {/* Summary */}
            <div className="cart-sidebar__summary">
              {subtotal > 0 && (
                <div className="cart-sidebar__summary-row">
                  <span>{t("cart.products")}</span>
                  <span>৳{formatMoney(subtotal)}</span>
                </div>
              )}
              {exclusiveSubtotal > 0 && (
                <div className="cart-sidebar__summary-row">
                  <span>{t("cart.exclusive")}</span>
                  <span>৳{formatMoney(exclusiveSubtotal)}</span>
                </div>
              )}
              {totalDiscount > 0 && (
                <div className="cart-sidebar__summary-row cart-sidebar__summary-row--discount">
                  <span>{t("cart.discount")}</span>
                  <span>-৳{formatMoney(totalDiscount)}</span>
                </div>
              )}
              <div className="cart-sidebar__summary-row">
                <span>{t("cart.delivery")}</span>
                <span>৳{formatMoney(shipping)}</span>
              </div>
              <div className="cart-sidebar__summary-row cart-sidebar__summary-row--total">
                <span>{t("cart.total")}</span>
                <span>৳{formatMoney(total)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              className="cart-sidebar__checkout"
              onClick={closeSidebar}
            >
              {t("cart.checkout")} &mdash; ৳{formatMoney(total)}
            </Link>
            <Link
              href="/cart"
              className="cart-sidebar__view-cart"
              onClick={closeSidebar}
            >
              {t("cart.viewFullCart")}
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
