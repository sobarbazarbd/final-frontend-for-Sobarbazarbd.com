"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductCard } from "./ProductTabSection";
import dynamic from "next/dynamic";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext"; // add this import
import toast from "react-hot-toast"; // <-- add this import
import ProductCompare from "./ProductCompare";
import { trackViewContent, trackAddToCart } from "@/lib/metaPixel";
import { pushViewItem, pushAddToCart } from "@/lib/dataLayer";
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com/api/v1.0";

const ProductDetailsTwo = ({ product, discountText }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const loadCountdown = async () => {
      const { getCountdown } = await import("../helper/Countdown");
      setTimeLeft(getCountdown());
    };
    loadCountdown();
    const interval = setInterval(() => {
      loadCountdown();
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  // Images
  const productImages = product?.images?.length
    ? product.images.map((img) => img.image)
    : ["/assets/images/thumbs/product-details-two-thumb1.png"];

  // Variant selection state
  const [selectedVariantId, setSelectedVariantId] = useState(
    product?.variants?.find((v) => v.is_default)?.id ||
      product?.variants?.[0]?.id
  );
  const selectedVariant = product?.variants?.find(
    (v) => v.id === selectedVariantId
  );

  // Main image state - update when variant changes
  const [mainImage, setMainImage] = useState(
    selectedVariant?.image || productImages[0]
  );

  // Update main image when variant changes
  useEffect(() => {
    if (selectedVariant?.image) {
      setMainImage(selectedVariant.image);
    }
  }, [selectedVariantId, selectedVariant]);

  // Track ViewContent for Facebook catalogue matching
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

  const settingsThumbs = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    focusOnSelect: true,
  };

  const router = useRouter();
  const { addToCart, loading: cartLoading } = useCart();
  const { user } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewStats, setReviewStats] = useState({
    average: 0,
    total: 0,
    distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  });
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: "",
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  // Fetch reviews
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

          // Calculate stats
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

  // Submit review handler
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to submit a review");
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
            orderitem_id: 0, // This needs a valid order item ID - see note below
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
      console.error("Error submitting review:", err);
      toast.error("Failed to submit review");
    } finally {
      setSubmittingReview(false);
    }
  };

  // Helper to render stars
  const renderStars = (rating, size = "text-15") => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <span
          key={i}
          className={`${size} fw-medium ${
            i < rating ? "text-warning-600" : "text-gray-400"
          } d-flex`}
        >
          <i className="ph-fill ph-star" />
        </span>
      ));
  };

  // Helper to format date
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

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

    // Capture position before async call
    let flyStartX = window.innerWidth - 40;
    let flyStartY = window.innerHeight / 2;
    if (e?.currentTarget) {
      const btnRect = e.currentTarget.getBoundingClientRect();
      flyStartX = btnRect.left + btnRect.width / 2;
      flyStartY = btnRect.top;
    }
    const flyImage = product?.images?.[0]?.image || "/assets/images/thumbs/product-two-img1.png";

    setAddingToCart(true);
    const result = await addToCart(selectedVariant.id, quantity);
    setAddingToCart(false);

    if (result.success) {
      const unitPrice = selectedVariant?.final_price || selectedVariant?.price || 0;
      // Track AddToCart for Facebook catalogue matching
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
      // Trigger fly-to-cart animation
      window.dispatchEvent(new CustomEvent("flyToCart", {
        detail: { imageUrl: flyImage, startX: flyStartX, startY: flyStartY }
      }));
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
      const unitPrice = selectedVariant?.final_price || selectedVariant?.price || 0;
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

  // Add to wishlist handler
  const handleAddToWishlist = async () => {
    if (!user) {
      toast.error("Please login to add to wishlist");
      return;
    }
    if (!product?.id) {
      toast.error("Invalid product");
      return;
    }
    try {
      const token = localStorage.getItem("access_token");
      const res = await fetch(`${API_BASE_URL}/api/v1.0/customers/favorite-products/`, {
        method: "POST",
        headers: {
          Authorization: `JWT ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product: product.id,
          is_favorite: true,
        }),
      });
      if (res.ok) {
        toast.success("Added to wishlist!");
      } else {
        const data = await res.json();
        toast.error(
          data?.product?.[0] || data?.detail || "Already in wishlist or failed"
        );
      }
    } catch (err) {
      toast.error("Failed to add to wishlist");
    }
  };

  const incrementQuantity = () => {
    if (selectedVariant && quantity < selectedVariant.available_stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <section className="product-details py-80">
      <div className="container container-lg">
        <div className="row gy-4">
          <div className="col-lg-9">
            <div className="row gy-4">
              <div className="col-md-6">
                <div className="product-details__left">
                  <div className="product-details__thumb-slider border border-gray-100 rounded-16">
                    <div className="">
                      <div className="product-details__thumb flex-center h-100">
                        <img src={mainImage} alt="Main Product" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-24">
                    <div className="product-details__images-slider">
                      <Slider {...settingsThumbs}>
                        {productImages.map((image, index) => (
                          <div
                            className="center max-w-120 max-h-120 h-100 flex-center border border-gray-100 rounded-16 p-8"
                            key={index}
                            onClick={() => setMainImage(image)}
                          >
                            <img
                              className="thum"
                              src={image}
                              alt={`Thumbnail ${index}`}
                            />
                          </div>
                        ))}
                      </Slider>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="product-details__content">
                  <div className="flex-center mb-24 flex-wrap gap-16 bg-color-one rounded-8 py-16 px-24 position-relative z-1">
                    <img
                      src="/assets/images/bg/details-offer-bg.png"
                      alt=""
                      className="position-absolute inset-block-start-0 inset-inline-start-0 w-100 h-100 z-n1"
                    />
                    <div className="flex-align gap-16">
                      <span className="text-white text-sm">Special Offer:</span>
                    </div>
                    <div className="countdown" id="countdown11">
                      <ul className="countdown-list flex-align flex-wrap">
                        <li className="countdown-list__item text-heading flex-align gap-4 text-xs fw-medium w-28 h-28 rounded-4 border border-main-600 p-0 flex-center">
                          {timeLeft.days}
                          <span className="days" />
                        </li>
                        <li className="countdown-list__item text-heading flex-align gap-4 text-xs fw-medium w-28 h-28 rounded-4 border border-main-600 p-0 flex-center">
                          {timeLeft.hours}
                          <span className="hours" />
                        </li>
                        <li className="countdown-list__item text-heading flex-align gap-4 text-xs fw-medium w-28 h-28 rounded-4 border border-main-600 p-0 flex-center">
                          {timeLeft.minutes}
                          <span className="minutes" />
                        </li>
                        <li className="countdown-list__item text-heading flex-align gap-4 text-xs fw-medium w-28 h-28 rounded-4 border border-main-600 p-0 flex-center">
                          {timeLeft.seconds}
                          <span className="seconds" />
                        </li>
                      </ul>
                    </div>
                    <span className="text-white text-xs">
                      Remains untill the end of the offer
                    </span>
                  </div>
                  <h5 className="mb-12">{product?.name}</h5>
                  {/* Variant Selector - Enhanced */}
                  {product?.variants?.length > 0 && (
                    <div className="mb-24">
                      <label className="fw-semibold mb-12 d-block text-lg">
                        Select Variant:
                      </label>
                      <div className="d-flex flex-wrap jus gap-12">
                        {product.variants.map((variant) => {
                          const isSelected = selectedVariantId === variant.id;
                          let variantAttrs = {};
                          try {
                            variantAttrs = JSON.parse(variant.attributes.replace(/'/g, '"'));
                          } catch {}

                          return (
                            <div
                              key={variant.id}
                              onClick={() => setSelectedVariantId(variant.id)}
                              className={`border rounded-12 p-12 cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-main-600 bg-main-50 shadow-sm'
                                  : 'border-gray-200 hover:border-main-400'
                              }`}
                              style={{ minWidth: 'clamp(110px, 30vw, 140px)', cursor: 'pointer' }}
                            >
                              {/* Variant Image */}
                              {variant.image && (
                                <div className="mb-8 text-center">
                                  <img
                                    src={variant.image}
                                    alt={variant.name}
                                    className="rounded-8"
                                    style={{
                                      width: '60px',
                                      height: '60px',
                                      objectFit: 'cover',
                                      border: isSelected ? '2px solid #299E60' : '1px solid #e5e7eb'
                                    }}
                                  />
                                </div>
                              )}

                              {/* Variant Name */}
                              <div className={`fw-semibold mb-4 text-sm ${isSelected ? 'text-main-600' : 'text-gray-900'}`}>
                                {variant.name}
                              </div>

                              {/* Attributes */}
                              {Object.keys(variantAttrs).length > 0 && (
                                <div className="text-xs text-gray-600 mb-6">
                                  {Object.entries(variantAttrs).map(([k, v], idx) => (
                                    <div key={idx}>
                                      <span className="fw-medium">{k}:</span> {v}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Price */}
                              <div className={`fw-bold text-sm ${isSelected ? 'text-main-600' : 'text-gray-700'}`}>
                                ৳{variant.final_price || variant.price}
                              </div>

                              {/* Stock indicator */}
                              <div className={`text-xs mt-4 ${variant.available_stock > 0 ? 'text-success-600' : 'text-danger-600'}`}>
                                {variant.available_stock > 0 ? `${variant.available_stock} in stock` : 'Out of stock'}
                              </div>

                              {/* Selected indicator */}
                              {isSelected && (
                                <div className="mt-8 text-center">
                                  <i className="ph-fill ph-check-circle text-main-600" style={{fontSize: '18px'}}></i>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <div className="flex-align flex-wrap gap-12">
                    <div className="flex-align gap-12 flex-wrap">
                      <div className="flex-align gap-8">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`text-15 fw-medium d-flex ${
                              star <= Math.floor(product.rating || 0)
                                ? 'text-warning-600'
                                : 'text-gray-300'
                            }`}
                          >
                            <i className="ph-fill ph-star" />
                          </span>
                        ))}
                      </div>
                      <span className="text-sm fw-medium text-neutral-600">
                        {product.rating ? product.rating.toFixed(1) : '0.0'} Star Rating
                      </span>
                      <span className="text-sm fw-medium text-gray-500">
                        ({product.review_count >= 1000
                          ? `${(product.review_count / 1000).toFixed(1)}k`
                          : product.review_count || 0})
                      </span>
                    </div>
                    <span className="text-sm fw-medium text-gray-500">|</span>
                    <span className="text-gray-900">
                      <span className="text-gray-400">SKU:</span>{" "}
                      {selectedVariant?.sku || ""}
                    </span>
                  </div>
                  <span className="mt-32 pt-32 text-gray-700 border-top border-gray-100 d-block" />
                  <p className="text-gray-700">{product?.short_description}</p>
                  {/* Show attributes if present */}
                  {Object.keys(attributes).length > 0 && (
                    <div className="mb-12">
                      <span className="fw-semibold">Attributes:</span>{" "}
                      {Object.entries(attributes).map(([k, v]) => (
                        <span key={k} className="badge bg-light text-dark me-2">
                          {k}: {v}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="my-32 flex-align gap-16 flex-wrap">
                    <div className="flex-align gap-8">
                      {/* Fix: Render discountText instead of object */}
                      {discountText && (
                        <div className="flex-align gap-8 text-main-two-600">
                          <i className="ph-fill ph-seal-percent text-xl" />
                          {discountText}
                        </div>
                      )}
                      <h6 className="mb-0">৳{selectedVariant?.final_price}</h6>
                    </div>
                    <div className="flex-align gap-8">
                      <span className="text-gray-700">Regular Price</span>
                      <h6 className="text-xl text-gray-400 mb-0 fw-medium">
                        {selectedVariant?.price
                          ? `৳${selectedVariant.price}`
                          : ""}
                      </h6>
                    </div>
                  </div>
                  {/* Stock info */}
                  <div className="mb-8 text-sm text-gray-700">
                    <span className="fw-medium">
                      Stock: {selectedVariant?.stock} /{" "}
                      {selectedVariant?.available_stock}
                    </span>
                  </div>
                  <div className="my-32 flex-align gap-16 flex-wrap">
                    <Link
                      href="#"
                      className="px-12 py-8 text-sm rounded-8 flex-align gap-8 text-gray-900 border border-gray-200 hover-border-main-600 hover-text-main-600"
                    >
                      Security &amp; Privacy
                      <i className="ph ph-caret-right" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="product-details__sidebar rounded-16" style={{ border: '1px solid #e8ecf1', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
              {/* Price Header */}
              <div style={{ background: 'linear-gradient(135deg, var(--main-600) 0%, var(--main-700) 100%)', padding: '22px 24px' }}>
                <div className="d-flex align-items-end gap-10 flex-wrap">
                  <h4 className="mb-0 text-white fw-bold" style={{ fontSize: '28px' }}>৳{selectedVariant?.final_price ?? ""}</h4>
                  {selectedVariant?.price && selectedVariant.price !== selectedVariant.final_price && (
                    <span className="text-white text-sm mb-4" style={{ opacity: 0.65, textDecoration: 'line-through' }}>
                      ৳{selectedVariant.price}
                    </span>
                  )}
                  {selectedVariant?.price && selectedVariant.price !== selectedVariant.final_price && (
                    <span className="mb-4 rounded-pill fw-semibold" style={{ fontSize: '11px', background: '#fff3', color: '#fff', padding: '2px 10px' }}>
                      {Math.round(((selectedVariant.price - selectedVariant.final_price) / selectedVariant.price) * 100)}% OFF
                    </span>
                  )}
                </div>
                {selectedVariant?.available_stock > 0 ? (
                  <div className="d-flex align-items-center gap-6 mt-10">
                    <span className="d-inline-block rounded-circle" style={{ width: '7px', height: '7px', background: '#6fff9e', boxShadow: '0 0 6px #6fff9e' }} />
                    <span className="text-white" style={{ opacity: 0.9, fontSize: '12px' }}>In Stock — {selectedVariant.available_stock} available</span>
                  </div>
                ) : (
                  <div className="d-flex align-items-center gap-6 mt-10">
                    <span className="d-inline-block rounded-circle" style={{ width: '7px', height: '7px', background: '#ff6b6b', boxShadow: '0 0 6px #ff6b6b' }} />
                    <span className="text-white" style={{ opacity: 0.9, fontSize: '12px' }}>Out of Stock</span>
                  </div>
                )}
              </div>

              <div style={{ padding: '22px 24px 24px' }}>
                {/* Quantity + Subtotal Row */}
                <div className="mb-20">
                  <div className="d-flex align-items-center justify-content-between mb-10">
                    <span className="text-sm fw-semibold text-gray-900">Quantity</span>
                    <span className="text-xs text-gray-500">{selectedVariant?.available_stock || 0} available</span>
                  </div>
                  <div className="d-flex align-items-center gap-12">
                    <div className="d-flex rounded-pill overflow-hidden" style={{ border: '1.5px solid #e2e6ea' }}>
                      <button
                        onClick={decrementQuantity}
                        type="button"
                        disabled={quantity <= 1}
                        className="flex-shrink-0 flex-center border-0 bg-transparent text-gray-700"
                        style={{ width: '40px', height: '40px', cursor: quantity <= 1 ? 'not-allowed' : 'pointer', opacity: quantity <= 1 ? 0.4 : 1 }}
                      >
                        <i className="ph ph-minus fw-bold" />
                      </button>
                      <input
                        type="number"
                        className="border-0 text-center fw-semibold"
                        style={{ width: '48px', height: '40px', outline: 'none', background: 'transparent' }}
                        id="stock"
                        value={quantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 1;
                          if (val >= 1 && val <= (selectedVariant?.available_stock || 0)) {
                            setQuantity(val);
                          }
                        }}
                        min={1}
                        max={selectedVariant?.available_stock || 0}
                      />
                      <button
                        onClick={incrementQuantity}
                        type="button"
                        disabled={quantity >= (selectedVariant?.available_stock || 0)}
                        className="flex-shrink-0 flex-center border-0 bg-transparent text-gray-700"
                        style={{ width: '40px', height: '40px', cursor: quantity >= (selectedVariant?.available_stock || 0) ? 'not-allowed' : 'pointer', opacity: quantity >= (selectedVariant?.available_stock || 0) ? 0.4 : 1 }}
                      >
                        <i className="ph ph-plus fw-bold" />
                      </button>
                    </div>
                  </div>
                  {/* Subtotal */}
                  {quantity > 1 && selectedVariant?.final_price && (
                    <div className="d-flex align-items-center justify-content-between mt-12 rounded-8 px-14 py-8" style={{ background: '#f8faf9' }}>
                      <span className="text-xs text-gray-500">Subtotal</span>
                      <span className="text-sm fw-bold text-main-600">৳{(quantity * selectedVariant.final_price).toLocaleString()}</span>
                    </div>
                  )}
                </div>

                {/* Delivery */}
                <div className="mb-22">
                  <span className="text-sm fw-semibold text-gray-900 d-block mb-10">Delivery To</span>
                  <div className="d-flex align-items-center gap-10 rounded-pill px-16" style={{ border: '1.5px solid #e2e6ea', height: '42px' }}>
                    <i className="ph ph-map-pin text-main-600 text-lg" />
                    <span className="text-sm text-gray-700">All Bangladesh</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex flex-column gap-10">
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart || cartLoading || !selectedVariant || selectedVariant.available_stock === 0}
                    className="btn btn-main flex-center gap-8 rounded-pill py-14 fw-semibold w-100"
                    style={{ fontSize: '14px', letterSpacing: '0.3px' }}
                  >
                    {addingToCart ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <i className="ph ph-shopping-cart-simple text-lg" />
                        Add To Cart
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    disabled={buyingNow || cartLoading || !selectedVariant || selectedVariant.available_stock === 0}
                    className="btn flex-center gap-8 rounded-pill py-14 fw-semibold w-100"
                    style={{ fontSize: '14px', letterSpacing: '0.3px', background: 'var(--main-700)', border: 'none', color: '#fff' }}
                  >
                    {buyingNow ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <i className="ph ph-lightning text-lg" />
                        Buy Now
                      </>
                    )}
                  </button>
                </div>

                {/* Divider */}
                <hr style={{ border: 'none', borderTop: '1px solid #eef0f3', margin: '20px 0' }} />

                {/* Sold By Card */}
                <div className="d-flex align-items-center gap-12 rounded-12 px-16 py-14" style={{ background: '#f7faf8', border: '1px solid #e8f5ec' }}>
                  <span className="flex-center rounded-circle flex-shrink-0" style={{ width: '40px', height: '40px', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <i className="ph-fill ph-storefront text-main-600" style={{ fontSize: '18px' }} />
                  </span>
                  <div className="flex-grow-1">
                    <span className="text-xs text-gray-500 d-block" style={{ lineHeight: 1.2 }}>Sold by</span>
                    <span className="text-sm fw-semibold text-gray-900">{product?.store?.name ?? "SobarBazarBD"}</span>
                  </div>
                  <i className="ph ph-caret-right text-gray-400" />
                </div>

                {/* Service Guarantees */}
                <div className="mt-20 rounded-12 overflow-hidden" style={{ border: '1px solid #eef0f3' }}>
                  {[
                    { icon: "ph-fill ph-truck", title: "Fast Delivery", desc: "2-5 business days" },
                    { icon: "ph-fill ph-shield-check", title: "100% Genuine", desc: "Authentic products only" },
                    { icon: "ph-fill ph-arrows-counter-clockwise", title: "Easy Returns", desc: "7-day return policy" },
                    { icon: "ph-fill ph-credit-card", title: "Secure Payment", desc: "bKash, Nagad, COD" },
                  ].map((item, idx, arr) => (
                    <div
                      key={idx}
                      className="d-flex align-items-center gap-12 px-16 py-12"
                      style={{ borderBottom: idx < arr.length - 1 ? '1px solid #eef0f3' : 'none' }}
                    >
                      <span className="flex-center flex-shrink-0 rounded-8" style={{ width: '34px', height: '34px', background: '#f0f7f2' }}>
                        <i className={`${item.icon} text-main-600`} style={{ fontSize: '16px' }} />
                      </span>
                      <div>
                        <span className="text-xs fw-semibold text-gray-900 d-block" style={{ lineHeight: 1.3 }}>{item.title}</span>
                        <span className="text-xs text-gray-500" style={{ lineHeight: 1.2 }}>{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Share Row */}
                <div className="d-flex align-items-center justify-content-between mt-20">
                  <span className="text-xs text-gray-500 fw-medium">Share this product:</span>
                  <div className="d-flex gap-6">
                    {[
                      { icon: "ph-fill ph-facebook-logo", href: "#" },
                      { icon: "ph-fill ph-twitter-logo", href: "#" },
                      { icon: "ph-fill ph-instagram-logo", href: "#" },
                      { icon: "ph-fill ph-linkedin-logo", href: "#" },
                    ].map((social, idx) => (
                      <Link
                        key={idx}
                        href={social.href}
                        className="flex-center rounded-circle text-main-600 hover-bg-main-600 hover-text-white"
                        style={{ width: '30px', height: '30px', background: '#f0f7f2', fontSize: '13px', transition: 'all 0.2s ease' }}
                      >
                        <i className={social.icon} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-12">
          <div className="product-dContent border rounded-24">
            <div className="product-dContent__header border-bottom border-gray-100 flex-between flex-wrap gap-16">
              <ul
                className="nav common-tab nav-pills mb-3"
                id="pills-tab"
                role="tablist"
              >
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active"
                    id="pills-description-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-description"
                    type="button"
                    role="tab"
                    aria-controls="pills-description"
                    aria-selected="true"
                  >
                    Description
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="pills-reviews-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-reviews"
                    type="button"
                    role="tab"
                    aria-controls="pills-reviews"
                    aria-selected="false"
                  >
                    Reviews
                  </button>
                </li>
              </ul>
              <Link
                href="#"
                className="btn bg-color-one rounded-16 flex-align gap-8 text-main-600 hover-bg-main-600 hover-text-white"
              >
                <img src="/assets/images/icon/satisfaction-icon.png" alt="" />
                100% Satisfaction Guaranteed
              </Link>
            </div>
            <div className="product-dContent__box">
              <div className="tab-content" id="pills-tabContent">
                <div
                  className="tab-pane fade show active"
                  id="pills-description"
                  role="tabpanel"
                  aria-labelledby="pills-description-tab"
                  tabIndex={0}
                >
                  <div className="mb-40">
                    <h6 className="mb-24">Product Description</h6>
                    <p
                      className="text-gray-700"
                      dangerouslySetInnerHTML={{ __html: product.description }}
                    />
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-reviews"
                  role="tabpanel"
                  aria-labelledby="pills-reviews-tab"
                  tabIndex={0}
                >
                  <div className="row g-4">
                    <div className="col-lg-6">
                      <h6 className="mb-24">Customer Reviews ({reviewStats.total})</h6>

                      {reviewsLoading ? (
                        <div className="text-center py-4">
                          <div className="spinner-border text-main-600" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </div>
                      ) : reviews.length === 0 ? (
                        <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
                      ) : (
                        reviews.map((review, index) => (
                          <div
                            key={review.id}
                            className={`d-flex align-items-start gap-24 ${
                              index < reviews.length - 1 ? "pb-44 border-bottom border-gray-100 mb-44" : ""
                            }`}
                          >
                            <img
                              src={review.customer?.profile_image || "/assets/images/thumbs/comment-img1.png"}
                              alt={review.customer?.name || "User"}
                              className="w-52 h-52 object-fit-cover rounded-circle flex-shrink-0"
                            />
                            <div className="flex-grow-1">
                              <div className="flex-between align-items-start gap-8">
                                <div>
                                  <h6 className="mb-12 text-md">
                                    {review.customer?.name || "Anonymous"}
                                  </h6>
                                  <div className="flex-align gap-8">
                                    {renderStars(review.rating)}
                                  </div>
                                </div>
                                <span className="text-gray-800 text-xs">
                                  {formatDate(review.created_at)}
                                </span>
                              </div>
                              <p className="text-gray-700 mt-16">{review.comment}</p>
                              {review.image && (
                                <img
                                  src={review.image}
                                  alt="Review"
                                  className="mt-12 rounded-8"
                                  style={{ maxWidth: "200px", maxHeight: "150px", objectFit: "cover" }}
                                />
                              )}
                            </div>
                          </div>
                        ))
                      )}

                      <div className="mt-56">
                        <div>
                          <h6 className="mb-24">Write a Review</h6>
                          {!user ? (
                            <p className="text-gray-500">
                              Please <Link href="/login" className="text-main-600">login</Link> to write a review
                            </p>
                          ) : (
                            <>
                              <span className="text-heading mb-8 d-block">
                                How would you rate this product?
                              </span>
                              <div className="flex-align gap-8 mb-24">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    type="button"
                                    onClick={() => setReviewForm((prev) => ({ ...prev, rating: star }))}
                                    className={`text-xl fw-medium ${
                                      star <= reviewForm.rating ? "text-warning-600" : "text-gray-400"
                                    } d-flex border-0 bg-transparent cursor-pointer`}
                                  >
                                    <i className="ph-fill ph-star" />
                                  </button>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                        {user && (
                          <div className="mt-32">
                            <form onSubmit={handleSubmitReview}>
                              <div className="mb-32">
                                <label htmlFor="review-content" className="text-neutral-600 mb-8">
                                  Your Review
                                </label>
                                <textarea
                                  className="common-input rounded-8"
                                  id="review-content"
                                  rows={4}
                                  placeholder="Share your experience with this product..."
                                  value={reviewForm.comment}
                                  onChange={(e) =>
                                    setReviewForm((prev) => ({ ...prev, comment: e.target.value }))
                                  }
                                  required
                                />
                              </div>
                              <p className="text-gray-500 text-sm mb-16">
                                Note: You can only review products you have purchased and received.
                              </p>
                              <button
                                type="submit"
                                disabled={submittingReview}
                                className="btn btn-main rounded-pill"
                              >
                                {submittingReview ? (
                                  <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                    Submitting...
                                  </>
                                ) : (
                                  "Submit Review"
                                )}
                              </button>
                            </form>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="ms-xxl-5">
                        <h6 className="mb-24">Customers Feedback</h6>
                        <div className="d-flex flex-wrap gap-44">
                          <div className="border border-gray-100 rounded-8 px-40 py-52 flex-center flex-column flex-shrink-0 text-center">
                            <h2 className="mb-6 text-main-600">
                              {reviewStats.total > 0 ? reviewStats.average : "N/A"}
                            </h2>
                            <div className="flex-center gap-8">
                              {renderStars(Math.round(reviewStats.average))}
                            </div>
                            <span className="mt-16 text-gray-500">
                              {reviewStats.total > 0
                                ? `Based on ${reviewStats.total} review${reviewStats.total > 1 ? "s" : ""}`
                                : "No reviews yet"}
                            </span>
                          </div>
                          <div className="border border-gray-100 rounded-8 px-24 py-40 flex-grow-1">
                            {[5, 4, 3, 2, 1].map((star) => {
                              const count = reviewStats.distribution[star] || 0;
                              const percentage = reviewStats.total > 0
                                ? Math.round((count / reviewStats.total) * 100)
                                : 0;
                              return (
                                <div
                                  key={star}
                                  className={`flex-align gap-8 ${star > 1 ? "mb-20" : "mb-0"}`}
                                >
                                  <span className="text-gray-900 flex-shrink-0">{star}</span>
                                  <div
                                    className="progress w-100 bg-gray-100 rounded-pill h-8"
                                    role="progressbar"
                                    aria-valuenow={percentage}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                  >
                                    <div
                                      className="progress-bar bg-main-600 rounded-pill"
                                      style={{ width: `${percentage}%` }}
                                    />
                                  </div>
                                  <div className="flex-align gap-4">
                                    {renderStars(star, "text-xs")}
                                  </div>
                                  <span className="text-gray-900 flex-shrink-0" style={{ minWidth: "30px" }}>
                                    {count}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ProductCompare
          currentProduct={product}
          relatedProducts={product?.related_products}
        />
        <div className="pt-12">
          <h6 className="mb-32">Related Products</h6>
          <div className="row g-4">
            {product.related_products && product.related_products.length > 0 ? (
              product.related_products.map((relatedProduct) => (
                <div className="col-sm-6 col-lg-4 col-xl-3" key={relatedProduct.id}>
                  <ProductCard product={relatedProduct} />
                </div>
              ))
            ) : (
              <p>No related products found.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsTwo;
