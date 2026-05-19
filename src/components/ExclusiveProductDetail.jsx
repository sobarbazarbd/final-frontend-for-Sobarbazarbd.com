"use client";

import React, { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import { trackAddToCart, trackViewContent } from "@/lib/metaPixel";
import { pushAddToCart, pushViewItem } from "@/lib/dataLayer";

/* ── helpers ─────────────────────────────────────────── */

function StarRating({ value }) {
  if (!value) return null;
  const full = Math.round(Number(value));
  return (
    <span className="d-flex align-items-center gap-4">
      {Array.from({ length: 5 }, (_, i) => (
        <i
          key={i}
          className={`ph-fill ph-star ${i < full ? "text-warning-600" : "text-gray-300"}`}
          style={{ fontSize: 16 }}
        />
      ))}
      <span className="text-gray-500 text-sm ms-4">({value})</span>
    </span>
  );
}

function VideoEmbed({ link }) {
  if (!link) return null;

  // Convert YouTube watch URL → embed URL
  let embedUrl = link;
  const ytMatch = link.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  if (ytMatch) embedUrl = `https://www.youtube.com/embed/${ytMatch[1]}`;

  if (!embedUrl.includes("/embed/")) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-outline-main rounded-8 px-20 py-10">
        <i className="ph ph-play-circle me-8" /> Watch Product Video
      </a>
    );
  }

  return (
    <div className="ratio ratio-16x9 rounded-12 overflow-hidden mt-8">
      <iframe
        src={embedUrl}
        title="Product video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

/* ── main component ───────────────────────────────────── */

const ExclusiveProductDetail = ({ product }) => {
  const { addDropshippingToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const productImages = product.product_images || [];
  const hasVariants = product.is_variable && productImages.length > 0;

  const currentPrice = selectedVariant
    ? selectedVariant.price
    : product.display_price || product.selling_price || product.regular_price;

  const currentImage =
    selectedVariant?.imageUrl ||
    product.image_url ||
    "/assets/images/thumbs/product-two-img1.png";

  useEffect(() => {
    if (!product?.id) return;
    const viewPrice = Number(
      product.display_price || product.selling_price || product.regular_price || 0
    );
    trackViewContent({
      contentId: product.id,
      contentName: product.name,
      value: viewPrice,
      product,
    });
    pushViewItem({
      id: product.id,
      name: product.name,
      price: viewPrice,
      category: product?.short_description || "",
    });
  }, [product?.id]);

  const handleAddToCart = async () => {
    if (hasVariants && !selectedVariant) {
      toast.error("Please select a variant before adding to cart.");
      return;
    }

    setAdding(true);
    const result = await addDropshippingToCart({
      productId: product.id,
      droplooImageId: selectedVariant?.id || null,
      size: selectedVariant?.size || "",
      color: selectedVariant?.color || "",
      unitPrice: currentPrice,
      quantity,
    });
    setAdding(false);

    if (result.success) {
      trackAddToCart({
        contentId: product.id,
        contentName: product.name,
        value: Number(currentPrice) * Number(quantity || 1),
        quantity,
        product,
        variant: selectedVariant
          ? {
              sku: selectedVariant.sku || String(selectedVariant.id),
              ...selectedVariant,
            }
          : undefined,
      });
      pushAddToCart({
        id: product.id,
        name: product.name,
        price: Number(currentPrice),
        quantity,
        category: product?.short_description || "",
      });
      toast.success("Added to cart!");
    } else {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  return (
    <section className="product-details py-80">
      <div className="container container-lg">
        <div className="row gy-4">
          <div className="col-lg-9">
            <div className="row gy-4">
              {/* ── Left: Images ── */}
              <div className="col-xl-6">
                <div className="product-details__left">
                  <div className="product-details__thumb-slider border border-gray-100 rounded-16">
                    <div className="product-details__thumb flex-center h-100 bg-color-one" style={{ minHeight: 450 }}>
                      <img
                        src={currentImage}
                        alt={product.name}
                        style={{ maxWidth: "100%", maxHeight: 450, objectFit: "contain" }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/assets/images/thumbs/product-two-img1.png";
                        }}
                      />
                    </div>
                  </div>

                  {/* Variant thumbnails */}
                  {hasVariants && (
                    <div className="mt-24">
                      <div className="d-flex flex-wrap gap-8">
                        {productImages.map((variant) => (
                          <div
                            key={variant.id}
                            className={`center max-w-120 max-h-120 h-100 flex-center border rounded-16 p-8 cursor-pointer ${
                              selectedVariant?.id === variant.id ? "border-main-600 border-2" : "border-gray-100"
                            }`}
                            onClick={() => setSelectedVariant(variant)}
                            style={{ cursor: "pointer", transition: "all 0.2s" }}
                          >
                            <img
                              src={variant.imageUrl}
                              alt={variant.color || variant.size || "Variant"}
                              style={{ width: "100%", height: "100%", objectFit: "contain" }}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/assets/images/thumbs/product-two-img1.png";
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ── Right: Details ── */}
              <div className="col-xl-6">
                <div className="product-details__content">
                  {/* Badges */}
                  <div className="flex-align flex-wrap gap-8 mb-12">
                    <span className="badge bg-danger-600 text-white px-12 py-6 rounded-pill text-xs">
                      <i className="ph ph-lightning-fill me-4" />
                      Exclusive Product
                    </span>
                    {product.category_name && (
                      <span className="badge bg-main-50 text-main-600 px-12 py-6 rounded-pill text-xs">
                        {product.category_name}
                      </span>
                    )}
                  </div>

                  <h5 className="mb-12">{product.name}</h5>

                  {/* Product code + Rating */}
                  <div className="flex-align flex-wrap gap-12 mb-16">
                    {product.product_code && (
                      <>
                        <span className="text-gray-900">
                          <span className="text-gray-400">SKU:</span>{" "}
                          <span className="fw-medium">{product.product_code}</span>
                        </span>
                        <span className="text-sm fw-medium text-gray-500">|</span>
                      </>
                    )}
                    <StarRating value={product.rating} />
                  </div>

                  <span className="mt-32 pt-32 text-gray-700 border-top border-gray-100 d-block" />

                  {/* Short description */}
                  {product.short_description && (
                    <p className="text-gray-700 mb-20">{product.short_description}</p>
                  )}

                  {/* Price */}
                  <div className="mt-32 flex-align flex-wrap gap-16">
                    <div className="flex-align gap-8">
                      <h4 className="mb-0 text-main-600">৳{Number(currentPrice).toLocaleString()}</h4>
                      {product.selling_price && product.regular_price &&
                        Number(product.selling_price) < Number(product.regular_price) &&
                        !selectedVariant && (
                          <span className="text-md text-gray-500 text-decoration-line-through">
                            ৳{Number(product.regular_price).toLocaleString()}
                          </span>
                        )}
                    </div>
                  </div>

                  <span className="mt-32 pt-32 text-gray-700 border-top border-gray-100 d-block" />

                  {/* Stock + Delivery */}
                  <div className="mb-24">
                    {product.qty != null && (
                      <div className="flex-align gap-12 mb-16">
                        <span className="w-32 h-32 bg-color-one flex-center rounded-circle text-main-600">
                          <i className="ph-fill ph-package" />
                        </span>
                        <div>
                          <span className="text-sm fw-medium text-gray-900">Stock: </span>
                          <span className={`text-sm fw-semibold ${product.qty > 0 ? "text-success-600" : "text-danger-600"}`}>
                            {product.qty > 0 ? `${product.qty} available` : "Out of stock"}
                          </span>
                        </div>
                      </div>
                    )}

                    {(product.inside_dhaka != null || product.outside_dhaka != null || product.delivery_time) && (
                      <div className="flex-align gap-12">
                        <span className="w-32 h-32 bg-color-one flex-center rounded-circle text-main-600">
                          <i className="ph-fill ph-truck" />
                        </span>
                        <div>
                          <span className="text-sm fw-medium text-gray-900">Delivery: </span>
                          {product.delivery_time && (
                            <span className="text-sm text-gray-700">{product.delivery_time}</span>
                          )}
                          {(product.inside_dhaka != null || product.outside_dhaka != null) && (
                            <span className="text-sm text-gray-600 ms-8">
                              (Inside: ৳{Number(product.inside_dhaka || 0)}, Outside: ৳{Number(product.outside_dhaka || 0)})
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Variant selector */}
                  {hasVariants && (
                    <div className="mb-24">
                      <span className="text-gray-900 d-block mb-12 fw-medium">
                        Select Variant:
                        {selectedVariant && (
                          <span className="text-main-600 ms-8 fw-normal text-sm">
                            {[selectedVariant.color, selectedVariant.size].filter(Boolean).join(" / ")}
                          </span>
                        )}
                      </span>
                      <div className="flex-align flex-wrap gap-8">
                        {productImages.map((variant) => {
                          const isSelected = selectedVariant?.id === variant.id;
                          const label = [variant.color, variant.size]
                            .filter(Boolean)
                            .join(" / ") || `Variant #${variant.id}`;
                          return (
                            <button
                              key={variant.id}
                              onClick={() => setSelectedVariant(variant)}
                              className={`border rounded-8 px-16 py-8 text-sm fw-medium ${
                                isSelected
                                  ? "border-main-600 bg-main-600 text-white"
                                  : "border-gray-100 bg-white text-gray-700 hover-bg-gray-50"
                              }`}
                              style={{ transition: "all 0.2s" }}
                            >
                              {label}
                              {variant.price && (
                                <span className="ms-4 text-xs opacity-85">
                                  ৳{Number(variant.price).toLocaleString()}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {!selectedVariant && (
                        <span className="text-danger-600 text-xs d-block mt-8">
                          <i className="ph ph-warning-circle me-4" />
                          Please select a variant to continue
                        </span>
                      )}
                    </div>
                  )}

                  <span className="text-gray-900 d-block mb-8">Quantity:</span>

                  {/* Quantity + Add to Cart */}
                  <div className="flex-between gap-16 flex-wrap mb-32">
                    <div className="flex-align flex-wrap gap-16">
                      <div className="border border-gray-100 rounded-pill py-9 px-16 flex-align">
                        <button
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          type="button"
                          className="quantity__minus p-4 text-gray-700 hover-text-main-600 flex-center"
                        >
                          <i className="ph ph-minus" />
                        </button>
                        <input
                          type="number"
                          className="quantity__input border-0 text-center w-32"
                          value={quantity}
                          readOnly
                        />
                        <button
                          onClick={() => setQuantity((q) => q + 1)}
                          type="button"
                          className="quantity__plus p-4 text-gray-700 hover-text-main-600 flex-center"
                        >
                          <i className="ph ph-plus" />
                        </button>
                      </div>
                      <button
                        onClick={handleAddToCart}
                        disabled={adding || (hasVariants && !selectedVariant)}
                        className="btn btn-main rounded-pill flex-align d-inline-flex gap-8 px-48"
                      >
                        {adding ? (
                          <>
                            <span className="spinner-border spinner-border-sm" />
                            Adding...
                          </>
                        ) : (
                          <>
                            <i className="ph ph-shopping-cart" />
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Video */}
                  {product.video_link && (
                    <div className="mt-32 pt-32 border-top border-gray-100">
                      <h6 className="mb-12 fw-semibold">
                        <i className="ph ph-video-camera me-8" />
                        Product Video
                      </h6>
                      <VideoEmbed link={product.video_link} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="col-lg-3">
            <div className="product-details__sidebar border border-gray-100 rounded-16 overflow-hidden">
              <div className="p-24 bg-color-one d-flex align-items-start gap-24 border-bottom border-gray-100">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-truck" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">Fast Delivery</h6>
                  <p className="text-gray-700 mb-0">Lightning-fast shipping, guaranteed.</p>
                </div>
              </div>
              <div className="p-24 bg-color-one d-flex align-items-start gap-24 border-bottom border-gray-100">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-arrow-u-up-left" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">Easy Returns</h6>
                  <p className="text-gray-700 mb-0">Shop risk-free with easy returns.</p>
                </div>
              </div>
              <div className="p-24 bg-color-one d-flex align-items-start gap-24 border-bottom border-gray-100">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-shield-check" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">Secure Payment</h6>
                  <p className="text-gray-700 mb-0">100% secure payment methods.</p>
                </div>
              </div>
              <div className="p-24 bg-color-one d-flex align-items-start gap-24">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-headset" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">24/7 Support</h6>
                  <p className="text-gray-700 mb-0">Dedicated support available anytime.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Description Section ── */}
        {product.description && (
          <div className="row mt-40">
            <div className="col-12">
              <div className="bg-white border border-gray-100 rounded-16 p-32">
                <h5 className="mb-24">
                  <i className="ph ph-info me-8" />
                  Product Description
                </h5>
                <div
                  className="text-gray-700"
                  style={{ lineHeight: 1.8 }}
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExclusiveProductDetail;
