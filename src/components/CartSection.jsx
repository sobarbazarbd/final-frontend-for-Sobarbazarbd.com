"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.hetdcl.com";
const resolveImg = (url, fallback = "/assets/images/thumbs/product-img1.png") => {
  if (!url) return fallback;
  if (url.startsWith("http")) return url;
  return `${API_BASE_URL}${url}`;
};

const formatPrice = (value) => {
  const amount = Number(value || 0);
  return `Tk ${amount.toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const CartSection = () => {
  const {
    cartItems,
    dropshippingItems,
    loading,
    updateQuantity,
    removeFromCart,
    removeDropshippingFromCart,
    refreshCart,
  } = useCart();

  useEffect(() => {
    refreshCart();
  }, []);

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemove = async (itemId) => {
    await removeFromCart(itemId);
  };

  const dsSubtotal = (dropshippingItems || []).reduce(
    (sum, item) => sum + Number(item.unit_price) * Number(item.quantity || 0),
    0
  );

  const subtotal =
    cartItems.reduce((sum, item) => sum + Number(item.discounted_price || 0), 0) + dsSubtotal;

  const totalDiscount = cartItems.reduce((sum, item) => {
    const originalPrice = Number(item.variant?.price || 0) * Number(item.quantity || 0);
    const discountedPrice = Number(item.discounted_price || 0);
    return sum + (originalPrice - discountedPrice);
  }, 0);

  const [deliveryZone, setDeliveryZone] = useState("dhaka");
  const shipping = deliveryZone === "dhaka" ? 60 : 120;
  const total = subtotal + shipping;

  const regularCount = cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const exclusiveCount = (dropshippingItems || []).reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );
  const totalItemCount = regularCount + exclusiveCount;

  if (loading && cartItems.length === 0) {
    return (
      <section className="cart py-80 cart-redesign">
        <div className="container container-lg">
          <div className="cart-redesign__state-card text-center">
            <div className="spinner-border text-main-600" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <h5 className="mt-20 mb-8">Loading your cart...</h5>
            <p className="text-neutral-600 mb-0">Please wait while we prepare your items.</p>
          </div>
        </div>
        <style jsx>{`
          .cart-redesign__state-card {
            max-width: 520px;
            margin: 0 auto;
            background: linear-gradient(145deg, #ffffff, #f8fff9);
            border: 1px solid #e4f2e9;
            border-radius: 20px;
            padding: 52px 28px;
            box-shadow: 0 16px 45px rgba(41, 158, 96, 0.08);
          }
        `}</style>
      </section>
    );
  }

  if (cartItems.length === 0 && (!dropshippingItems || dropshippingItems.length === 0)) {
    return (
      <section className="cart py-80 cart-redesign">
        <div className="container container-lg">
          <div className="cart-redesign__state-card text-center">
            <div className="cart-redesign__empty-icon">
              <i className="ph ph-shopping-cart-simple text-64" />
            </div>
            <h4 className="mb-10">Your cart is empty</h4>
            <p className="text-neutral-600 mb-24">
              Looks like you have not added anything yet. Explore products and start shopping.
            </p>
            <Link href="/shop" className="btn btn-main rounded-pill py-14 px-36 fw-semibold">
              Continue Shopping
            </Link>
          </div>
        </div>
        <style jsx>{`
          .cart-redesign__state-card {
            max-width: 560px;
            margin: 0 auto;
            background: linear-gradient(145deg, #ffffff, #f8fff9);
            border: 1px solid #e4f2e9;
            border-radius: 20px;
            padding: 52px 28px;
            box-shadow: 0 16px 45px rgba(41, 158, 96, 0.08);
          }
          .cart-redesign__empty-icon {
            width: 98px;
            height: 98px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 16px;
            color: #299e60;
            background: #e9f7ef;
          }
        `}</style>
      </section>
    );
  }

  return (
    <section className="cart py-80 cart-redesign">
      <div className="container container-lg">
        <div className="cart-redesign__hero">
          <div>
            <p className="cart-redesign__label mb-8">Order Review</p>
            <h3 className="cart-redesign__title mb-8">Your Shopping Cart</h3>
            <p className="cart-redesign__subtitle mb-0">
              Check your products, update quantity, and place your order in one click.
            </p>
          </div>
          <div className="cart-redesign__chips">
            <span className="cart-redesign__chip">
              <i className="ph ph-shopping-cart-simple" />
              {totalItemCount} Items
            </span>
            <span className="cart-redesign__chip">
              <i className="ph ph-storefront" />
              {regularCount} Retail
            </span>
            {exclusiveCount > 0 && (
              <span className="cart-redesign__chip cart-redesign__chip--exclusive">
                <i className="ph ph-crown-simple" />
                {exclusiveCount} Exclusive
              </span>
            )}
          </div>
        </div>

        {totalDiscount > 0 && (
          <div className="cart-redesign__saving-banner" role="alert">
            <i className="ph-fill ph-seal-check text-xl" />
            You are saving <strong>{formatPrice(totalDiscount)}</strong> on this order.
          </div>
        )}

        <div className="row gy-4 align-items-start">
          <div className="col-xl-8 col-lg-7">
            <div className="cart-redesign__panel">
              <div className="cart-redesign__panel-head">
                <h5 className="mb-0">Cart Items</h5>
                <Link href="/shop" className="cart-redesign__continue">
                  Continue Shopping
                </Link>
              </div>

              <div className="cart-redesign__items">
                {cartItems.map((item) => {
                  const currentPrice = Number(item.variant?.final_price || 0);
                  const lineTotal = Number(item.discounted_price || 0);
                  const originalLineTotal = Number(item.total_price || 0);
                  const maxStock = Number(item.variant?.available_stock || 0);
                  const currentQty = Number(item.quantity || 0);

                  return (
                    <article className="cart-redesign__item" key={item.id}>
                      <Link href={`/product/${item.product?.slug || ""}`} className="cart-redesign__thumb">
                        <img
                          src={resolveImg(item.variant?.image)}
                          alt={item.product?.name || "Product"}
                          onError={(e) => { e.target.onerror = null; e.target.src = "/assets/images/thumbs/product-img1.png"; }}
                        />
                      </Link>

                      <div className="cart-redesign__body">
                        <div className="cart-redesign__body-head">
                          <h6 className="cart-redesign__item-title">
                            <Link href={`/product/${item.product?.slug || ""}`}>{item.product?.name}</Link>
                          </h6>
                          <button
                            onClick={() => handleRemove(item.id)}
                            type="button"
                            className="cart-redesign__remove"
                            disabled={loading}
                          >
                            <i className="ph ph-trash" />
                            Remove
                          </button>
                        </div>

                        <p className="cart-redesign__meta mb-14">
                          Variant: <span>{item.variant?.name || "Default"}</span>
                        </p>

                        <div className="cart-redesign__line-grid">
                          <div className="cart-redesign__price-block">
                            <span className="cart-redesign__label-sm">Unit Price</span>
                            <strong>{formatPrice(currentPrice)}</strong>
                            {item.variant?.discount && (
                              <>
                                <small>{formatPrice(item.variant?.price || 0)}</small>
                                <span className="cart-redesign__discount-tag">
                                  {item.variant.discount.is_percentage
                                    ? `${item.variant.discount.value}% OFF`
                                    : `${formatPrice(item.variant.discount.value)} OFF`}
                                </span>
                              </>
                            )}
                          </div>

                          <div className="cart-redesign__qty-wrap">
                            <span className="cart-redesign__label-sm">Quantity</span>
                            <div className="cart-redesign__qty">
                              <button
                                onClick={() => handleQuantityChange(item.id, currentQty - 1)}
                                type="button"
                                disabled={loading || currentQty <= 1}
                              >
                                <i className="ph ph-minus" />
                              </button>
                              <input type="number" value={currentQty} readOnly />
                              <button
                                onClick={() => handleQuantityChange(item.id, currentQty + 1)}
                                type="button"
                                disabled={loading || (maxStock > 0 ? currentQty >= maxStock : false)}
                              >
                                <i className="ph ph-plus" />
                              </button>
                            </div>
                          </div>

                          <div className="cart-redesign__total-block">
                            <span className="cart-redesign__label-sm">Subtotal</span>
                            <strong>{formatPrice(lineTotal)}</strong>
                            {originalLineTotal > lineTotal && <small>{formatPrice(originalLineTotal)}</small>}
                          </div>
                        </div>

                        <div className="cart-redesign__action-row">
                          <Link href="/checkout" className="cart-redesign__buy-link">
                            <i className="ph ph-lightning" />
                            Buy Now
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}

                {dropshippingItems && dropshippingItems.length > 0 && (
                  <div className="cart-redesign__exclusive">
                    <div className="cart-redesign__exclusive-head">
                      <span className="badge bg-danger-600 text-white px-12 py-6 rounded-pill">Exclusive</span>
                      <h6 className="mb-0">RAKAMARI / Exclusive Products</h6>
                    </div>

                    {dropshippingItems.map((item) => (
                      <article className="cart-redesign__item cart-redesign__item--exclusive" key={item.id}>
                        <Link href={`/exclusive/${item.product}`} className="cart-redesign__thumb">
                          <img
                            src={resolveImg(item.product_image_url)}
                            alt={item.product_name}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "/assets/images/thumbs/product-img1.png";
                            }}
                          />
                        </Link>

                        <div className="cart-redesign__body">
                          <div className="cart-redesign__body-head">
                            <h6 className="cart-redesign__item-title">
                              <Link href={`/exclusive/${item.product}`}>{item.product_name}</Link>
                            </h6>
                            <button
                              onClick={() => removeDropshippingFromCart(item.id)}
                              type="button"
                              className="cart-redesign__remove"
                              disabled={loading}
                            >
                              <i className="ph ph-trash" />
                              Remove
                            </button>
                          </div>

                          <p className="cart-redesign__meta mb-14">
                            Variant: <span>{[item.color, item.size].filter(Boolean).join(" / ") || "N/A"}</span>
                          </p>

                          <div className="cart-redesign__line-grid">
                            <div className="cart-redesign__price-block">
                              <span className="cart-redesign__label-sm">Unit Price</span>
                              <strong>{formatPrice(item.unit_price)}</strong>
                            </div>

                            <div className="cart-redesign__qty-wrap">
                              <span className="cart-redesign__label-sm">Quantity</span>
                              <div className="cart-redesign__qty-static">{item.quantity}</div>
                            </div>

                            <div className="cart-redesign__total-block">
                              <span className="cart-redesign__label-sm">Subtotal</span>
                              <strong>{formatPrice(Number(item.unit_price) * Number(item.quantity || 0))}</strong>
                            </div>
                          </div>

                          <div className="cart-redesign__action-row">
                            <Link href="/checkout" className="cart-redesign__buy-link">
                              <i className="ph ph-lightning" />
                              Buy Now
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              <div className="cart-redesign__panel-foot">
                <div className="cart-redesign__coupon">
                  <input type="text" className="common-input" placeholder="Enter coupon code" />
                  <button type="button" className="btn btn-main">
                    Apply
                  </button>
                </div>

                <div className="cart-redesign__bottom-actions">
                  <Link href="/shop" className="btn btn-outline-main rounded-pill px-28 py-12">
                    Continue Shopping
                  </Link>
                  <Link href="/checkout" className="btn btn-main rounded-pill px-28 py-12">
                    Buy Now
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-4 col-lg-5">
            <aside className="cart-redesign__summary">
              <div className="cart-redesign__summary-head">
                <h5 className="mb-4">Order Summary</h5>
                <p className="mb-0">Final amount including delivery charge.</p>
              </div>

              <div className="cart-redesign__delivery-zone">
                <p className="cart-redesign__label-sm mb-10">Delivery Location</p>
                <div className="cart-redesign__zone-toggle">
                  <button
                    type="button"
                    className={`cart-redesign__zone-btn${deliveryZone === "dhaka" ? " active" : ""}`}
                    onClick={() => setDeliveryZone("dhaka")}
                  >
                    <i className="ph ph-map-pin" />
                    Inside Dhaka
                    <span className="cart-redesign__zone-price">৳60</span>
                  </button>
                  <button
                    type="button"
                    className={`cart-redesign__zone-btn${deliveryZone === "outside" ? " active" : ""}`}
                    onClick={() => setDeliveryZone("outside")}
                  >
                    <i className="ph ph-truck" />
                    Outside Dhaka
                    <span className="cart-redesign__zone-price">৳120</span>
                  </button>
                </div>
              </div>

              <div className="cart-redesign__summary-list">
                <div className="cart-redesign__summary-row">
                  <span>Subtotal</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
                {totalDiscount > 0 && (
                  <div className="cart-redesign__summary-row cart-redesign__summary-row--discount">
                    <span>Discount</span>
                    <strong>-{formatPrice(totalDiscount)}</strong>
                  </div>
                )}
                <div className="cart-redesign__summary-row">
                  <span>Delivery ({deliveryZone === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"})</span>
                  <strong>{formatPrice(shipping)}</strong>
                </div>
              </div>

              <div className="cart-redesign__summary-total">
                <span>Total Payable</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <div className="cart-redesign__summary-ctas">
                <Link href="/checkout" className="btn btn-main rounded-pill w-100 py-14 fw-semibold">
                  <i className="ph ph-lightning me-6" />
                  Buy Now
                </Link>
                <Link href="/checkout" className="btn btn-outline-main rounded-pill w-100 py-14 fw-semibold">
                  Proceed to Checkout
                </Link>
              </div>

              <div className="cart-redesign__trust">
                <p className="mb-10 fw-semibold text-gray-900">Why shop with us?</p>
                <div className="cart-redesign__trust-list">
                  <span>
                    <i className="ph ph-shield-check" /> Secure Payment
                  </span>
                  <span>
                    <i className="ph ph-truck" /> Fast Delivery
                  </span>
                  <span>
                    <i className="ph ph-arrow-counter-clockwise" /> Easy Return
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cart-redesign {
          background: linear-gradient(180deg, #f6fbf7 0%, #ffffff 38%);
        }
        .cart-redesign__hero {
          border: 1px solid #dfeee5;
          border-radius: 20px;
          padding: 26px;
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          gap: 16px;
          background: linear-gradient(120deg, #ffffff 0%, #ecf8f1 100%);
          box-shadow: 0 12px 32px rgba(23, 84, 51, 0.08);
        }
        .cart-redesign__label {
          font-size: 12px;
          color: #299e60;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .cart-redesign__title {
          font-size: 30px;
          line-height: 1.2;
        }
        .cart-redesign__subtitle {
          color: #6f7a73;
          max-width: 560px;
        }
        .cart-redesign__chips {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          flex-wrap: wrap;
        }
        .cart-redesign__chip {
          border: 1px solid #daecdf;
          color: #315445;
          border-radius: 999px;
          padding: 8px 14px;
          font-size: 13px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
        }
        .cart-redesign__chip--exclusive {
          border-color: #ffd4d4;
          color: #c53a3a;
          background: #fff7f7;
        }
        .cart-redesign__saving-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          border-radius: 14px;
          padding: 12px 16px;
          background: #ecf8f1;
          color: #1f6a43;
          border: 1px solid #c9e9d6;
          margin-bottom: 20px;
          font-size: 15px;
        }
        .cart-redesign__panel {
          border: 1px solid #e1ede6;
          border-radius: 20px;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 10px 30px rgba(30, 97, 62, 0.06);
        }
        .cart-redesign__panel-head {
          padding: 18px 24px;
          border-bottom: 1px solid #eef4f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          background: #fbfdfb;
        }
        .cart-redesign__continue {
          color: #299e60;
          font-weight: 600;
          font-size: 14px;
        }
        .cart-redesign__continue:hover {
          color: #1d7f49;
          text-decoration: underline;
        }
        .cart-redesign__items {
          padding: 22px;
          display: grid;
          gap: 16px;
        }
        .cart-redesign__item {
          border: 1px solid #e6efe8;
          border-radius: 16px;
          padding: 16px;
          display: grid;
          grid-template-columns: 110px 1fr;
          gap: 16px;
          background: #ffffff;
        }
        .cart-redesign__item--exclusive {
          border-color: #ffe3e3;
          background: #fffdfd;
        }
        .cart-redesign__thumb {
          width: 110px;
          height: 110px;
          border-radius: 12px;
          border: 1px solid #e6efe8;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #f9fcfa;
        }
        .cart-redesign__thumb img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 8px;
        }
        .cart-redesign__body-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }
        .cart-redesign__item-title {
          font-size: 17px;
          margin: 0;
          line-height: 1.35;
        }
        .cart-redesign__item-title a {
          color: #1e2f25;
        }
        .cart-redesign__item-title a:hover {
          color: #299e60;
        }
        .cart-redesign__remove {
          border: 0;
          background: #fff4f4;
          color: #d94141;
          border-radius: 999px;
          padding: 6px 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
        }
        .cart-redesign__meta {
          color: #6b776f;
          font-size: 14px;
        }
        .cart-redesign__meta span {
          color: #263b2f;
          font-weight: 600;
        }
        .cart-redesign__line-grid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 18px;
          align-items: center;
        }
        .cart-redesign__label-sm {
          display: block;
          font-size: 12px;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          color: #8b948f;
          margin-bottom: 4px;
        }
        .cart-redesign__price-block strong,
        .cart-redesign__total-block strong {
          display: block;
          font-size: 18px;
          color: #1d3d2c;
          line-height: 1.2;
        }
        .cart-redesign__price-block small,
        .cart-redesign__total-block small {
          display: block;
          font-size: 13px;
          color: #9aa39e;
          text-decoration: line-through;
          margin-top: 2px;
        }
        .cart-redesign__discount-tag {
          margin-top: 6px;
          display: inline-flex;
          padding: 3px 8px;
          border-radius: 999px;
          background: #ebf8f0;
          color: #2d8c57;
          font-size: 11px;
          font-weight: 700;
        }
        .cart-redesign__qty {
          display: inline-flex;
          align-items: center;
          border: 1px solid #d8e5dd;
          border-radius: 10px;
          overflow: hidden;
          background: #fff;
        }
        .cart-redesign__qty button {
          width: 36px;
          height: 36px;
          border: 0;
          background: #f4faf6;
          color: #2b4e3d;
        }
        .cart-redesign__qty button:disabled {
          opacity: 0.45;
        }
        .cart-redesign__qty input {
          width: 48px;
          border: 0;
          text-align: center;
          font-weight: 600;
          color: #264130;
        }
        .cart-redesign__qty-static {
          min-width: 84px;
          height: 36px;
          border-radius: 10px;
          border: 1px dashed #d2dcd7;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: #3b5a4a;
          background: #fbfdfc;
        }
        .cart-redesign__action-row {
          margin-top: 14px;
          display: flex;
          justify-content: flex-end;
        }
        .cart-redesign__buy-link {
          border: 1px solid #f6c28f;
          color: #b85a00;
          background: #fff4e7;
          border-radius: 999px;
          padding: 6px 14px;
          font-size: 13px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .cart-redesign__buy-link:hover {
          background: #ffead1;
          color: #8c4600;
        }
        .cart-redesign__exclusive {
          border-top: 1px dashed #f0c6c6;
          margin-top: 2px;
          padding-top: 20px;
          display: grid;
          gap: 12px;
        }
        .cart-redesign__exclusive-head {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cart-redesign__panel-foot {
          border-top: 1px solid #eef4f0;
          padding: 18px 22px 22px;
          display: grid;
          gap: 14px;
          background: #fcfffd;
        }
        .cart-redesign__coupon {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .cart-redesign__coupon input {
          min-width: 240px;
          flex: 1;
          border-radius: 999px;
        }
        .cart-redesign__coupon button {
          border-radius: 999px;
          padding: 12px 20px;
          font-weight: 600;
        }
        .cart-redesign__bottom-actions {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
          flex-wrap: wrap;
        }
        .cart-redesign__summary {
          position: sticky;
          top: 100px;
          border: 1px solid #e1ede6;
          border-radius: 20px;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 10px 30px rgba(30, 97, 62, 0.06);
        }
        .cart-redesign__summary-head {
          padding: 20px 22px;
          border-bottom: 1px solid #edf4ef;
          background: #fbfdfb;
        }
        .cart-redesign__summary-head p {
          color: #7b8780;
          font-size: 14px;
        }
        .cart-redesign__summary-list {
          padding: 18px 22px 4px;
          display: grid;
          gap: 12px;
        }
        .cart-redesign__summary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #42544a;
          font-size: 15px;
        }
        .cart-redesign__summary-row strong {
          color: #1e3a2b;
          font-size: 16px;
        }
        .cart-redesign__summary-row--discount strong {
          color: #299e60;
        }
        .cart-redesign__summary-total {
          margin: 12px 22px 0;
          border-top: 1px dashed #d8e7dd;
          padding: 14px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 16px;
          color: #1e3a2b;
        }
        .cart-redesign__summary-total strong {
          font-size: 24px;
          color: #1a623d;
        }
        .cart-redesign__summary-ctas {
          padding: 8px 22px 18px;
          display: grid;
          gap: 10px;
        }
        .cart-redesign__trust {
          border-top: 1px solid #edf4ef;
          padding: 16px 22px 22px;
          background: #fcfffd;
        }
        .cart-redesign__trust-list {
          display: grid;
          gap: 8px;
        }
        .cart-redesign__trust-list span {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #506257;
          font-size: 14px;
        }
        .cart-redesign__trust-list i {
          color: #299e60;
          font-size: 18px;
        }
        .cart-redesign__delivery-zone {
          padding: 14px 22px 0;
        }
        .cart-redesign__zone-toggle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .cart-redesign__zone-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 10px 8px;
          border-radius: 12px;
          border: 1.5px solid #d8e7dd;
          background: #f8fdf9;
          color: #506257;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .cart-redesign__zone-btn i {
          font-size: 18px;
          color: #7aaa8e;
        }
        .cart-redesign__zone-btn:hover {
          border-color: #299e60;
          background: #eef8f2;
          color: #1e6a42;
        }
        .cart-redesign__zone-btn.active {
          border-color: #299e60;
          background: linear-gradient(135deg, #e8f7ef 0%, #d4f0e2 100%);
          color: #1a5c38;
          box-shadow: 0 4px 12px rgba(41, 158, 96, 0.15);
        }
        .cart-redesign__zone-btn.active i {
          color: #299e60;
        }
        .cart-redesign__zone-price {
          font-size: 15px;
          font-weight: 700;
          color: #1a5c38;
          margin-top: 2px;
        }
        .cart-redesign__zone-btn:not(.active) .cart-redesign__zone-price {
          color: #8aaa97;
        }
        @media (max-width: 1399px) {
          .cart-redesign__line-grid {
            grid-template-columns: 1fr 1fr;
          }
          .cart-redesign__total-block {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 991px) {
          .cart-redesign__hero {
            flex-direction: column;
          }
          .cart-redesign__title {
            font-size: 26px;
          }
          .cart-redesign__summary {
            position: static;
          }
        }
        @media (max-width: 767px) {
          .cart-redesign__items {
            padding: 16px;
          }
          .cart-redesign__panel-head {
            padding: 14px 16px;
            flex-direction: column;
            align-items: flex-start;
          }
          .cart-redesign__item {
            grid-template-columns: 1fr;
            padding: 14px;
          }
          .cart-redesign__thumb {
            width: 100%;
            height: 180px;
          }
          .cart-redesign__line-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .cart-redesign__action-row {
            justify-content: flex-start;
          }
          .cart-redesign__panel-foot {
            padding: 16px;
          }
          .cart-redesign__bottom-actions {
            justify-content: flex-start;
          }
          .cart-redesign__chips {
            justify-content: flex-start;
          }
          .cart-redesign__hero {
            padding: 18px;
          }
        }
      `}</style>
    </section>
  );
};

export default CartSection;
