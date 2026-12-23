"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductCard } from "./ProductTabSection";
import dynamic from "next/dynamic";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import ProductCompare from "./ProductCompare";
import { trackViewContent, trackAddToCart } from "@/lib/metaPixel";
import { pushViewItem, pushAddToCart } from "@/lib/dataLayer";
import { formatMoney } from "@/lib/money";
import { API_ORIGIN } from "@/lib/api-origin";

const API_BASE_URL = API_ORIGIN;

// WhatsApp / Call number used in the buy-bar
const WA_NUMBER = "8801348080750";
const CALL_NUMBER = "01348080750";

const ProductDetailsTwo = ({ product, discountText }) => {
  const [isHydrated, setIsHydrated] = useState(false);
  // ---------- variant + image state ----------
  const productImages = product?.images?.length
    ? product.images.map((img) => img.image)
    : ["/assets/images/thumbs/product-details-two-thumb1.png"];

  const [selectedVariantId, setSelectedVariantId] = useState(
    product?.variants?.find((v) => v.is_default)?.id ||
      product?.variants?.[0]?.id
  );
  const selectedVariant = product?.variants?.find(
    (v) => v.id === selectedVariantId
  );

  const [mainImage, setMainImage] = useState(
    selectedVariant?.image || productImages[0]
  );

  useEffect(() => {
    if (selectedVariant?.image) {
      setMainImage(selectedVariant.image);
    }
  }, [selectedVariantId, selectedVariant]);

  useEffect(() => {
    // Wait for two paint frames so component-scoped styles are available before
    // replacing the reload skeleton with the interactive product view.
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setIsHydrated(true));
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, []);

  // Inject Bengali + display fonts once
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!document.getElementById("pdv2-fonts")) {
      const link = document.createElement("link");
      link.id = "pdv2-fonts";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Hind+Siliguri:wght@400;500;600;700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  // ---------- Pixel/GA tracking ----------
  useEffect(() => {
    if (!product?.id) return;
    const price = selectedVariant?.final_price || selectedVariant?.price || 0;
    trackViewContent({
      product,
      variant: selectedVariant,
      contentName: product.name,
      value: price,
    });
    pushViewItem({
      id: product.id,
      name: product.name,
      price,
      category: product?.category?.name || product?.short_description || "",
    });
  }, [product?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Parse attributes if present
  let attributes = {};
  if (selectedVariant?.attributes) {
    try {
      attributes = JSON.parse(selectedVariant.attributes.replace(/'/g, '"'));
    } catch {
      attributes = {};
    }
  }

  const router = useRouter();
  const { addToCart, loading: cartLoading } = useCart();
  const { user } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  // ---------- Reviews ----------
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewStats, setReviewStats] = useState({
    average: 0,
    total: 0,
    distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  });
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!product?.id) return;
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1.0/customers/products/${product.id}/reviews/`
        );
        if (res.ok) {
          const data = await res.json();
          const reviewsList = Array.isArray(data) ? data : data.data || [];
          setReviews(reviewsList);
          if (reviewsList.length > 0) {
            const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
            let totalRating = 0;
            reviewsList.forEach((r) => {
              distribution[r.rating] = (distribution[r.rating] || 0) + 1;
              totalRating += r.rating;
            });
            setReviewStats({
              average: (totalRating / reviewsList.length).toFixed(1),
              total: reviewsList.length,
              distribution,
            });
          }
        }
      } catch (err) {
        console.error("Error fetching reviews:", err);
      } finally {
        setReviewsLoading(false);
      }
    };
    fetchReviews();
  }, [product?.id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to write a review");
      return;
    }
    if (!reviewForm.comment.trim()) {
      toast.error("Please write a review comment");
      return;
    }
    setSubmittingReview(true);
    try {
      const token = localStorage.getItem("access_token");
      const res = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/products/${product.id}/reviews/`,
        {
          method: "POST",
          headers: {
            Authorization: `JWT ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            rating: reviewForm.rating,
            comment: reviewForm.comment,
            orderitem_id: 0,
          }),
        }
      );
      if (res.ok) {
        const newReview = await res.json();
        setReviews((prev) => [newReview, ...prev]);
        setReviewForm({ rating: 5, comment: "" });
        toast.success("Review submitted successfully!");
      } else {
        const errorData = await res.json();
        toast.error(
          errorData?.detail ||
            errorData?.non_field_errors?.[0] ||
            "You can only review products you have purchased and received"
        );
      }
    } catch (err) {
      toast.error("Failed to submit review");
    } finally {
      setSubmittingReview(false);
    }
  };

  // ---------- Star helper ----------
  const renderStars = (rating, sizePx = 16) => {
    const r = Number(rating) || 0;
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <span
          key={i}
          style={{
            color: i < Math.round(r) ? "#F59E0B" : "#E5D9C5",
            fontSize: `${sizePx}px`,
            display: "inline-flex",
          }}
        >
          <i className="ph-fill ph-star" />
        </span>
      ));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  // ---------- Cart / Buy handlers ----------
  const handleAddToCart = async (e) => {
    if (!selectedVariant) {
      toast.error("Please select a variant");
      return;
    }
    if (quantity > selectedVariant.available_stock) {
      toast.error(
        `Only ${selectedVariant.available_stock} items available in stock`
      );
      return;
    }

    let flyStartX = window.innerWidth - 40;
    let flyStartY = window.innerHeight / 2;
    if (e?.currentTarget) {
      const btnRect = e.currentTarget.getBoundingClientRect();
      flyStartX = btnRect.left + btnRect.width / 2;
      flyStartY = btnRect.top;
    }
    const flyImage =
      product?.images?.[0]?.image ||
      "/assets/images/thumbs/product-two-img1.png";

    setAddingToCart(true);
    const result = await addToCart(selectedVariant.id, quantity);
    setAddingToCart(false);

    if (result.success) {
      const unitPrice =
        selectedVariant?.final_price || selectedVariant?.price || 0;
      trackAddToCart({
        product,
        variant: selectedVariant,
        contentName: product.name,
        value: unitPrice * quantity,
        quantity,
      });
      pushAddToCart({
        id: product.id,
        name: product.name,
        price: unitPrice,
        quantity,
        category: product?.category?.name || product?.short_description || "",
      });
      window.dispatchEvent(
        new CustomEvent("flyToCart", {
          detail: { imageUrl: flyImage, startX: flyStartX, startY: flyStartY },
        })
      );
      toast.success("Item added to cart successfully!");
      setQuantity(1);
    } else {
      toast.error(result.error || "Failed to add item to cart");
    }
  };

  const handleBuyNow = async () => {
    if (!selectedVariant) {
      toast.error("Please select a variant");
      return;
    }
    if (quantity > selectedVariant.available_stock) {
      toast.error(
        `Only ${selectedVariant.available_stock} items available in stock`
      );
      return;
    }
    setBuyingNow(true);
    const result = await addToCart(selectedVariant.id, quantity);
    if (result.success) {
      const unitPrice =
        selectedVariant?.final_price || selectedVariant?.price || 0;
      trackAddToCart({
        product,
        variant: selectedVariant,
        contentName: product.name,
        value: unitPrice * quantity,
        quantity,
      });
      pushAddToCart({
        id: product.id,
        name: product.name,
        price: unitPrice,
        quantity,
        category: product?.category?.name || product?.short_description || "",
      });
      router.push("/checkout");
    } else {
      toast.error(result.error || "Failed to add item to cart");
      setBuyingNow(false);
    }
  };

  const incrementQuantity = () => {
    if (selectedVariant && quantity < selectedVariant.available_stock) {
      setQuantity(quantity + 1);
    }
  };
  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  // ---------- Derived display values ----------
  const finalPrice = selectedVariant?.final_price ?? selectedVariant?.price ?? 0;
  const regularPrice = selectedVariant?.price ?? 0;
  const hasDiscount =
    regularPrice && finalPrice && Number(regularPrice) > Number(finalPrice);
  const saveAmount = hasDiscount ? Number(regularPrice) - Number(finalPrice) : 0;
  const discountPct = hasDiscount
    ? Math.round((saveAmount / Number(regularPrice)) * 100)
    : 0;

  const stockLeft = selectedVariant?.available_stock ?? 0;
  const lowStock = stockLeft > 0 && stockLeft <= 50;
  const soldCount =
    product?.sold_count ??
    product?.total_orders ??
    product?.orders_count ??
    null;
  const showBestSellingBadge = Boolean(
    product?.is_best_selling ||
      product?.best_selling ||
      Number(soldCount) > 0
  );

  const categoryName =
    product?.category?.name || product?.category_name || "Product";

  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Hello, I'd like to know more about "${product?.name || ""}".`
  )}`;

  return (
    <section className={`pdv2 ${isHydrated ? "" : "pdv2--loading"}`} aria-busy={!isHydrated}>
      {!isHydrated && (
        <div className="pdv2-skeleton" aria-hidden="true">
          <div className="pdv2-skeleton__image shimmer" />
          <div className="pdv2-skeleton__info">
            <span className="pdv2-skeleton__line pdv2-skeleton__line--eyebrow shimmer" />
            <span className="pdv2-skeleton__line pdv2-skeleton__line--title shimmer" />
            <span className="pdv2-skeleton__line pdv2-skeleton__line--title-short shimmer" />
            <span className="pdv2-skeleton__line pdv2-skeleton__line--body shimmer" />
            <span className="pdv2-skeleton__line pdv2-skeleton__line--price shimmer" />
            <span className="pdv2-skeleton__button shimmer" />
          </div>
        </div>
      )}
      <div className="pdv2-wrap">
        {/* Inline breadcrumb */}
        <div className="pdv2-crumb">
          <Link href="/">Home</Link> ›{" "}
          {product?.category?.slug ? (
            <Link href={`/category/${product.category.slug}`}>
              {categoryName}
            </Link>
          ) : (
            <span>{categoryName}</span>
          )}{" "}
          › <b>{product?.name}</b>
        </div>

        {/* ====== MAIN GRID ====== */}
        <div className="pdv2-grid">
          {/* ---------- GALLERY ---------- */}
          <div className="pdv2-gallery">
            <div className="pdv2-mainimg">
              {hasDiscount && (
                <span className="pdv2-badge-off">−{discountPct}%</span>
              )}
              <span className="pdv2-badge-cod">Cash on Delivery ✓</span>
              <img src={mainImage} alt={product?.name || "product"} />
            </div>

            {productImages.length > 1 && (
              <div className="pdv2-thumbs">
                {productImages.slice(0, 5).map((image, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => setMainImage(image)}
                    className={`pdv2-thumb ${mainImage === image ? "active" : ""}`}
                    aria-label={`thumbnail ${index + 1}`}
                  >
                    <img src={image} alt={`thumb-${index}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ---------- INFO ---------- */}
          <div className="pdv2-info">
            {showBestSellingBadge && (
              <span className="pdv2-pill">
                <i className="ph-fill ph-fire" />
                Best Selling Product
              </span>
            )}

            <h1 className="pdv2-title">{product?.name}</h1>

            <div className="pdv2-ratingrow">
              <span className="pdv2-stars">
                {renderStars(product?.rating || 0)}
              </span>
              <span className="pdv2-rv">
                {product?.rating ? Number(product.rating).toFixed(1) : "0.0"} (
                {product?.review_count || reviewStats.total || 0} reviews)
              </span>
              {soldCount ? (
                <span className="pdv2-sold">🔥 {soldCount}+ sold</span>
              ) : null}
            </div>

            {product?.short_description ? (
              <div className="pdv2-tagline">{product.short_description}</div>
            ) : null}

            {/* Price */}
            <div className="pdv2-pricebox">
              <span className="pdv2-price-now">৳{formatMoney(finalPrice)}</span>
              {hasDiscount && (
                <>
                  <span className="pdv2-price-old">৳{formatMoney(regularPrice)}</span>
                  <span className="pdv2-price-save">
                    Save ৳{formatMoney(saveAmount)}
                  </span>
                </>
              )}
            </div>

            {/* Variants */}
            {product?.variants?.length > 1 && (
              <>
                <div className="pdv2-label">
                  📦 Choose Variant
                </div>
                <div className="pdv2-variants">
                  {product.variants.map((variant) => {
                    let vAttrs = {};
                    try {
                      vAttrs = JSON.parse(
                        (variant.attributes || "{}").replace(/'/g, '"')
                      );
                    } catch {}
                    const isSel = selectedVariantId === variant.id;
                    return (
                      <button
                        type="button"
                        key={variant.id}
                        className={`pdv2-var ${isSel ? "sel" : ""}`}
                        onClick={() => setSelectedVariantId(variant.id)}
                      >
                        <div className="vt">{variant.name}</div>
                        <div className="vp">
                          ৳{formatMoney(variant.final_price ?? variant.price)}
                        </div>
                        {Object.keys(vAttrs).length > 0 && (
                          <div className="vsub">
                            {Object.entries(vAttrs)
                              .map(([k, v]) => `${v}`)
                              .join(" • ")}
                          </div>
                        )}
                        {variant.available_stock === 0 && (
                          <div className="vsub vout">Out of Stock</div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* Quantity + Stock left */}
            <div className="pdv2-qtyrow">
              <div className="pdv2-qty">
                <button
                  type="button"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  aria-label="decrease"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  min={1}
                  max={stockLeft || 1}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    if (val >= 1 && val <= stockLeft) setQuantity(val);
                  }}
                />
                <button
                  type="button"
                  onClick={incrementQuantity}
                  disabled={quantity >= stockLeft}
                  aria-label="increase"
                >
                  +
                </button>
              </div>
              {stockLeft > 0 ? (
                lowStock ? (
                  <span className="pdv2-stockleft">
                    ⚡ Only <b>{stockLeft} pcs</b> left — order now!
                  </span>
                ) : (
                  <span className="pdv2-stockleft">
                    ✅ In Stock: <b>{stockLeft}+ pcs</b>
                  </span>
                )
              ) : (
                <span className="pdv2-stockleft pdv2-stockleft-out">
                  Out of Stock
                </span>
              )}
            </div>

            {/* COD bar */}
            <div className="pdv2-codbar">
              <div className="ic">💵</div>
              <div>
                <div className="ct">
                  Cash on Delivery — Pay when you receive
                </div>
                <div className="cs">
                  Delivery Charge: Inside Dhaka ৳60 • Outside Dhaka ৳120 • Arrives in 2–5 days
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="pdv2-cta">
              <button
                type="button"
                className="pdv2-btn pdv2-btn-buy"
                onClick={handleBuyNow}
                disabled={
                  buyingNow ||
                  cartLoading ||
                  !selectedVariant ||
                  stockLeft === 0
                }
              >
                {buyingNow ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                    />
                    Processing...
                  </>
                ) : (
                  <>⚡ Order Now</>
                )}
              </button>
              <button
                type="button"
                className="pdv2-btn pdv2-btn-cart"
                onClick={handleAddToCart}
                disabled={
                  addingToCart ||
                  cartLoading ||
                  !selectedVariant ||
                  stockLeft === 0
                }
              >
                {addingToCart ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                    />
                    Adding...
                  </>
                ) : (
                  <>🛒 Add to Cart</>
                )}
              </button>
            </div>

            <a
              className="pdv2-ordernow"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 Order / Ask via WhatsApp — {CALL_NUMBER}
            </a>

            {/* Trust badges */}
            <div className="pdv2-trust">
              <div className="ti">
                <div className="tic">🚚</div>
                <div className="tt">Fast Delivery</div>
                <div className="ts">2–5 Days</div>
              </div>
              <div className="ti">
                <div className="tic">🔁</div>
                <div className="tt">7-Day Returns</div>
                <div className="ts">Easy Terms</div>
              </div>
              <div className="ti">
                <div className="tic">✅</div>
                <div className="tt">100% Original</div>
                <div className="ts">Guaranteed</div>
              </div>
              <div className="ti">
                <div className="tic">🔒</div>
                <div className="tt">Secure Payment</div>
                <div className="ts">bKash/Nagad/COD</div>
              </div>
            </div>

            {/* Sold-by — store card */}
            {product?.store?.name && (
              <Link
                href={
                  product?.store?.id
                    ? `/shop?store=${product.store.id}`
                    : "/vendor"
                }
                className="pdv2-soldby"
              >
                <span className="logo">
                  {product.store.logo ? (
                    <img
                      src={product.store.logo}
                      alt={product.store.name}
                    />
                  ) : (
                    <i className="ph-fill ph-storefront" />
                  )}
                </span>
                <div className="info">
                  <div className="lbl">Sold by</div>
                  <div className="nm">{product.store.name}</div>
                </div>
                <span className="visit">
                  Visit Store <i className="ph ph-arrow-right" />
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* ====== DESCRIPTION + REVIEWS TABS ====== */}
        <div className="pdv2-section pdv2-tabsection">
          <div className="pdv2-tabbar" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "description"}
              className={`pdv2-tab ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              <i className="ph ph-info" />
              <span>DESCRIPTION</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "reviews"}
              className={`pdv2-tab ${activeTab === "reviews" ? "active" : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              <i className="ph-fill ph-star" />
              <span>REVIEWS{reviewStats.total ? ` (${reviewStats.total})` : ""}</span>
            </button>
          </div>

          {activeTab === "description" && (
            <div className="pdv2-desc">
              {product?.description ? (
                <div
                  className="pdv2-desc-body"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              ) : (
                <p>{product?.short_description}</p>
              )}

              {Object.keys(attributes).length > 0 && (
                <>
                  <h3>✨ Key Features</h3>
                  <ul>
                    {Object.entries(attributes).map(([k, v]) => (
                      <li key={k}>
                        <b>{k}:</b> {v}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          {activeTab === "reviews" && (
          <div className="pdv2-reviews">
          <div className="revtop">
            <div className="revtop-left">
              <div className="bignum">
                {reviewStats.total > 0
                  ? reviewStats.average
                  : product?.rating
                  ? Number(product.rating).toFixed(1)
                  : "0.0"}
              </div>
              <div className="stars">
                {renderStars(
                  reviewStats.total > 0
                    ? reviewStats.average
                    : product?.rating || 0,
                  18
                )}
              </div>
              <div className="rcount">
                {reviewStats.total > 0
                  ? `${reviewStats.total} reviews`
                  : "No reviews yet"}
              </div>
            </div>

            <div className="bars">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = reviewStats.distribution[star] || 0;
                const pct =
                  reviewStats.total > 0
                    ? Math.round((count / reviewStats.total) * 100)
                    : 0;
                return (
                  <div key={star} className="barrow">
                    <span>{star}★</span>
                    <div className="bartrack">
                      <div className="barfill" style={{ width: `${pct}%` }} />
                    </div>
                    <span>{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {reviewsLoading ? (
            <div style={{ textAlign: "center", padding: "30px 0" }}>
              <div className="spinner-border" role="status" />
            </div>
          ) : reviews.length === 0 ? (
            <p style={{ color: "#6B5B4D", padding: "12px 0" }}>
              No reviews yet — be the first to review this product!
            </p>
          ) : (
            reviews.slice(0, 6).map((review) => {
              const name = review.customer?.name || "Customer";
              const initial = name.trim().charAt(0).toUpperCase();
              return (
                <div className="review" key={review.id}>
                  <div className="av">
                    {review.customer?.profile_image ? (
                      <img src={review.customer.profile_image} alt={name} />
                    ) : (
                      initial
                    )}
                  </div>
                  <div>
                    <div className="rname">
                      {name}{" "}
                      <span className="verified">✓ Verified Order</span>
                    </div>
                    <div className="rstars">{renderStars(review.rating, 13)}</div>
                    <div className="rtext">{review.comment}</div>
                    {review.image && (
                      <img
                        src={review.image}
                        alt="review"
                        className="rimg"
                      />
                    )}
                    <div className="rdate">{formatDate(review.created_at)}</div>
                  </div>
                </div>
              );
            })
          )}

          {/* Write a review */}
          <div className="pdv2-write">
            <h3>📝 Write a Review</h3>
            {!user ? (
              <p>
                Please{" "}
                <Link href="/login" style={{ color: "#299e60", fontWeight: 700 }}>
                  login
                </Link>{" "}
                to write a review.
              </p>
            ) : (
              <form onSubmit={handleSubmitReview}>
                <div className="pdv2-write-row">
                  <span style={{ fontWeight: 600 }}>Your Rating:</span>
                  <div className="pdv2-write-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() =>
                          setReviewForm((prev) => ({ ...prev, rating: star }))
                        }
                        style={{
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          color:
                            star <= reviewForm.rating ? "#F59E0B" : "#E5D9C5",
                          fontSize: "22px",
                          padding: 0,
                        }}
                      >
                        <i className="ph-fill ph-star" />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  className="pdv2-textarea"
                  rows={4}
                  placeholder="Share your experience with this product..."
                  value={reviewForm.comment}
                  onChange={(e) =>
                    setReviewForm((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  required
                />
                <p style={{ fontSize: 12, color: "#6B5B4D", margin: "8px 0" }}>
                  You can only review products you have purchased and received.
                </p>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="pdv2-btn pdv2-btn-buy"
                  style={{ width: "auto", padding: "12px 28px" }}
                >
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            )}
          </div>
          </div>
          )}
        </div>

        {/* ====== FAQ ====== */}
        <div className="pdv2-section pdv2-faq">
          <h2>❓ Frequently Asked Questions</h2>
          <details open>
            <summary>Is Cash on Delivery (COD) available?</summary>
            <p>
              Yes! Cash on Delivery is available across all of Bangladesh. Inspect the product on arrival, then pay.
            </p>
          </details>
          <details>
            <summary>What is the delivery charge and how long will it take?</summary>
            <p>
              Inside Dhaka ৳60, outside Dhaka ৳120. Orders usually arrive within 2–5 working days.
            </p>
          </details>
          <details>
            <summary>Can I return the product if I don't like it?</summary>
            <p>
              Yes, we offer a 7-day return policy. If the product is in original condition, it can be returned or exchanged.
            </p>
          </details>
          <details>
            <summary>How do I place an order?</summary>
            <p>
              Click the "Order Now" button, or place your order directly via WhatsApp / phone at {CALL_NUMBER}.
            </p>
          </details>
        </div>

        {/* ====== Compare + Related ====== */}
        {/* <ProductCompare
          currentProduct={product}
          relatedProducts={product?.related_products}
        /> */}

        {product?.related_products?.length > 0 && (
          <div className="pdv2-section">
            <h2>🔗 Related Products</h2>
            <div className="row g-4">
              {product.related_products.map((relatedProduct) => (
                <div
                  className="col-sm-6 col-lg-4 col-xl-3"
                  key={relatedProduct.id}
                >
                  <ProductCard product={relatedProduct} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ===== Sticky mobile buy bar ===== */}
      <div className="pdv2-mobilebuy">
        <span className="mp">৳{formatMoney(finalPrice)}</span>
        <button
          type="button"
          className="mbtn"
          onClick={handleBuyNow}
          disabled={
            buyingNow || cartLoading || !selectedVariant || stockLeft === 0
          }
        >
          ⚡ Order Now
        </button>
      </div>

      <style jsx global>{`
        .pdv2 {
          /* Brand colors — Green primary + Orange accent */
          --pdv2-bg: #f7faf8;
          --pdv2-card: #ffffff;
          --pdv2-ink: #1f2937;
          --pdv2-ink-soft: #6b7280;
          --pdv2-line: #e5e7eb;
          --pdv2-buy: #299e60;         /* Brand green - primary CTA */
          --pdv2-buy-dark: #1f7a4a;
          --pdv2-cod: #15803d;          /* Slightly darker green for COD */
          --pdv2-cod-soft: #e6f4ea;
          --pdv2-gold: #f59e0b;         /* Stars (universal) */
          --pdv2-accent: #fa7800;       /* Brand orange - sale / discount */
          --pdv2-accent-soft: #fff1e0;
          --pdv2-shadow: 0 10px 30px -12px rgba(40, 80, 60, 0.18);

          background: var(--pdv2-bg);
          background-image: radial-gradient(
              circle at 12% 8%,
              rgba(41, 158, 96, 0.04),
              transparent 35%
            ),
            radial-gradient(
              circle at 90% 30%,
              rgba(250, 120, 0, 0.04),
              transparent 40%
            );
          color: var(--pdv2-ink);
          font-family: "Hind Siliguri", "Quicksand", -apple-system,
            BlinkMacSystemFont, sans-serif;
          line-height: 1.6;
          padding: 24px 0 120px;
        }
        @media (min-width: 880px) {
          .pdv2 {
            padding-bottom: 60px;
          }
        }
        .pdv2 *,
        .pdv2 *:before,
        .pdv2 *:after {
          box-sizing: border-box;
        }
        .pdv2 a {
          color: inherit;
          text-decoration: none;
        }
        .pdv2-wrap {
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 16px;
        }
        @media (min-width: 768px) {
          .pdv2-wrap {
            padding: 0 32px;
          }
        }
        @media (min-width: 1280px) {
          .pdv2-wrap {
            padding: 0 48px;
          }
        }
        @media (min-width: 1600px) {
          .pdv2-wrap {
            max-width: 1560px;
            padding: 0 56px;
          }
        }
        .pdv2-crumb {
          font-size: 13px;
          color: var(--pdv2-ink-soft);
          padding: 4px 0 14px;
        }
        .pdv2-crumb b {
          color: var(--pdv2-ink);
        }
        .pdv2-crumb a:hover {
          color: var(--pdv2-buy);
        }

        .pdv2-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 22px;
          padding: 8px 0 30px;
          align-items: start;
        }
        @media (min-width: 768px) {
          .pdv2-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
            gap: 40px;
            align-items: start;
          }
        }
        @media (min-width: 1200px) {
          .pdv2-grid {
            grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
            gap: 56px;
          }
        }
        @media (min-width: 1440px) {
          .pdv2-grid {
            grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.2fr);
            gap: 72px;
          }
        }

        /* ---- Gallery (sticky on desktop) ---- */
        .pdv2-gallery {
          align-self: start;
        }
        @media (min-width: 768px) {
          .pdv2-gallery {
            position: -webkit-sticky;
            position: sticky;
            top: 90px;
            align-self: start;
            max-height: calc(100vh - 110px);
            overflow-y: auto;
            scrollbar-width: thin;
          }
          .pdv2-gallery::-webkit-scrollbar {
            width: 4px;
          }
          .pdv2-gallery::-webkit-scrollbar-thumb {
            background: var(--pdv2-line);
            border-radius: 4px;
          }
        }
        .pdv2-mainimg {
          position: relative;
          aspect-ratio: 1;
          border-radius: 20px;
          overflow: hidden;
          background: #fff;
          border: 1px solid var(--pdv2-line);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--pdv2-shadow);
        }
        .pdv2-mainimg img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .pdv2-badge-off {
          position: absolute;
          top: 14px;
          left: 14px;
          background: var(--pdv2-accent);
          color: #fff;
          font-weight: 700;
          font-size: 13px;
          padding: 5px 12px;
          border-radius: 999px;
          font-family: "Bricolage Grotesque", sans-serif;
          z-index: 2;
        }
        .pdv2-badge-cod {
          position: absolute;
          top: 14px;
          right: 14px;
          background: var(--pdv2-cod);
          color: #fff;
          font-weight: 600;
          font-size: 12px;
          padding: 5px 11px;
          border-radius: 999px;
          z-index: 2;
        }
        .pdv2-thumbs {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
          margin-top: 10px;
        }
        .pdv2-thumb {
          aspect-ratio: 1;
          border-radius: 12px;
          border: 1.5px solid var(--pdv2-line);
          background: #fff;
          padding: 4px;
          cursor: pointer;
          transition: 0.18s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pdv2-thumb img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .pdv2-thumb.active,
        .pdv2-thumb:hover {
          border-color: var(--pdv2-buy);
        }

        /* ---- Info ---- */
        .pdv2-info {
          display: flex;
          flex-direction: column;
        }
        .pdv2-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--pdv2-cod-soft);
          color: var(--pdv2-cod);
          font-weight: 600;
          font-size: 12.5px;
          padding: 5px 11px;
          border-radius: 999px;
          align-self: flex-start;
          margin-bottom: 12px;
        }
        .pdv2-title {
          font-size: 23px;
          line-height: 1.35;
          font-weight: 700;
          letter-spacing: -0.2px;
          margin: 0 0 8px;
          color: var(--pdv2-ink);
        }
        @media (min-width: 880px) {
          .pdv2-title {
            font-size: 26px;
          }
        }
        @media (min-width: 1280px) {
          .pdv2-title {
            font-size: 30px;
            line-height: 1.3;
          }
        }
        .pdv2-ratingrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 6px 0;
          flex-wrap: wrap;
        }
        .pdv2-stars {
          display: inline-flex;
          gap: 1px;
        }
        .pdv2-rv {
          font-size: 13.5px;
          color: var(--pdv2-ink-soft);
        }
        .pdv2-sold {
          font-size: 13px;
          color: var(--pdv2-cod);
          font-weight: 600;
        }
        .pdv2-tagline {
          background: #fff6e9;
          border-left: 4px solid var(--pdv2-gold);
          padding: 11px 14px;
          border-radius: 0 12px 12px 0;
          font-weight: 600;
          font-size: 15px;
          margin: 14px 0 18px;
          color: var(--pdv2-ink);
        }
        .pdv2-pricebox {
          display: flex;
          align-items: baseline;
          gap: 12px;
          flex-wrap: wrap;
        }
        .pdv2-price-now {
          font-family: "Bricolage Grotesque", sans-serif;
          font-weight: 800;
          font-size: 38px;
          color: var(--pdv2-buy);
          line-height: 1;
        }
        @media (min-width: 1280px) {
          .pdv2-price-now {
            font-size: 44px;
          }
        }
        .pdv2-price-old {
          font-size: 19px;
          color: var(--pdv2-ink-soft);
          text-decoration: line-through;
        }
        .pdv2-price-save {
          background: var(--pdv2-accent-soft);
          color: var(--pdv2-accent);
          font-weight: 700;
          font-size: 13px;
          padding: 3px 10px;
          border-radius: 8px;
        }

        .pdv2-label {
          font-weight: 700;
          font-size: 14px;
          margin: 20px 0 10px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--pdv2-ink);
        }
        .pdv2-variants {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
          gap: 9px;
        }
        .pdv2-var {
          border: 1.5px solid var(--pdv2-line);
          background: #fff;
          border-radius: 14px;
          padding: 12px 8px;
          text-align: center;
          cursor: pointer;
          transition: 0.18s;
          font-family: inherit;
        }
        .pdv2-var .vt {
          font-weight: 700;
          font-size: 14px;
          color: var(--pdv2-ink);
        }
        .pdv2-var .vp {
          font-family: "Bricolage Grotesque", sans-serif;
          font-weight: 700;
          font-size: 16px;
          color: var(--pdv2-ink);
          margin-top: 3px;
        }
        .pdv2-var .vsub {
          font-size: 11px;
          color: var(--pdv2-cod);
          margin-top: 2px;
          font-weight: 600;
        }
        .pdv2-var .vout {
          color: var(--pdv2-buy);
        }
        .pdv2-var.sel {
          border-color: var(--pdv2-buy);
          background: #ecf8f1;
          box-shadow: 0 0 0 3px rgba(41, 158, 96, 0.15);
        }
        .pdv2-var:hover {
          border-color: var(--pdv2-buy);
        }

        .pdv2-qtyrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 18px 0;
          flex-wrap: wrap;
        }
        .pdv2-qty {
          display: flex;
          align-items: center;
          border: 1.5px solid var(--pdv2-line);
          border-radius: 12px;
          overflow: hidden;
          background: #fff;
        }
        .pdv2-qty button {
          width: 42px;
          height: 42px;
          border: none;
          background: #fff;
          font-size: 20px;
          cursor: pointer;
          color: var(--pdv2-ink);
          font-family: "Bricolage Grotesque", sans-serif;
        }
        .pdv2-qty button:hover:not(:disabled) {
          background: var(--pdv2-bg);
        }
        .pdv2-qty button:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .pdv2-qty input {
          width: 50px;
          height: 42px;
          border: none;
          text-align: center;
          font-size: 16px;
          font-weight: 700;
          font-family: "Bricolage Grotesque", sans-serif;
          outline: none;
          -moz-appearance: textfield;
        }
        .pdv2-qty input::-webkit-outer-spin-button,
        .pdv2-qty input::-webkit-inner-spin-button {
          -webkit-appearance: none;
        }
        .pdv2-stockleft {
          font-size: 13px;
          color: var(--pdv2-ink-soft);
        }
        .pdv2-stockleft b {
          color: var(--pdv2-buy);
        }
        .pdv2-stockleft-out {
          color: var(--pdv2-buy);
          font-weight: 700;
        }

        .pdv2-codbar {
          display: flex;
          gap: 12px;
          background: var(--pdv2-cod-soft);
          border: 1px solid #c5e6cf;
          border-radius: 14px;
          padding: 14px 16px;
          margin: 8px 0 18px;
        }
        .pdv2-codbar .ic {
          font-size: 26px;
        }
        .pdv2-codbar .ct {
          font-weight: 700;
          font-size: 15px;
          color: var(--pdv2-cod);
        }
        .pdv2-codbar .cs {
          font-size: 13px;
          color: #2e5a3c;
        }

        .pdv2-cta {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        @media (max-width: 480px) {
          .pdv2-cta {
            grid-template-columns: 1fr;
          }
        }
        .pdv2-btn {
          border: none;
          border-radius: 14px;
          padding: 16px;
          font-family: "Hind Siliguri", sans-serif;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: 0.18s;
        }
        .pdv2-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }
        .pdv2-btn-buy {
          background: var(--pdv2-buy);
          color: #fff;
          box-shadow: 0 8px 20px -6px rgba(41, 158, 96, 0.5);
        }
        .pdv2-btn-buy:hover:not(:disabled) {
          background: var(--pdv2-buy-dark);
          transform: translateY(-1px);
        }
        .pdv2-btn-cart {
          background: #fff;
          color: var(--pdv2-ink);
          border: 1.5px solid var(--pdv2-line);
        }
        .pdv2-btn-cart:hover:not(:disabled) {
          border-color: var(--pdv2-ink);
        }
        .pdv2-ordernow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 12px;
          background: #fff;
          border: 1.5px solid #d6f0df;
          border-radius: 14px;
          padding: 13px;
          color: var(--pdv2-cod) !important;
          font-weight: 700;
          font-size: 14.5px;
        }
        .pdv2-ordernow:hover {
          background: #f2fbf5;
        }

        .pdv2-trust {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-top: 20px;
        }
        @media (min-width: 520px) {
          .pdv2-trust {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .pdv2-trust .ti {
          background: #fff;
          border: 1px solid var(--pdv2-line);
          border-radius: 12px;
          padding: 12px;
          text-align: center;
        }
        .pdv2-trust .tic {
          font-size: 22px;
        }
        .pdv2-trust .tt {
          font-weight: 700;
          font-size: 12.5px;
          margin-top: 4px;
        }
        .pdv2-trust .ts {
          font-size: 11px;
          color: var(--pdv2-ink-soft);
        }

        .pdv2-soldby {
          display: flex;
          align-items: center;
          gap: 14px;
          background: #fff;
          border: 1px solid var(--pdv2-line);
          border-radius: 14px;
          padding: 14px 18px;
          margin-top: 18px;
          color: var(--pdv2-ink) !important;
          transition: 0.18s;
          text-decoration: none;
        }
        .pdv2-soldby:hover {
          border-color: var(--pdv2-buy);
          box-shadow: 0 6px 18px -10px rgba(41, 158, 96, 0.35);
          transform: translateY(-1px);
        }
        .pdv2-soldby .logo {
          width: 54px;
          height: 54px;
          background: #fff;
          color: var(--pdv2-buy);
          border-radius: 12px;
          border: 1px solid var(--pdv2-line);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .pdv2-soldby .logo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .pdv2-soldby .info {
          flex: 1;
          min-width: 0;
        }
        .pdv2-soldby .lbl {
          font-size: 11.5px;
          color: var(--pdv2-ink-soft);
          line-height: 1.2;
          text-transform: uppercase;
          letter-spacing: 0.4px;
          font-weight: 600;
        }
        .pdv2-soldby .nm {
          font-size: 15px;
          font-weight: 700;
          color: var(--pdv2-ink);
          margin-top: 2px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .pdv2-soldby .visit {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--pdv2-buy);
          background: #ecf8f1;
          padding: 7px 12px;
          border-radius: 999px;
          flex-shrink: 0;
          transition: 0.18s;
        }
        .pdv2-soldby:hover .visit {
          background: var(--pdv2-buy);
          color: #fff;
        }
        .pdv2-soldby .visit i {
          font-size: 13px;
          transition: 0.18s transform;
        }
        .pdv2-soldby:hover .visit i {
          transform: translateX(2px);
        }
        @media (max-width: 480px) {
          .pdv2-soldby .visit span {
            display: none;
          }
        }

        /* ---- Tab bar (Description / Reviews) ---- */
        .pdv2-tabsection {
          padding: 0 !important;
          overflow: hidden;
        }
        .pdv2-tabbar {
          display: flex;
          gap: 8px;
          border-bottom: 1px solid var(--pdv2-line);
          padding: 0 18px;
          background: #faf7f2;
        }
        @media (min-width: 768px) {
          .pdv2-tabbar {
            gap: 32px;
            padding: 0 36px;
          }
        }
        .pdv2-tab {
          background: none;
          border: none;
          padding: 18px 6px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--pdv2-ink-soft);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          position: relative;
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
          transition: 0.18s color, 0.18s border-color;
          outline: none;
        }
        .pdv2-tab i {
          font-size: 17px;
        }
        .pdv2-tab:hover {
          color: var(--pdv2-ink);
        }
        .pdv2-tab.active {
          color: var(--pdv2-ink);
          border-bottom-color: var(--pdv2-gold);
        }
        .pdv2-tabsection > .pdv2-desc,
        .pdv2-tabsection > .pdv2-reviews {
          padding: 24px;
        }
        @media (min-width: 880px) {
          .pdv2-tabsection > .pdv2-desc,
          .pdv2-tabsection > .pdv2-reviews {
            padding: 32px 36px;
          }
        }
        @media (min-width: 1280px) {
          .pdv2-tabsection > .pdv2-desc,
          .pdv2-tabsection > .pdv2-reviews {
            padding: 40px 48px;
          }
        }

        /* ---- Sections ---- */
        .pdv2-section {
          background: var(--pdv2-card);
          border: 1px solid var(--pdv2-line);
          border-radius: 20px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 4px 18px -14px rgba(60, 40, 20, 0.3);
        }
        @media (min-width: 880px) {
          .pdv2-section {
            padding: 32px 36px;
          }
        }
        @media (min-width: 1280px) {
          .pdv2-section {
            padding: 40px 48px;
            border-radius: 24px;
          }
        }
        .pdv2-section h2 {
          font-size: 20px;
          font-weight: 700;
          margin: 0 0 16px;
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--pdv2-ink);
        }
        .pdv2-section h3 {
          font-size: 16px;
          margin: 18px 0 8px;
          color: var(--pdv2-accent);
        }
        .pdv2-desc-body,
        .pdv2-desc p {
          font-size: 15px;
          color: var(--pdv2-ink);
        }
        .pdv2-desc-body img {
          max-width: 100%;
          height: auto;
          border-radius: 12px;
          margin: 8px 0;
        }
        .pdv2-desc ul {
          list-style: none;
          padding: 0;
          margin: 6px 0;
          display: grid;
          gap: 8px;
        }
        .pdv2-desc ul li {
          padding-left: 26px;
          position: relative;
          font-size: 15px;
        }
        .pdv2-desc ul li:before {
          content: "✓";
          position: absolute;
          left: 0;
          top: 0;
          color: var(--pdv2-cod);
          font-weight: 800;
        }

        /* ---- Reviews ---- */
        .pdv2-reviews .revtop {
          display: flex;
          gap: 24px;
          align-items: center;
          flex-wrap: wrap;
          padding-bottom: 18px;
          border-bottom: 1px solid var(--pdv2-line);
          margin-bottom: 18px;
        }
        .pdv2-reviews .revtop-left {
          text-align: center;
        }
        .pdv2-reviews .bignum {
          font-family: "Bricolage Grotesque", sans-serif;
          font-weight: 800;
          font-size: 52px;
          color: var(--pdv2-ink);
          line-height: 1;
        }
        .pdv2-reviews .rcount {
          font-size: 12px;
          color: var(--pdv2-ink-soft);
          margin-top: 4px;
        }
        .pdv2-reviews .bars {
          flex: 1;
          min-width: 200px;
          display: grid;
          gap: 6px;
        }
        .pdv2-reviews .barrow {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--pdv2-ink-soft);
        }
        .pdv2-reviews .bartrack {
          flex: 1;
          height: 7px;
          background: #f0e6d7;
          border-radius: 99px;
          overflow: hidden;
        }
        .pdv2-reviews .barfill {
          height: 100%;
          background: var(--pdv2-gold);
          border-radius: 99px;
        }
        .pdv2-reviews .review {
          display: flex;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--pdv2-line);
        }
        .pdv2-reviews .review:last-of-type {
          border-bottom: none;
        }
        .pdv2-reviews .av {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--pdv2-accent);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-family: "Bricolage Grotesque", sans-serif;
          flex-shrink: 0;
          overflow: hidden;
        }
        .pdv2-reviews .av img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .pdv2-reviews .rname {
          font-weight: 700;
          font-size: 14.5px;
          display: flex;
          align-items: center;
          gap: 7px;
          flex-wrap: wrap;
        }
        .pdv2-reviews .verified {
          font-size: 10.5px;
          background: var(--pdv2-cod-soft);
          color: var(--pdv2-cod);
          font-weight: 700;
          padding: 1px 7px;
          border-radius: 99px;
        }
        .pdv2-reviews .rstars {
          display: inline-flex;
          gap: 1px;
          margin-top: 3px;
        }
        .pdv2-reviews .rtext {
          font-size: 14px;
          margin-top: 4px;
          color: var(--pdv2-ink);
        }
        .pdv2-reviews .rimg {
          margin-top: 8px;
          max-width: 160px;
          max-height: 120px;
          object-fit: cover;
          border-radius: 8px;
        }
        .pdv2-reviews .rdate {
          font-size: 11.5px;
          color: var(--pdv2-ink-soft);
          margin-top: 6px;
        }

        .pdv2-write {
          margin-top: 28px;
          padding-top: 22px;
          border-top: 1px dashed var(--pdv2-line);
        }
        .pdv2-write-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }
        .pdv2-write-stars {
          display: inline-flex;
          gap: 4px;
        }
        .pdv2-textarea {
          width: 100%;
          border: 1.5px solid var(--pdv2-line);
          border-radius: 12px;
          padding: 12px 14px;
          font-family: "Hind Siliguri", sans-serif;
          font-size: 14px;
          background: #fff;
          color: var(--pdv2-ink);
          outline: none;
          resize: vertical;
        }
        .pdv2-textarea:focus {
          border-color: var(--pdv2-buy);
        }

        /* ---- FAQ ---- */
        .pdv2-faq details {
          border: 1px solid var(--pdv2-line);
          border-radius: 12px;
          padding: 2px 16px;
          margin-bottom: 10px;
          background: #fff;
        }
        .pdv2-faq summary {
          font-weight: 700;
          font-size: 15px;
          padding: 13px 0;
          cursor: pointer;
          list-style: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--pdv2-ink);
        }
        .pdv2-faq summary::-webkit-details-marker {
          display: none;
        }
        .pdv2-faq summary:after {
          content: "+";
          font-size: 22px;
          color: var(--pdv2-buy);
          font-family: "Bricolage Grotesque", sans-serif;
        }
        .pdv2-faq details[open] summary:after {
          content: "−";
        }
        .pdv2-faq p {
          padding: 0 0 14px;
          font-size: 14px;
          color: var(--pdv2-ink-soft);
          margin: 0;
        }

        /* ---- Sticky mobile buy bar ---- */
        .pdv2-mobilebuy {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 55;
          background: #fff;
          border-top: 1px solid var(--pdv2-line);
          padding: 10px 14px;
          display: flex;
          gap: 10px;
          align-items: center;
          box-shadow: 0 -6px 20px -10px rgba(0, 0, 0, 0.2);
        }
        .pdv2-mobilebuy .mp {
          font-family: "Bricolage Grotesque", sans-serif;
          font-weight: 800;
          font-size: 20px;
          color: var(--pdv2-buy);
          white-space: nowrap;
        }
        .pdv2-mobilebuy .mbtn {
          flex: 1;
          background: var(--pdv2-buy);
          color: #fff;
          border: none;
          border-radius: 12px;
          padding: 14px;
          font-family: "Hind Siliguri", sans-serif;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
        }
        .pdv2-mobilebuy .mbtn:disabled {
          opacity: 0.6;
        }
        @media (min-width: 880px) {
          .pdv2-mobilebuy {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductDetailsTwo;
