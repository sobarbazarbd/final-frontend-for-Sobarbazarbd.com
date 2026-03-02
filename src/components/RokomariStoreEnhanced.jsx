"use client";

import React, { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import ReactSlider from "react-slider";
import toast from "react-hot-toast";

// Dynamic import for AOS to avoid SSR issues
let AOS;
if (typeof window !== "undefined") {
  AOS = require("aos");
}

const RokomariStoreEnhanced = ({ productsData, currentPage, search }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addDropshippingToCart } = useCart();
  const [addingId, setAddingId] = useState(null);
  const [searchValue, setSearchValue] = useState(search || "");
  const [grid, setGrid] = useState(false);
  const [active, setActive] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedRating, setSelectedRating] = useState(null);

  // Initialize AOS animations
  useEffect(() => {
    if (AOS) {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
      });
    }
  }, []);

  const allProducts = productsData?.results || (Array.isArray(productsData) ? productsData : []); 
  const totalCount = productsData?.count || allProducts.length;
  const pageSize = 20;
  const totalPages = Math.ceil(totalCount / pageSize);

  // Split products into discount and regular products
  const discountProducts = allProducts.filter(product => {
    const hasDiscount = product.selling_price && 
                       product.regular_price && 
                       Number(product.selling_price) < Number(product.regular_price);
    const discountPercent = product.discount_percentage || 
                           (hasDiscount ? Math.round(((product.regular_price - product.selling_price) / product.regular_price) * 100) : 0);
    return discountPercent > 0;
  });

  const regularProducts = allProducts.filter(product => {
    const hasDiscount = product.selling_price && 
                       product.regular_price && 
                       Number(product.selling_price) < Number(product.regular_price);
    const discountPercent = product.discount_percentage || 
                           (hasDiscount ? Math.round(((product.regular_price - product.selling_price) / product.regular_price) * 100) : 0);
    return discountPercent === 0;
  });

  const sidebarController = () => setActive(!active);
  const minPriceParam = searchParams.get("min_price");
  const maxPriceParam = searchParams.get("max_price");
  const minRatingParam = searchParams.get("min_rating");
  const sortParam = searchParams.get("ordering");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchValue) params.set("search", searchValue);
    else params.delete("search");
    params.delete("page");
    router.push(`/rokomari?${params.toString()}`);
  };

  const handleSortChange = (value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("ordering", value);
    else params.delete("ordering");
    params.delete("page");
    router.push(`/rokomari?${params.toString()}`);
  };

  const handlePriceFilter = (values) => {
    setPriceRange(values);
    const params = new URLSearchParams(searchParams.toString());
    params.set("min_price", values[0]);
    params.set("max_price", values[1]);
    params.delete("page");
    router.push(`/rokomari?${params.toString()}`);
  };

  const handleRatingFilter = (rating) => {
    setSelectedRating(rating);
    const params = new URLSearchParams(searchParams.toString());
    if (rating) params.set("min_rating", rating);
    else params.delete("min_rating");
    params.delete("page");
    router.push(`/rokomari?${params.toString()}`);
  };

  const handleAddToCart = async (product) => {
    setAddingId(product.id);
    const result = await addDropshippingToCart({
      product_id: product.id,
      vendor_id: product.vendor || 1,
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
    router.push(`/rokomari?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ProductCard = ({ product, isGrid, isDiscount = false }) => {
    const currentPrice = product.display_price || product.selling_price || product.regular_price;
    const hasDiscount = product.selling_price && 
                       product.regular_price && 
                       Number(product.selling_price) < Number(product.regular_price);
    const discountPercent = product.discount_percentage || 
                           (hasDiscount ? Math.round(((product.regular_price - product.selling_price) / product.regular_price) * 100) : 0);

    return (
      <div className={`${isGrid ? "col-12" : "col-12"}`}>
        <div className={`rokomari-product-card h-100 position-relative transition-all ${isDiscount ? 'discount-card' : ''}`}>
          <div className="product-card-inner bg-white rounded-20 overflow-hidden h-100 position-relative">
            {/* Product Badges */}
            <div className="product-badges position-absolute top-0 start-0 p-3 z-3">
              <span className="rokomari-badge bg-main-600 text-white px-3 py-2 rounded-pill fw-semibold mb-2">
                <i className="ph ph-storefront-fill me-2" />
                RAKAMARI
              </span>
              {discountPercent > 0 && (
                <span className="discount-badge bg-danger-gradient text-white px-3 py-2 rounded-pill fw-semibold">
                  <i className="ph ph-fire me-2" />
                  -{discountPercent}%
                </span>
              )}
            </div>

            {/* Product Image */}
            <div className="product-card__thumb position-relative overflow-hidden">
              {/* Background gradient overlay */}
              <div className="product-thumb-overlay position-absolute inset-0 z-1"></div>
              
              <Link href={`/product/${product.id}`} className="d-block position-relative z-2">
                <div className="product-image-wrapper position-relative">
                  <img
                    src={product.thumbnail || product.image || "/assets/images/thumbs/product-img1.png"}
                    alt={product.name}
                    className="product-image w-100 h-100 object-fit-cover"
                    style={{ height: "250px" }}
                    onError={(e) => {
                      e.target.src = "/assets/images/thumbs/product-img1.png";
                    }}
                  />
                  {/* Image overlay on hover */}
                  <div className="product-image-overlay position-absolute inset-0 d-flex align-items-center justify-content-center">
                    <div className="quick-view-btn bg-white rounded-circle p-3 shadow">
                      <i className="ph ph-eye fs-4 text-main"></i>
                    </div>
                  </div>
                </div>
              </Link>
              
              {/* Add to cart button */}
              <button
                onClick={() => handleAddToCart(product)}
                disabled={addingId === product.id}
                className="product-cart-btn position-absolute bottom-0 start-0 w-100 btn bg-main-gradient text-white py-3 fw-semibold border-0 transition-all"
              >
                {addingId === product.id ? (
                  <>
                    <i className="ph ph-spinner spin me-2" />
                    Adding...
                  </>
                ) : (
                  <>
                    <i className="ph ph-shopping-cart me-2" />
                    Add To Cart
                  </>
                )}
              </button>
            </div>

            {/* Product Content */}
            <div className="product-card__content p-4">
              <div className="product-rating mb-2">
                <div className="d-flex align-items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <i key={star} className="ph-fill ph-star text-warning fs-6" />
                  ))}
                  <span className="text-gray-500 ms-2 small">(4.8)</span>
                </div>
              </div>
              
              <h6 className="product-title fw-semibold mb-3 text-line-2">
                <Link href={`/product/${product.id}`} className="text-heading text-decoration-none hover-text-main">
                  {product.name}
                </Link>
              </h6>
              
              <div className="product-price mb-3">
                {hasDiscount ? (
                  <div className="price-wrapper">
                    <div className="d-flex align-items-center gap-2">
                      <span className="price-current text-main fw-bold fs-5">
                        ৳{currentPrice}
                      </span>
                      <span className="price-original text-gray-400 text-decoration-line-through">
                        ৳{product.regular_price}
                      </span>
                    </div>
                    <div className="savings text-success small mt-1">
                      <i className="ph ph-check-circle me-1"></i>
                      Save ৳{product.regular_price - currentPrice}
                    </div>
                  </div>
                ) : (
                  <span className="price-current text-main fw-bold fs-5">
                    ৳{currentPrice}
                  </span>
                )}
              </div>

              {/* Product features */}
              <div className="product-features">
                <div className="d-flex flex-wrap gap-2">
                  <span className="feature-tag bg-gray-50 text-gray-600 px-2 py-1 rounded-pill small">
                    <i className="ph ph-truck me-1"></i>Fast Delivery
                  </span>
                  {hasDiscount && (
                    <span className="feature-tag bg-danger-50 text-danger px-2 py-1 rounded-pill small">
                      <i className="ph ph-fire me-1"></i>Hot Deal
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Hover shine effect */}
            <div className="product-shine position-absolute inset-0 pointer-events-none"></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Discount Products Section */}
      {discountProducts.length > 0 && (
        <section className="rokomari-discount-products py-80 bg-gradient-to-r">
          <div className="container container-lg">
            <div className="row mb-50">
              <div className="col-12">
                <div className="discount-section-header position-relative" data-aos="fade-up">
                  <div className="section-heading flex-between align-items-center">
                    <div className="section-heading__left">
                      <div className="section-badge mb-2">
                        <span className="badge bg-danger-gradient text-white px-3 py-2 rounded-pill fw-semibold">
                          <i className="ph ph-fire me-2"></i>Hot Deals
                        </span>
                      </div>
                      <h3 className="section-heading__title text-heading fw-bold mb-2">
                        Discount Products
                      </h3>
                      <p className="section-heading__desc text-gray-600 mb-0 fs-18">
                        Special offers and discounted items - Limited time only!
                      </p>
                    </div>
                    <div className="section-heading__right d-none d-lg-block">
                      <Link 
                        href="#all-products" 
                        className="btn btn-outline-main rounded-pill px-4 py-3 fw-semibold d-flex align-items-center gap-2"
                      >
                        <span>View All Products</span>
                        <i className="ph ph-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="section-decoration position-absolute top-0 end-0 d-none d-xl-block">
                    <div className="decoration-circle decoration-circle-1"></div>
                    <div className="decoration-circle decoration-circle-2"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="discount-products-grid" data-aos="fade-up" data-aos-delay="100">
              <div className="row g-4">
                {discountProducts.slice(0, 8).map((product, index) => (
                  <div key={product.id} className="col-xxl-3 col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay={index * 50}>
                    <ProductCard product={product} isGrid={false} isDiscount={true} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Products Section */}
      <section id="all-products" className="rokomari-all-products py-80">
        <div className={`side-overlay ${active && "show"}`} onClick={sidebarController}></div>
        <div className="container container-lg">
          <div className="row mb-50">
            <div className="col-12">
              <div className="all-products-header" data-aos="fade-up">
                <div className="section-heading text-center">
                  <div className="section-badge mb-3">
                    <span className="badge bg-main-gradient text-white px-3 py-2 rounded-pill fw-semibold">
                      <i className="ph ph-package me-2"></i>Full Collection
                    </span>
                  </div>
                  <h3 className="section-heading__title text-heading fw-bold mb-3">
                    All Products
                  </h3>
                  <p className="section-heading__desc text-gray-600 mb-0 fs-18 mx-auto" style={{maxWidth: '600px'}}>
                    Browse our complete product collection with advanced filtering and search options
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row gy-4">
            {/* Sidebar */}
            <div className="col-xxl-2 col-xl-3 col-lg-4">
              <div className={`shop-sidebar ${active && "active"}`}>
                <button
                  onClick={sidebarController}
                  type="button"
                  className="shop-sidebar__close d-lg-none d-flex w-32 h-32 flex-center border border-gray-100 rounded-circle hover-bg-main-600 position-absolute inset-inline-end-0 me-10 mt-8 hover-text-white hover-border-main-600"
                >
                  <i className="ph ph-x" />
                </button>
                
                <div className="d-flex flex-column gap-12 px-lg-0 px-16 py-lg-0 py-24">
                  {/* Store Card */}
                  <div className="vendor-card style-two text-center px-16 pb-24 bg-main-50">
                    {/* Logo Placeholder */}
                    <div 
                      className="vendor-card__logo m-12 mx-auto d-flex align-items-center justify-content-center"
                      style={{ 
                        width: "120px", 
                        height: "120px",
                        background: '#fff',
                        border: "2px dashed #ddd",
                        borderRadius: "8px"
                      }}
                    >
                      <div className="text-center">
                        <i className="ph ph-storefront text-4xl text-gray-400 mb-2"></i>
                        <div className="text-xs text-gray-500">Store Logo</div>
                      </div>
                    </div>

                    <h4 className="vendor-card__title text-18 fw-600 text-heading mb-8">
                      RAKAMARI Store
                    </h4>
                    <p className="vendor-card__desc text-gray-500 mb-16">
                      Premium quality products with fast delivery
                    </p>
                    <div className="flex-align gap-8 mb-16">
                      <span className="text-main-600 text-md d-flex"><i className="ph-fill ph-star" /></span>
                      <span className="text-gray-600 text-xs">4.8 (2.5k Reviews)</span>
                    </div>
                  </div>

                  {/* Search */}
                  <div className="shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8">
                    <h6 className="text-lg fw-medium text-heading mb-16">Search Products</h6>
                    <form onSubmit={handleSearch} className="position-relative">
                      <input
                        type="text"
                        className="common-input rounded-pill pe-40"
                        placeholder="Search products..."
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                      />
                      <button type="submit" className="input-icon position-absolute top-50 translate-middle-y inset-inline-end-0 me-16 text-xl text-gray-600 hover-text-main-600">
                        <i className="ph ph-magnifying-glass" />
                      </button>
                    </form>
                  </div>

                  {/* Price Range */}
                  <div className="shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8">
                    <h6 className="text-lg fw-medium text-heading mb-16">Price Range</h6>
                    <div className="price-range mb-16">
                      <ReactSlider
                        className="price-range__slider"
                        thumbClassName="price-range__thumb"
                        trackClassName="price-range__track"
                        defaultValue={[minPriceParam || 0, maxPriceParam || 100000]}
                        value={priceRange}
                        onChange={setPriceRange}
                        min={0}
                        max={100000}
                        step={100}
                        renderThumb={(props, state) => (
                          <div {...props} className="price-range__thumb">
                            <span className="price-tooltip">৳{state.valueNow}</span>
                          </div>
                        )}
                      />
                    </div>
                    <div className="flex-between gap-8 mb-20">
                      <span className="w-50 text-center py-6 text-gray-600 fw-500">৳{priceRange[0]}</span>
                      <span className="w-50 text-center py-6 text-gray-600 fw-500">৳{priceRange[1]}</span>
                    </div>
                    <button
                      onClick={() => handlePriceFilter(priceRange)}
                      className="btn btn-main rounded-pill w-100"
                    >
                      Apply Filter
                    </button>
                  </div>

                  {/* Rating Filter */}
                  <div className="shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8">
                    <h6 className="text-lg fw-medium text-heading mb-16">Rating</h6>
                    <div className="d-flex flex-column gap-12">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <div key={rating} className="form-check">
                          <input
                            className="form-check-input border-gray-200"
                            type="radio"
                            name="rating"
                            id={`rating-${rating}`}
                            checked={selectedRating === rating}
                            onChange={() => handleRatingFilter(rating)}
                          />
                          <label className="form-check-label cursor-pointer" htmlFor={`rating-${rating}`}>
                            <div className="d-flex align-items-center gap-8">
                              <div className="d-flex gap-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <span key={star} className={`text-15 ${star <= rating ? 'text-warning-600' : 'text-gray-300'}`}>
                                    <i className="ph-fill ph-star" />
                                  </span>
                                ))}
                              </div>
                              <span className="text-xs text-gray-600">& Up</span>
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="col-xxl-10 col-xl-9 col-lg-8">
              {/* Filter Controls */}
              <div className="flex-between gap-16 mb-40">
                <button
                  onClick={sidebarController}
                  type="button"
                  className="shop-filter-btn btn bg-gray-100 text-heading gap-8 py-12 px-16 d-lg-none d-flex"
                >
                  Filter <i className="ph ph-funnel" />
                </button>

                <p className="text-gray-600">
                  Showing {((currentPage - 1) * pageSize) + 1}-{Math.min(currentPage * pageSize, totalCount)} of {totalCount} results
                </p>

                <div className="flex-align gap-16">
                  {/* View Toggle */}
                  <div className="flex-align gap-8">
                    <button
                      onClick={() => setGrid(false)}
                      className={`w-44 h-44 flex-center border rounded-6 text-2xl transition-2 ${!grid ? 'border-main-600 text-main-600' : 'border-gray-100 text-gray-400 hover-border-main-600 hover-text-main-600'}`}
                    >
                      <i className="ph ph-grid-four" />
                    </button>
                    <button
                      onClick={() => setGrid(true)}
                      className={`w-44 h-44 flex-center border rounded-6 text-2xl transition-2 ${grid ? 'border-main-600 text-main-600' : 'border-gray-100 text-gray-400 hover-border-main-600 hover-text-main-600'}`}
                    >
                      <i className="ph ph-list-dashes" />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="position-relative">
                    <select
                      className="common-input rounded-pill px-16 py-10 text-sm cursor-pointer"
                      value={sortParam || ""}
                      onChange={(e) => handleSortChange(e.target.value)}
                      style={{ minWidth: 150 }}
                    >
                      <option value="">Default sorting</option>
                      <option value="name">Name: A-Z</option>
                      <option value="-name">Name: Z-A</option>
                      <option value="regular_price">Price: Low to High</option>
                      <option value="-regular_price">Price: High to Low</option>
                      <option value="-created_at">Newest First</option>
                      <option value="created_at">Oldest First</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Products Grid/List */}
              {allProducts.length === 0 ? (
                <div className="text-center py-80">
                  <i className="ph ph-package text-6xl text-gray-300 mb-16" />
                  <h4 className="text-gray-600 mb-8">No products found</h4>
                  <p className="text-gray-500">Try adjusting your search or filters</p>
                </div>
              ) : (
                <div className="row g-20">
                  {allProducts.map((product) => (
                    <ProductCard key={product.id} product={product} isGrid={grid} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 0 && (
                <div className="mt-60">
                  <ul className="pagination flex-center flex-wrap gap-8">
                    <li className="page-item">
                      <button
                        className="page-link h-48 w-48 flex-center text-xl rounded-8 fw-medium text-neutral-600 border border-gray-100"
                        onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                        disabled={currentPage <= 1}
                      >
                        <i className="ph-bold ph-arrow-left" />
                      </button>
                    </li>

                    {(() => {
                      const pages = [];
                      const showPage = (num) => (
                        <li key={num} className={`page-item ${currentPage === num ? 'active' : ''}`}>
                          <button
                            className="page-link h-48 w-48 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
                            onClick={() => handlePageChange(num)}
                          >
                            {num}
                          </button>
                        </li>
                      );
                      const showEllipsis = (key) => (
                        <li key={key} className="page-item">
                          <span className="page-link h-48 w-48 flex-center text-md text-gray-400 border-0">...</span>
                        </li>
                      );

                      if (totalPages <= 5) {
                        for (let i = 1; i <= totalPages; i++) pages.push(showPage(i));
                      } else {
                        pages.push(showPage(1));
                        if (currentPage > 3) pages.push(showEllipsis('start'));
                        const start = Math.max(2, currentPage - 1);
                        const end = Math.min(totalPages - 1, currentPage + 1);
                        for (let i = start; i <= end; i++) pages.push(showPage(i));
                        if (currentPage < totalPages - 2) pages.push(showEllipsis('end'));
                        pages.push(showPage(totalPages));
                      }
                      return pages;
                    })()}

                    <li className="page-item">
                      <button
                        className="page-link h-48 w-48 flex-center text-xl rounded-8 fw-medium text-neutral-600 border border-gray-100"
                        onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                        disabled={currentPage >= totalPages}
                      >
                        <i className="ph-bold ph-arrow-right" />
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RokomariStoreEnhanced;
