"use client";

import React, { useState, useCallback } from "react";
import { getExclusiveUrl } from "@/lib/exclusive-url";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import ReactSlider from "react-slider";
import toast from "react-hot-toast";
import { formatMoney } from "@/lib/money";

const RokomariStore = ({ productsData, currentPage, search }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addDropshippingToCart } = useCart();
  const [addingId, setAddingId] = useState(null);
  const [searchValue, setSearchValue] = useState(search || "");
  const [grid, setGrid] = useState(false);
  const [active, setActive] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedRating, setSelectedRating] = useState(null);

  const products = productsData?.results || (Array.isArray(productsData) ? productsData : []);
  const totalCount = productsData?.count || products.length;
  const pageSize = 20;
  const totalPages = Math.ceil(totalCount / pageSize);

  // Filter discount products
  const discountProducts = products.filter(product => {
    const hasDiscount = product.selling_price && 
                       product.regular_price && 
                       Number(product.selling_price) < Number(product.regular_price);
    return hasDiscount;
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
  };

  const applyPriceFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("min_price", priceRange[0]);
    params.set("max_price", priceRange[1]);
    params.delete("page");
    router.push(`/rokomari?${params.toString()}`);
  };

  const handleRatingChange = (rating) => {
    const params = new URLSearchParams(searchParams.toString());
    if (selectedRating === rating) {
      params.delete("min_rating");
      setSelectedRating(null);
    } else {
      params.set("min_rating", rating);
      setSelectedRating(rating);
    }
    params.delete("page");
    router.push(`/rokomari?${params.toString()}`);
  };

  const handleClearFilters = () => {
    router.push('/rokomari');
    setSelectedRating(null);
    setPriceRange([0, 100000]);
    setSearchValue("");
  };

  const hasActiveFilters = () => {
    return minPriceParam || maxPriceParam || minRatingParam || sortParam || searchParams.get("search");
  };

  const renderThumb = useCallback((props) => <div {...props} />, []);
  const getAriaValueText = useCallback((state) => `Thumb value ${state.valueNow}`, []);

  const handleAddToCart = async (product, e) => {
    if (e) e.preventDefault();
    // For variable products, redirect to detail page to pick a variant
    if (product.is_variable && product.product_images?.length > 0) {
      router.push(getExclusiveUrl(product));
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
    router.push(`/rokomari?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Discount Products Section */}
      {discountProducts.length > 0 && (
        <section className="discount-products-section py-60 bg-color-three">
          <div className="container container-lg">
            <div className="section-heading mb-40">
              <div className="flex-between flex-wrap gap-16">
                <div>
                  <h5 className="mb-8 fw-bold">
                    <i className="ph-fill ph-lightning text-danger-600 me-8"></i>
                    Discount Products
                  </h5>
                  <p className="text-gray-600 mb-0">Special offers and deals - Limited time only!</p>
                </div>
                <Link
                  href="#all-products"
                  className="text-sm fw-medium text-main-600 hover-text-decoration-underline d-flex align-items-center gap-8"
                >
                  View All Products
                  <i className="ph ph-arrow-right"></i>
                </Link>
              </div>
            </div>
            
            <div className="row g-20">
              {discountProducts.slice(0, 8).map((product) => {
                const currentPrice = product.display_price || product.selling_price || product.regular_price;
                const hasDiscount =
                  product.selling_price &&
                  product.regular_price &&
                  Number(product.selling_price) < Number(product.regular_price);

                return (
                  <div
                    key={product.id}
                    className="col-xxl-3 col-lg-4 col-sm-6"
                  >
                    <div className="product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                      {/* Discount Badge */}
                      <div className="position-absolute top-0 start-0 m-12 z-2">
                        <span className="badge bg-danger-600 text-white px-12 py-4 rounded-pill">
                          <i className="ph-fill ph-fire me-4" />
                          Hot Deal
                        </span>
                      </div>

                      {/* Save Badge */}
                      {hasDiscount && (
                        <div className="position-absolute top-0 end-0 m-12 z-2">
                          <span className="badge bg-success-600 text-white px-12 py-4 rounded-pill">
                            Save ৳
                            {formatMoney(Number(product.regular_price) - Number(product.selling_price))}
                          </span>
                        </div>
                      )}

                      {/* Image */}
                      <Link
                        href={getExclusiveUrl(product)}
                        className="product-card__thumb d-block bg-gray-50 position-relative overflow-hidden rounded-8"
                        style={{ height: "220px" }}
                      >
                        <div className="w-100 h-100 d-flex align-items-center justify-content-center p-16">
                          <img
                            src={product.image_url || "/assets/images/thumbs/product-two-img1.png"}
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
                            href={getExclusiveUrl(product)}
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

                        {/* Price with discount highlight */}
                        <div className="mb-16">
                          <div className="d-flex align-items-center gap-8 mb-4">
                            <span className="text-heading fw-semibold text-xl">
                              ৳{formatMoney(currentPrice)}
                            </span>
                            {hasDiscount && (
                              <span className="text-gray-400 text-sm text-decoration-line-through">
                                ৳{formatMoney(product.regular_price)}
                              </span>
                            )}
                          </div>
                          {hasDiscount && (
                            <div className="text-success-600 text-sm fw-medium">
                              <i className="ph-fill ph-check-circle me-4"></i>
                              {Math.round(((product.regular_price - currentPrice) / product.regular_price) * 100)}% OFF
                            </div>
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
                          onClick={(e) => handleAddToCart(product, e)}
                          disabled={addingId === product.id || product.stock_quantity === 0}
                          className="product-card__cart btn btn-main-two w-100 py-10 rounded-8 fw-medium"
                        >
                          {addingId === product.id ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-8" />
                              Adding...
                            </>
                          ) : (
                            <>
                              <i className="ph ph-shopping-cart me-8" />
                              {product.is_variable ? "Select Options" : product.stock_quantity === 0 ? "Out of Stock" : "Add to Cart"}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* All Products Section */}
      <section id="all-products" className="vendors-list py-80">
        <div className={`side-overlay ${active && "show"}`} onClick={sidebarController}></div>
        <div className="container container-lg">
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
                      <i className="ph ph-image text-4xl text-gray-400 mb-8" />
                      <p className="text-xs text-gray-500 mb-0">Logo Here</p>
                    </div>
                  </div>
                  
                  <h6 className="title mt-32">RAKAMARI</h6>
                  <span className="text-neutral-600 text-sm d-block fw-semibold">
                    Online Shopping Store
                  </span>
                  <span className="bg-white text-neutral-900 rounded-pill py-6 px-16 text-12 mt-8">
                    Exclusive Products
                  </span>
                  <p className="text-neutral-600 my-24">
                    Discover our exclusive collection of premium products with fast delivery and quality guarantee.
                  </p>
                  
                  {/* Social Links */}
                  <ul className="flex-center gap-8 flex-wrap">
                    <li>
                      <Link
                        href="https://www.facebook.com"
                        className="w-36 h-36 flex-center bg-white text-main-600 text-lg rounded-circle hover-bg-main-600 hover-text-white"
                      >
                        <i className="ph-fill ph-facebook-logo" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="https://www.twitter.com"
                        className="w-36 h-36 flex-center bg-white text-main-600 text-lg rounded-circle hover-bg-main-600 hover-text-white"
                      >
                        <i className="ph-fill ph-twitter-logo" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="https://www.instagram.com"
                        className="w-36 h-36 flex-center bg-white text-main-600 text-lg rounded-circle hover-bg-main-600 hover-text-white"
                      >
                        <i className="ph-fill ph-instagram-logo" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="https://www.linkedin.com"
                        className="w-36 h-36 flex-center bg-white text-main-600 text-lg rounded-circle hover-bg-main-600 hover-text-white"
                      >
                        <i className="ph-fill ph-linkedin-logo" />
                      </Link>
                    </li>
                  </ul>
                  
                  <Link
                    href="/contact"
                    className="btn btn-main rounded-pill py-16 px-32 mt-28 w-100"
                  >
                    Contact Store
                  </Link>
                </div>

                {/* Price Filter */}
                <div className="shop-sidebar__box rounded-12 border border-gray-100 p-24 mb-24">
                  <h6 className="text-xl border-bottom border-gray-100 pb-16 mb-16">
                    Filter by Price
                  </h6>
                  {hasActiveFilters() && (
                    <button
                      onClick={handleClearFilters}
                      className="btn btn-outline-main btn-sm rounded-pill px-16 mb-16 w-100"
                    >
                      <i className="ph ph-x me-4" />
                      Clear Filters
                    </button>
                  )}
                  <div className="custom-range mb-24">
                    <ReactSlider
                      className="horizontal-slider"
                      thumbClassName="slider-thumb"
                      trackClassName="slider-track"
                      min={0}
                      max={100000}
                      step={1000}
                      value={priceRange}
                      onChange={handlePriceFilter}
                      ariaLabel={['Lower thumb', 'Upper thumb']}
                      ariaValuetext={getAriaValueText}
                      renderThumb={renderThumb}
                      pearling
                      minDistance={1000}
                    />
                  </div>
                  <div className="flex-between flex-wrap gap-8">
                    <span className="text-gray-900 text-sm">
                      Price: ৳{formatMoney(priceRange[0])} - ৳{formatMoney(priceRange[1])}
                    </span>
                    <button
                      onClick={applyPriceFilter}
                      className="btn btn-main btn-sm rounded-pill px-16"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="shop-sidebar__box rounded-12 border border-gray-100 p-24 mb-24">
                  <h6 className="text-xl border-bottom border-gray-100 pb-16 mb-16">
                    Filter by Rating
                  </h6>
                  <div className="mt-16">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex-align gap-8 mb-16">
                        <label className="d-flex align-items-center cursor-pointer gap-8">
                          <input
                            type="radio"
                            name="rating"
                            className="form-check-input"
                            checked={selectedRating === rating}
                            onChange={() => handleRatingChange(rating)}
                          />
                          <div className="flex-align gap-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <i
                                key={star}
                                className={`ph-fill ph-star text-15 ${
                                  star <= rating ? "text-warning-600" : "text-gray-400"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-gray-900 text-sm">& Up</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="col-xxl-10 col-xl-9 col-lg-8">
            {/* Header with Search & Sort */}
            <div className="flex-between gap-16 flex-wrap mb-40">
              <span className="text-gray-900">
                Showing {products.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}–
                {Math.min(currentPage * pageSize, totalCount)} of {totalCount} results
              </span>
              <div className="flex-align gap-16 flex-wrap">
                {/* Mobile Filter Toggle */}
                <button
                  onClick={sidebarController}
                  type="button"
                  className="w-44 h-44 d-lg-none d-flex flex-center border border-gray-100 rounded-6 text-gray-600 hover-bg-main-600 hover-text-white hover-border-main-600"
                >
                  <i className="ph-bold ph-funnel" />
                </button>

                {/* Grid/List Toggle */}
                <div className="flex-align gap-8">
                  <button
                    onClick={() => setGrid(false)}
                    type="button"
                    className={`w-44 h-44 flex-center border rounded-6 ${
                      !grid
                        ? "border-gray-900 bg-main-600 text-white"
                        : "border-gray-100 text-gray-600 hover-bg-main-600 hover-text-white hover-border-main-600"
                    }`}
                  >
                    <i className="ph-bold ph-squares-four" />
                  </button>
                  <button
                    onClick={() => setGrid(true)}
                    type="button"
                    className={`w-44 h-44 flex-center border rounded-6 ${
                      grid
                        ? "border-gray-900 bg-main-600 text-white"
                        : "border-gray-100 text-gray-600 hover-bg-main-600 hover-text-white hover-border-main-600"
                    }`}
                  >
                    <i className="ph-bold ph-list-dashes" />
                  </button>
                </div>

                {/* Search */}
                <form onSubmit={handleSearch} className="flex-align gap-8">
                  <input
                    type="text"
                    className="common-input rounded-pill px-16 py-10"
                    placeholder="Search products..."
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    style={{ minWidth: 200 }}
                  />
                  <button type="submit" className="btn btn-main rounded-pill px-20 py-10">
                    <i className="ph ph-magnifying-glass" />
                  </button>
                </form>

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
            {products.length === 0 ? (
              <div className="text-center py-80">
                <i className="ph ph-package text-6xl text-gray-300 mb-16" />
                <h4 className="text-gray-600 mb-8">No products found</h4>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="row g-20">
                {products.map((product) => {
                  const currentPrice = product.display_price || product.selling_price || product.regular_price;
                  const hasDiscount =
                    product.selling_price &&
                    product.regular_price &&
                    Number(product.selling_price) < Number(product.regular_price);

                  return (
                    <div
                      key={product.id}
                      className={`${grid ? "col-12" : "col-xxl-3 col-lg-4 col-sm-6"}`}
                    >
                      <div className="product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                        {/* Exclusive Badge */}
                        <div className="position-absolute top-0 start-0 m-12 z-2">
                          <span className="badge bg-danger-600 text-white px-12 py-4 rounded-pill">
                            <i className="ph ph-storefront-fill me-4" />
                            RAKAMARI
                          </span>
                        </div>

                        {/* Discount Badge */}
                        {hasDiscount && (
                          <div className="position-absolute top-0 end-0 m-12 z-2">
                            <span className="badge bg-success-600 text-white px-12 py-4 rounded-pill">
                              Save ৳
                              {formatMoney(Number(product.regular_price) - Number(product.selling_price))}
                            </span>
                          </div>
                        )}

                        {/* Image */}
                        <Link
                          href={getExclusiveUrl(product)}
                          className="product-card__thumb d-block bg-gray-50 position-relative overflow-hidden rounded-8"
                          style={{ height: grid ? "150px" : "220px" }}
                        >
                          <div className="w-100 h-100 d-flex align-items-center justify-content-center p-16">
                            <img
                              src={product.image_url || "/assets/images/thumbs/product-two-img1.png"}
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
                              href={getExclusiveUrl(product)}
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
                              ৳{formatMoney(currentPrice)}
                            </span>
                            {hasDiscount && (
                              <span className="text-gray-400 text-sm text-decoration-line-through">
                                ৳{formatMoney(product.regular_price)}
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

                          {/* Stock Status */}
                          {product.stock_quantity !== undefined && (
                            <p className={`text-sm mb-12 ${product.stock_quantity > 0 ? "text-success-600" : "text-danger-600"}`}>
                              <i className={`ph ${product.stock_quantity > 0 ? "ph-check-circle" : "ph-x-circle"} me-4`} />
                              {product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : "Out of stock"}
                            </p>
                          )}

                          {/* Add to Cart */}
                          <button
                            onClick={(e) => handleAddToCart(product, e)}
                            disabled={addingId === product.id || product.stock_quantity === 0}
                            className="product-card__cart btn btn-main-two w-100 py-10 rounded-8 fw-medium"
                          >
                            {addingId === product.id ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-8" />
                                Adding...
                              </>
                            ) : (
                              <>
                                <i className="ph ph-shopping-cart me-8" />
                                {product.is_variable ? "Select Options" : product.stock_quantity === 0 ? "Out of Stock" : "Add to Cart"}
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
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

export default RokomariStore;
