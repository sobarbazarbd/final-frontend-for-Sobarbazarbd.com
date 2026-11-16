"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import { trackAddToCart, trackViewContent } from "@/lib/metaPixel";
import { pushAddToCart, pushViewItem } from "@/lib/dataLayer";
import { formatMoney } from "@/lib/money";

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

function repairMojibake(value) {
  if (!value || typeof value !== "string" || !/[ÃÂàðâ]/.test(value)) {
    return value;
  }

  try {
    const bytes = Uint8Array.from(value, (character) => character.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return value;
  }
}

const ExclusiveProductDetail = ({ product }) => {
  const { addDropshippingToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const description = useMemo(
    () => repairMojibake(product.description),
    [product.description]
  );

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
    <section className="product-details exclusive-product-detail py-60">
      <div className="container container-lg">
        <div className="exclusive-product-detail__layout">
          <div className="exclusive-product-detail__main">
            <div className="exclusive-product-detail__product-grid">
              {/* ── Left: Images ── */}
              <div className="exclusive-product-detail__gallery">
                <div className="product-details__left">
                  <div className="product-details__thumb-slider border border-gray-100 rounded-16">
                    <div className="product-details__thumb exclusive-product-detail__hero-image flex-center bg-color-one">
                      <img
                        src={currentImage}
                        alt={product.name}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/assets/images/thumbs/product-two-img1.png";
                        }}
                      />
                    </div>
                  </div>

                  {/* Variant thumbnails */}
                  {hasVariants && (
                    <div className="exclusive-product-detail__thumbs mt-16">
                      <div className="exclusive-product-detail__thumb-list">
                        {productImages.map((variant) => (
                          <button
                            type="button"
                            key={variant.id}
                            className={`exclusive-product-detail__thumb-button flex-center border rounded-12 p-6 ${
                              selectedVariant?.id === variant.id ? "border-main-600 border-2" : "border-gray-100"
                            }`}
                            onClick={() => setSelectedVariant(variant)}
                            aria-label={`Select ${variant.color || variant.size || "variant"}`}
                          >
                            <img
                              src={variant.imageUrl}
                              alt={variant.color || variant.size || "Variant"}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/assets/images/thumbs/product-two-img1.png";
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ── Right: Details ── */}
              <div className="exclusive-product-detail__info">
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

                  <h1 className="exclusive-product-detail__title mb-12">{product.name}</h1>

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
                      <h4 className="mb-0 text-main-600">৳{formatMoney(currentPrice)}</h4>
                      {product.selling_price && product.regular_price &&
                        Number(product.selling_price) < Number(product.regular_price) &&
                        !selectedVariant && (
                          <span className="text-md text-gray-500 text-decoration-line-through">
                            ৳{formatMoney(product.regular_price)}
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
                              (Inside: ৳{formatMoney(product.inside_dhaka)}, Outside: ৳{formatMoney(product.outside_dhaka)})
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
                              type="button"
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
                                  ৳{formatMoney(variant.price)}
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
                  <div className="exclusive-product-detail__actions mb-32">
                    <div className="exclusive-product-detail__quantity border border-gray-100 rounded-pill py-9 px-16 flex-align">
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
                      type="button"
                      onClick={handleAddToCart}
                      disabled={adding || (hasVariants && !selectedVariant)}
                      className="btn btn-main rounded-pill exclusive-product-detail__cart-button flex-center gap-8"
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
          <aside className="exclusive-product-detail__aside">
            <div className="product-details__sidebar border border-gray-100 rounded-16 overflow-hidden">
              <div className="exclusive-product-detail__benefit p-20 bg-color-one d-flex align-items-start gap-16 border-bottom border-gray-100">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-truck" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">Fast Delivery</h6>
                  <p className="text-gray-700 mb-0">Lightning-fast shipping, guaranteed.</p>
                </div>
              </div>
              <div className="exclusive-product-detail__benefit p-20 bg-color-one d-flex align-items-start gap-16 border-bottom border-gray-100">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-arrow-u-up-left" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">Easy Returns</h6>
                  <p className="text-gray-700 mb-0">Shop risk-free with easy returns.</p>
                </div>
              </div>
              <div className="exclusive-product-detail__benefit p-20 bg-color-one d-flex align-items-start gap-16 border-bottom border-gray-100">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-shield-check" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">Secure Payment</h6>
                  <p className="text-gray-700 mb-0">100% secure payment methods.</p>
                </div>
              </div>
              <div className="exclusive-product-detail__benefit p-20 bg-color-one d-flex align-items-start gap-16">
                <span className="w-44 h-44 bg-white text-main-600 rounded-circle flex-center text-2xl flex-shrink-0">
                  <i className="ph-fill ph-headset" />
                </span>
                <div>
                  <h6 className="text-sm mb-8">24/7 Support</h6>
                  <p className="text-gray-700 mb-0">Dedicated support available anytime.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* ── Description Section ── */}
        {description && (
          <div className="row mt-40">
            <div className="col-12">
              <div className="exclusive-product-detail__description bg-white border border-gray-100 rounded-16 p-32">
                <h5 className="mb-24">
                  <i className="ph ph-info me-8" />
                  Product Description
                </h5>
                <div
                  className="exclusive-product-detail__rich-text text-gray-700"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        .exclusive-product-detail,
        .exclusive-product-detail * {
          min-width: 0;
        }

        .exclusive-product-detail__layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 280px;
          gap: 24px;
          align-items: start;
        }

        .exclusive-product-detail__main {
          padding: 24px;
          border: 1px solid #e8eceb;
          border-radius: 16px;
          background: #fff;
        }

        .exclusive-product-detail__product-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 32px;
          align-items: start;
        }

        .exclusive-product-detail :global(.product-details__thumb-slider) {
          padding: 20px !important;
          overflow: hidden;
        }

        .exclusive-product-detail__hero-image {
          width: 100%;
          min-height: 0;
          aspect-ratio: 1 / 1;
          padding: 12px;
        }

        .exclusive-product-detail__hero-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .exclusive-product-detail__thumb-list {
          display: grid;
          grid-template-columns: repeat(6, minmax(56px, 1fr));
          gap: 8px;
        }

        .exclusive-product-detail__thumb-button {
          width: 100%;
          aspect-ratio: 1 / 1;
          background: #fff;
          cursor: pointer;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }

        .exclusive-product-detail__thumb-button:hover {
          border-color: #299e60 !important;
          transform: translateY(-2px);
        }

        .exclusive-product-detail__thumb-button img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .exclusive-product-detail__title {
          overflow-wrap: anywhere;
          font-size: clamp(22px, 2.2vw, 32px);
          line-height: 1.3;
          font-weight: 700;
        }

        .exclusive-product-detail__actions {
          display: grid;
          grid-template-columns: auto minmax(160px, 1fr);
          gap: 12px;
          align-items: center;
        }

        .exclusive-product-detail__quantity {
          justify-content: center;
          white-space: nowrap;
        }

        .exclusive-product-detail__cart-button {
          width: 100%;
          min-height: 48px;
          padding-inline: 24px;
          white-space: nowrap;
        }

        .exclusive-product-detail__aside {
          position: sticky;
          top: 104px;
        }

        .exclusive-product-detail__benefit p {
          font-size: 13px;
          line-height: 1.55;
        }

        .exclusive-product-detail__description {
          overflow: hidden;
        }

        .exclusive-product-detail__rich-text {
          line-height: 1.8;
          overflow-wrap: anywhere;
          word-break: normal;
        }

        .exclusive-product-detail__rich-text :global(img),
        .exclusive-product-detail__rich-text :global(video),
        .exclusive-product-detail__rich-text :global(iframe),
        .exclusive-product-detail__rich-text :global(table) {
          max-width: 100% !important;
        }

        .exclusive-product-detail__rich-text :global(table) {
          display: block;
          overflow-x: auto;
        }

        .exclusive-product-detail__rich-text :global(h1),
        .exclusive-product-detail__rich-text :global(h2),
        .exclusive-product-detail__rich-text :global(h3) {
          line-height: 1.4;
          margin-bottom: 16px;
        }

        @media (max-width: 1199px) {
          .exclusive-product-detail__layout {
            grid-template-columns: 1fr;
          }

          .exclusive-product-detail__aside {
            position: static;
          }

          .exclusive-product-detail :global(.product-details__sidebar) {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .exclusive-product-detail__benefit {
            border: 0 !important;
            border-bottom: 1px solid #e8eceb !important;
          }
        }

        @media (max-width: 991px) {
          .exclusive-product-detail__product-grid {
            grid-template-columns: 1fr;
          }

          .exclusive-product-detail__hero-image {
            max-height: 520px;
          }
        }

        @media (max-width: 575px) {
          .exclusive-product-detail {
            padding-top: 24px !important;
          }

          .exclusive-product-detail :global(.container) {
            padding-inline: 12px;
          }

          .exclusive-product-detail__main {
            padding: 14px;
            border-radius: 12px;
          }

          .exclusive-product-detail__product-grid {
            gap: 24px;
          }

          .exclusive-product-detail :global(.product-details__thumb-slider) {
            padding: 10px !important;
            max-height: none !important;
          }

          .exclusive-product-detail__hero-image {
            max-height: none;
            padding: 6px;
          }

          .exclusive-product-detail__thumb-list {
            display: flex;
            gap: 8px;
            overflow-x: auto;
            padding: 2px 2px 8px;
            scroll-snap-type: x proximity;
          }

          .exclusive-product-detail__thumb-button {
            flex: 0 0 72px;
            width: 72px;
            scroll-snap-align: start;
          }

          .exclusive-product-detail__actions {
            grid-template-columns: 1fr;
          }

          .exclusive-product-detail__quantity {
            width: 100%;
          }

          .exclusive-product-detail :global(.product-details__sidebar) {
            grid-template-columns: 1fr;
          }

          .exclusive-product-detail__description {
            padding: 18px !important;
          }

          .exclusive-product-detail__rich-text {
            font-size: 14px;
            line-height: 1.7;
          }

          .exclusive-product-detail__rich-text :global(h3) {
            font-size: 18px;
          }
        }
      `}</style>
    </section>
  );
};

export default ExclusiveProductDetail;
