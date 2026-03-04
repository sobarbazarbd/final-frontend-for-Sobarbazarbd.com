"use client";

import React, { useState, useEffect } from "react";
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

const RokomariStoreEnhanced = ({ productsData, search }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addDropshippingToCart } = useCart();
  const [addingId, setAddingId] = useState(null);
  const [searchValue, setSearchValue] = useState(search || "");
  const [active, setActive] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);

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
  const totalCount = allProducts.length;

  // Split products into discount and regular products
  const discountProducts = allProducts.filter(product => {
    const hasDiscount = product.selling_price && 
                       product.regular_price && 
                       Number(product.selling_price) < Number(product.regular_price);
    const discountPercent = product.discount_percentage || 
                           (hasDiscount ? Math.round(((product.regular_price - product.selling_price) / product.regular_price) * 100) : 0);
    return discountPercent > 0;
  });

  const sidebarController = () => setActive(!active);
  const minPriceParam = searchParams.get("min_price");
  const maxPriceParam = searchParams.get("max_price");
  const minRatingParam = searchParams.get("min_rating");
  const sortParam = searchParams.get("ordering");

  useEffect(() => {
    setVisibleCount(12);
  }, [search, minPriceParam, maxPriceParam, minRatingParam, sortParam, allProducts.length]);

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
    if (product?.is_variable) {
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

  const ProductCard = ({ product, isDiscount = false }) => {
    const currentPrice = Number(
      product.display_price || product.selling_price || product.regular_price || 0
    );
    const regularPrice = Number(product.regular_price || currentPrice || 0);
    const hasDiscount =
      regularPrice > 0 &&
      currentPrice > 0 &&
      currentPrice < regularPrice;
    const discountPercent =
      product.discount_percentage ||
      (hasDiscount
        ? Math.round(((regularPrice - currentPrice) / regularPrice) * 100)
        : 0);
    const stockCount = Number(product?.stock_quantity ?? product?.qty ?? 0);
    const inStock = stockCount > 0;
    const ratingValue = Number(product?.rating || 4.8).toFixed(1);
    const saveAmount = hasDiscount ? regularPrice - currentPrice : 0;
    const imageSrc =
      product.thumbnail ||
      product.image_url ||
      product.image ||
      "/assets/images/thumbs/product-img1.png";
    return (
      <div className={`rokomari-product-card h-100 position-relative transition-all ${isDiscount ? "discount-card" : ""}`}>
        <div className="product-card-inner bg-white rounded-20 overflow-hidden h-100 position-relative">
          <div className="product-badges position-absolute top-0 start-0 p-3 z-3">
            <span className="rokomari-badge bg-main-600 text-white px-3 py-2 rounded-pill fw-semibold">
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
          <Link href={`/exclusive/${product.id}`} className="product-card__thumb d-block">
            <div className="product-image-shell">
              <img
                src={imageSrc}
                alt={product.name}
                className="product-image w-100 h-100"
                onError={(e) => {
                  e.currentTarget.src = "/assets/images/thumbs/product-img1.png";
                }}
              />
            </div>
          </Link>
          <div className="product-card__content p-4">
            <div className="product-rating mb-2">
              <span className="rating-chip">
                <i className="ph-fill ph-star" />
                {ratingValue}
              </span>
              <span className={`stock-chip ${inStock ? "in" : "out"}`}>
                {inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
            <h6 className="product-title fw-semibold mb-2 text-line-2">
              <Link href={`/exclusive/${product.id}`} className="text-heading text-decoration-none hover-text-main">
                {product.name}
              </Link>
            </h6>
            <p className="product-subtitle mb-3">Fast delivery from RAKAMARI store</p>
            <div className="product-price mb-3">
              <span className="price-current text-main fw-bold">
                Tk {currentPrice.toLocaleString()}
              </span>
              {hasDiscount && (
                <span className="price-original text-gray-400 text-decoration-line-through">
                  Tk {regularPrice.toLocaleString()}
                </span>
              )}
            </div>
            {hasDiscount && (
              <div className="savings text-success mb-3">
                Save Tk {saveAmount.toLocaleString()}
              </div>
            )}
            <button
              onClick={() => handleAddToCart(product)}
              disabled={addingId === product.id || !inStock}
              className="product-cart-btn btn bg-main-gradient text-white w-100 fw-semibold border-0"
            >
              {addingId === product.id ? (
                <>
                  <i className="ph ph-spinner spin me-2" />
                  Adding...
                </>
              ) : (
                <>
                  <i className={`ph ${product?.is_variable ? "ph-cursor-click" : "ph-shopping-cart"} me-2`} />
                  {product?.is_variable ? "Select Options" : inStock ? "Add To Cart" : "Out of Stock"}
                </>
              )}
            </button>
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
                    <ProductCard product={product} isDiscount={true} />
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
                            <span className="price-tooltip">à§³{state.valueNow}</span>
                          </div>
                        )}
                      />
                    </div>
                    <div className="flex-between gap-8 mb-20">
                      <span className="w-50 text-center py-6 text-gray-600 fw-500">à§³{priceRange[0]}</span>
                      <span className="w-50 text-center py-6 text-gray-600 fw-500">à§³{priceRange[1]}</span>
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
                  Showing {totalCount === 0 ? 0 : 1}-{Math.min(visibleCount, totalCount)} of {totalCount} results
                </p>

                <div className="flex-align gap-16">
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
                  {allProducts.slice(0, visibleCount).map((product) => (
                    <div key={product.id} className="col-xxl-3 col-xl-4 col-sm-6">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}

              {visibleCount < totalCount && (
                <div className="mt-48 text-center">
                  <button
                    type="button"
                    className="btn btn-main rounded-pill px-40 py-14 fw-semibold"
                    onClick={() => setVisibleCount((prev) => Math.min(prev + 12, totalCount))}
                  >
                    Load More Products
                  </button>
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


