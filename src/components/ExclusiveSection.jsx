"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

const ExclusiveSection = ({ productsData, currentPage, search }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addDropshippingToCart } = useCart();
  const [addingId, setAddingId] = useState(null);
  const [searchValue, setSearchValue] = useState(search || "");

  const products = productsData?.results || (Array.isArray(productsData) ? productsData : []);
  const totalCount = productsData?.count || products.length;
  const pageSize = 20;
  const totalPages = Math.ceil(totalCount / pageSize);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchValue) params.set("search", searchValue);
    else params.delete("search");
    params.delete("page");
    router.push(`/exclusive?${params.toString()}`);
  };

  const handleAddToCart = async (product) => {
    // For variable products, redirect to detail page to pick a variant
    if (product.is_variable && product.product_images?.length > 0) {
      router.push(`/exclusive/${product.id}`);
      return;
    }

    setAddingId(product.id);
    const result = await addDropshippingToCart({
      productId: product.id,
      droplooImageId: null,
      size: "",
      color: "",
      unitPrice: product.display_price || product.selling_price || product.regular_price,
      quantity: 1,
    });
    setAddingId(null);

    if (result.success) {
      toast.success("Added to cart!");
    } else {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page);
    router.push(`/exclusive?${params.toString()}`);
  };

  return (
    <section className="shop py-80">
      <div className="container container-lg">
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-16 mb-32">
          <div>
            <h4 className="mb-4">Exclusive Products</h4>
            <p className="text-gray-500 text-sm">
              {totalCount} exclusive products available
            </p>
          </div>
          {/* Search */}
          <form onSubmit={handleSearch} className="d-flex gap-8">
            <input
              type="text"
              className="common-input rounded-8 px-16 py-10"
              placeholder="Search exclusive products..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              style={{ minWidth: 220 }}
            />
            <button type="submit" className="btn btn-main rounded-8 px-20 py-10">
              <i className="ph ph-magnifying-glass" />
            </button>
          </form>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="text-center py-80">
            <i className="ph ph-package text-gray-300" style={{ fontSize: 64 }} />
            <p className="text-gray-500 mt-16">No exclusive products found.</p>
          </div>
        ) : (
          <div className="row g-24">
            {products.map((product) => (
              <div key={product.id} className="col-xxl-3 col-xl-4 col-sm-6">
                <div className="product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative overflow-hidden transition-2">
                  {/* Exclusive badge */}
                  <div className="position-absolute top-0 start-0 m-12 z-2">
                    <span className="badge bg-danger-600 text-white px-12 py-4 rounded-pill">
                      Exclusive
                    </span>
                  </div>

                  {/* Image */}
                  <Link
                    href={`/exclusive/${product.id}`}
                    className="product-card__thumb d-block bg-gray-50 position-relative overflow-hidden rounded-8"
                    style={{ height: "220px" }}
                  >
                    <div className="w-100 h-100 d-flex align-items-center justify-content-center p-16">
                      <img
                        src={
                          product.image_url ||
                          "/assets/images/thumbs/product-two-img1.png"
                        }
                        alt={product.name}
                        className="img-fluid max-h-100 object-fit-contain"
                        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/assets/images/thumbs/product-two-img1.png";
                        }}
                      />
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="product-card__content mt-16">
                    <h6 className="title text-lg fw-semibold mb-8">
                      <Link
                        href={`/exclusive/${product.id}`}
                        className="link text-gray-900 hover-text-main-600 text-line-2"
                      >
                        {product.name}
                      </Link>
                    </h6>

                    {product.short_description && (
                      <p className="text-gray-500 text-sm text-line-2 mb-12">
                        {product.short_description}
                      </p>
                    )}

                    {/* Price */}
                    <div className="d-flex align-items-center gap-8 mb-16">
                      <span className="text-heading fw-semibold text-xl">
                        ৳{Number(product.display_price || product.selling_price || product.regular_price).toLocaleString()}
                      </span>
                      {product.selling_price && product.regular_price &&
                        Number(product.selling_price) < Number(product.regular_price) && (
                          <span className="text-gray-400 text-sm text-decoration-line-through">
                            ৳{Number(product.regular_price).toLocaleString()}
                          </span>
                        )}
                    </div>

                    {/* Variant indicator */}
                    {product.is_variable && (
                      <p className="text-sm text-main-600 mb-12">
                        <i className="ph ph-palette me-4" />
                        Multiple variants available
                      </p>
                    )}

                    {/* Add to Cart */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={addingId === product.id}
                      className="product-card__cart btn btn-main-two w-100 py-10 rounded-8 fw-medium"
                    >
                      {addingId === product.id ? (
                        <span className="spinner-border spinner-border-sm me-8" />
                      ) : (
                        <i className="ph ph-shopping-cart me-8" />
                      )}
                      {product.is_variable ? "Select Options" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex-center mt-48 gap-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="pagination-btn btn btn-outline-gray rounded-8 px-16 py-8"
            >
              <i className="ph ph-caret-left" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`pagination-btn btn rounded-8 px-16 py-8 ${
                  currentPage === page ? "btn-main" : "btn-outline-gray"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="pagination-btn btn btn-outline-gray rounded-8 px-16 py-8"
            >
              <i className="ph ph-caret-right" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExclusiveSection;
