"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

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
      toast.success("Added to cart!");
    } else {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  return (
    <section className="product-details py-80">
      <div className="container container-lg">
        <div className="row gy-4">

          {/* ── Left: Images ── */}
          <div className="col-xl-6">
            <div
              className="product-details__thumb-slider border border-gray-100 rounded-16 overflow-hidden bg-gray-50 d-flex align-items-center justify-content-center"
              style={{ minHeight: 400 }}
            >
              <img
                src={currentImage}
                alt={product.name}
                className="img-fluid"
                style={{ maxHeight: 420, objectFit: "contain" }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/assets/images/thumbs/product-two-img1.png";
                }}
              />
            </div>

            {/* Variant thumbnails */}
            {hasVariants && (
              <div className="d-flex flex-wrap gap-8 mt-16">
                {productImages.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    style={{
                      width: 72,
                      height: 72,
                      padding: 4,
                      border: selectedVariant?.id === variant.id
                        ? "2px solid #299E60"
                        : "1.5px solid #e5e7eb",
                      borderRadius: 8,
                      background: "transparent",
                      cursor: "pointer",
                      transition: "border-color 0.15s",
                    }}
                    title={`${variant.color || ""} ${variant.size || ""}`.trim()}
                  >
                    <img
                      src={variant.imageUrl}
                      alt={variant.color || variant.size || "Variant"}
                      className="img-fluid rounded-6"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/assets/images/thumbs/product-two-img1.png";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Video */}
            {product.video_link && (
              <div className="mt-24">
                <h6 className="mb-12 fw-semibold">Product Video</h6>
                <VideoEmbed link={product.video_link} />
              </div>
            )}
          </div>

          {/* ── Right: Details ── */}
          <div className="col-xl-6">

            {/* Badges */}
            <div className="d-flex flex-wrap gap-8 mb-16">
              <span className="badge bg-danger-600 text-white px-16 py-6 rounded-pill">
                Exclusive Product
              </span>
              {product.category_name && (
                <span className="badge bg-gray-100 text-gray-700 px-16 py-6 rounded-pill">
                  {product.category_name}
                </span>
              )}
            </div>

            <h3 className="mb-8">{product.name}</h3>

            {/* Product code + Rating */}
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-8 mb-16">
              {product.product_code && (
                <span className="text-gray-400 text-sm">
                  SKU: <span className="fw-medium text-gray-600">{product.product_code}</span>
                </span>
              )}
              <StarRating value={product.rating} />
            </div>

            {/* Price */}
            <div className="d-flex align-items-center gap-12 mb-16">
              <span className="text-heading fw-bold" style={{ fontSize: 28 }}>
                ৳{Number(currentPrice).toLocaleString()}
              </span>
              {product.selling_price && product.regular_price &&
                Number(product.selling_price) < Number(product.regular_price) &&
                !selectedVariant && (
                  <span className="text-gray-400 text-xl text-decoration-line-through">
                    ৳{Number(product.regular_price).toLocaleString()}
                  </span>
                )}
            </div>

            {/* Short description */}
            {product.short_description && (
              <p className="text-gray-600 mb-20">{product.short_description}</p>
            )}

            {/* Stock */}
            {product.qty != null && (
              <p className="text-sm mb-16">
                <span className="fw-semibold text-gray-700">Stock: </span>
                <span className={product.qty > 0 ? "text-success-600" : "text-danger-600"}>
                  {product.qty > 0 ? `${product.qty} available` : "Out of stock"}
                </span>
              </p>
            )}

            {/* Delivery info */}
            {(product.inside_dhaka != null || product.outside_dhaka != null || product.delivery_time) && (
              <div className="bg-gray-50 rounded-12 p-16 mb-20">
                <p className="fw-semibold text-gray-700 mb-10">
                  <i className="ph ph-truck me-8" />Delivery
                </p>
                <div className="d-flex flex-wrap gap-16">
                  {product.inside_dhaka != null && (
                    <span className="text-sm text-gray-600">
                      Inside Dhaka: <strong>৳{Number(product.inside_dhaka).toLocaleString()}</strong>
                    </span>
                  )}
                  {product.outside_dhaka != null && (
                    <span className="text-sm text-gray-600">
                      Outside Dhaka: <strong>৳{Number(product.outside_dhaka).toLocaleString()}</strong>
                    </span>
                  )}
                  {product.delivery_time && (
                    <span className="text-sm text-gray-600">
                      Est. time: <strong>{product.delivery_time}</strong>
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Variant selector */}
            {hasVariants && (
              <div className="mb-24">
                <p className="fw-semibold mb-12">
                  Select Variant:
                  {selectedVariant && (
                    <span className="text-main-600 ms-8 fw-normal text-sm">
                      {[selectedVariant.color, selectedVariant.size].filter(Boolean).join(" / ")}
                    </span>
                  )}
                </p>
                <div className="d-flex flex-wrap gap-8">
                  {productImages.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    const label = [variant.color, variant.size]
                      .filter(Boolean)
                      .join(" / ") || `Variant #${variant.id}`;
                    return (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        style={{
                          border: isSelected ? "2px solid #299E60" : "1.5px solid #d1d5db",
                          background: isSelected ? "#299E60" : "#fff",
                          color: isSelected ? "#fff" : "#374151",
                          borderRadius: 8,
                          padding: "6px 14px",
                          fontWeight: 500,
                          fontSize: 14,
                          cursor: "pointer",
                          transition: "all 0.15s",
                          lineHeight: 1.5,
                        }}
                      >
                        {label}
                        {variant.price && (
                          <span style={{ marginLeft: 6, fontSize: 12, opacity: 0.85 }}>
                            ৳{Number(variant.price).toLocaleString()}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {!selectedVariant && (
                  <p className="text-danger-600 text-sm mt-8">
                    Please select a variant to continue.
                  </p>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="d-flex align-items-center gap-16 mb-32">
              <span className="fw-semibold">Quantity:</span>
              <div className="d-flex align-items-center border border-gray-200 rounded-8 overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="btn px-16 py-10 text-gray-700 hover-bg-gray-100"
                >
                  <i className="ph ph-minus" />
                </button>
                <span className="px-20 py-10 fw-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="btn px-16 py-10 text-gray-700 hover-bg-gray-100"
                >
                  <i className="ph ph-plus" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={adding || (hasVariants && !selectedVariant)}
              className="btn btn-main py-16 px-48 rounded-8 fw-semibold w-100 mb-16"
            >
              {adding ? (
                <>
                  <span className="spinner-border spinner-border-sm me-8" />
                  Adding...
                </>
              ) : (
                <>
                  <i className="ph ph-shopping-cart me-8" />
                  Add to Cart
                </>
              )}
            </button>

            {/* Long description */}
            {product.description && (
              <div className="mt-40 pt-32 border-top border-gray-100">
                <h5 className="mb-16">Product Description</h5>
                <div
                  className="text-gray-600"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExclusiveProductDetail;
