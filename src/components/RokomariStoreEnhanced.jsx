"use client";

import React, { useState, useEffect } from "react";
import { getExclusiveUrl } from "@/lib/exclusive-url";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import ReactSlider from "react-slider";
import toast from "react-hot-toast";
import { trackAddToCart } from "@/lib/metaPixel";
import { pushAddToCart } from "@/lib/dataLayer";
import { formatMoney } from "@/lib/money";

const RokomariStoreEnhanced = ({ productsData, currentPage = 1, search, categories = [], category: categoryProp, subcategory: subcategoryProp }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addDropshippingToCart } = useCart();
  const [addingId, setAddingId] = useState(null);
  const [searchValue, setSearchValue] = useState(search || "");
  const [active, setActive] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [expandedCats, setExpandedCats] = useState({});

  const allProducts = productsData?.results || (Array.isArray(productsData) ? productsData : []);
  const totalCount = Number(productsData?.count ?? allProducts.length);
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

  const sidebarController = () => setActive(!active);
  const minPriceParam = searchParams.get("min_price");
  const maxPriceParam = searchParams.get("max_price");
  const minRatingParam = searchParams.get("min_rating");
  const sortParam = searchParams.get("ordering");
  const categoryParam = searchParams.get("category") || categoryProp;
  const subcategoryParam = searchParams.get("subcategory") || subcategoryProp;

  const handleCategoryClick = (catId) => {
    const params = new URLSearchParams(searchParams.toString());
    if (String(categoryParam) === String(catId) && !subcategoryParam) {
      params.delete("category");
    } else {
      params.set("category", catId);
      params.delete("subcategory");
    }
    params.delete("page");
    router.push(`/rokomari?${params.toString()}#all-products`);
  };

  const handleSubcategoryClick = (subId, parentId) => {
    const params = new URLSearchParams(searchParams.toString());
    if (String(subcategoryParam) === String(subId)) {
      params.delete("subcategory");
      params.delete("category");
    } else {
      params.set("subcategory", subId);
      params.set("category", parentId);
    }
    params.delete("page");
    router.push(`/rokomari?${params.toString()}#all-products`);
  };

  const toggleExpand = (catId) => {
    setExpandedCats((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const hasActiveFilters = () => {
    return minPriceParam || maxPriceParam || minRatingParam || sortParam || searchParams.get("search") || categoryParam || subcategoryParam;
  };

  const handleClearFilters = () => {
    router.push("/rokomari#all-products");
    setSelectedRating(null);
    setPriceRange([0, 100000]);
    setSearchValue("");
  };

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
      router.push(getExclusiveUrl(product));
      return;
    }

    const unitPrice = Number(
      product.display_price || product.selling_price || product.regular_price || 0
    );

    setAddingId(product.id);
    const result = await addDropshippingToCart({
      productId: product.id,
      droplooImageId: null,
      size: "",
      color: "",
      unitPrice,
      quantity: 1,
    });
    setAddingId(null);

    if (result.success) {
      trackAddToCart({
        contentId: product.id,
        contentName: product.name,
        value: unitPrice,
        quantity: 1,
        product,
      });
      pushAddToCart({
        id: product.id,
        name: product.name,
        price: unitPrice,
        quantity: 1,
        category: product?.short_description || "",
      });
      toast.success("Added to cart!");
    } else {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page);
    router.push(`/rokomari?${params.toString()}#all-products`, { scroll: false });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash !== "#all-products") return;

    const timer = window.setTimeout(() => {
      const productsSection = document.getElementById("all-products");
      if (!productsSection) return;

      const headerOffset = 110;
      const targetTop =
        productsSection.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(targetTop, 0),
        behavior: "smooth",
      });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [currentPage, allProducts.length]);

  const ProductCard = ({ product }) => {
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
    const imageSrc =
      product.thumbnail ||
      product.image_url ||
      product.image ||
      "/assets/images/thumbs/product-img1.png";

    const detailUrl = getExclusiveUrl(product);
    const oldPrice = hasDiscount ? regularPrice : null;
    const storeName = "RAKAMARI";
    const isVariable = Boolean(product?.is_variable);
    const disableAdd = addingId === product.id || (!inStock && !isVariable);

    return (
      <div className="product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 h-100">
        {discountPercent > 0 && (
          <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
            -{discountPercent}%
          </span>
        )}

        <Link
          href={detailUrl}
          className="product-card__thumb flex-center d-block position-relative overflow-hidden rounded-8 bg-gray-50"
          style={{ height: 220 }}
        >
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              padding: "8px",
            }}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/assets/images/thumbs/product-img1.png";
            }}
          />
        </Link>

        <div className="product-card__content mt-12">
          <h6 className="title text-lg fw-semibold mt-12 mb-8">
            <Link href={detailUrl} className="link text-line-2">
              {product.name}
            </Link>
          </h6>

          <div className="flex-align gap-4">
            <span className="text-main-600 text-md d-flex">
              <i className="ph-fill ph-storefront" />
            </span>
            <span className="text-gray-500 text-xs">By {storeName}</span>
          </div>

          <div className="flex-between gap-8 mt-24 flex-wrap">
            <div className="product-card__price">
              {oldPrice && (
                <span className="text-gray-400 text-md fw-semibold text-decoration-line-through d-block">
                  Tk {formatMoney(oldPrice)}
                </span>
              )}
              <span className="text-heading text-md fw-semibold">
                Tk {formatMoney(currentPrice)}{" "}
                <span className="text-gray-500 fw-normal">/Qty</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleAddToCart(product)}
              disabled={disableAdd}
              className="product-card__cart btn btn-main py-11 px-24 rounded-pill flex-align gap-8"
              style={{
                pointerEvents: disableAdd ? "none" : "auto",
                opacity: disableAdd ? 0.7 : 1,
              }}
            >
              {addingId === product.id ? (
                "Adding..."
              ) : (
                <>
                  {isVariable ? "Select" : inStock ? "Add" : "Out"}{" "}
                  <i className="ph ph-shopping-cart" />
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
                <div className="discount-section-header position-relative">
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
            
            <div className="discount-products-grid">
              <div className="row g-4">
                {discountProducts.slice(0, 8).map((product, index) => (
                  <div key={product.id} className="col-xxl-3 col-lg-4 col-md-6">
                    <ProductCard product={product} />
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
              <div className="all-products-header">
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
                    <img
                      src="/assets/images/thumbs/rokomari-logo.png"
                      alt="RAKAMARI"
                      className="vendor-card__logo m-12 mx-auto d-block"
                      style={{ width: 120, height: 120, objectFit: "contain", borderRadius: "8px", background: "#fff" }}
                      onError={(e) => { e.target.onerror = null; e.target.src = "/assets/images/thumbs/vendor-logo2.png"; }}
                    />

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

                  {/* Clear Filters */}
                  {hasActiveFilters() && (
                    <div>
                      <button
                        onClick={handleClearFilters}
                        className="btn btn-outline-danger w-100 rounded-pill"
                      >
                        <i className="ph ph-x-circle me-8" />
                        Clear All Filters
                      </button>
                    </div>
                  )}

                  {/* Category Filter */}
                  {categories.length > 0 && (
                    <div className="shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8">
                      <h6 className="text-lg fw-medium text-heading mb-16">Categories</h6>
                      <ul className="list-unstyled mb-0">
                        <li className="mb-8">
                          <button
                            onClick={() => {
                              const params = new URLSearchParams(searchParams.toString());
                              params.delete("category");
                              params.delete("subcategory");
                              params.delete("page");
                              router.push(`/rokomari?${params.toString()}#all-products`);
                            }}
                            className={`d-flex align-items-center gap-8 text-sm w-100 text-start border-0 bg-transparent p-0 ${!categoryParam ? "text-main-600 fw-semibold" : "text-gray-700"}`}
                          >
                            <i className="ph ph-squares-four" /> All Categories
                          </button>
                        </li>
                        {categories.map((cat) => {
                          const isCatActive = String(categoryParam) === String(cat.droploo_id);
                          const isExpanded = expandedCats[cat.droploo_id] ?? isCatActive;
                          return (
                            <li key={cat.droploo_id} className="mb-8">
                              <div className="d-flex align-items-center justify-content-between">
                                <button
                                  onClick={() => handleCategoryClick(cat.droploo_id)}
                                  className={`d-flex align-items-center gap-8 text-sm border-0 bg-transparent p-0 flex-grow-1 text-start ${isCatActive && !subcategoryParam ? "text-main-600 fw-semibold" : "text-gray-700 hover-text-main-600"}`}
                                >
                                  <i className="ph ph-tag" /> {cat.name}
                                </button>
                                {cat.subcategories?.length > 0 && (
                                  <button
                                    onClick={() => toggleExpand(cat.droploo_id)}
                                    className="border-0 bg-transparent p-0 text-gray-500 ms-4"
                                  >
                                    <i className={`ph ph-caret-${isExpanded ? "up" : "down"} text-xs`} />
                                  </button>
                                )}
                              </div>
                              {isExpanded && cat.subcategories?.length > 0 && (
                                <ul className="list-unstyled ms-16 mt-8 mb-0">
                                  {cat.subcategories.map((sub) => {
                                    const isSubActive = String(subcategoryParam) === String(sub.droploo_id);
                                    return (
                                      <li key={sub.droploo_id} className="mb-6">
                                        <button
                                          onClick={() => handleSubcategoryClick(sub.droploo_id, cat.droploo_id)}
                                          className={`d-flex align-items-center gap-6 text-sm border-0 bg-transparent p-0 ${isSubActive ? "text-main-600 fw-semibold" : "text-gray-600 hover-text-main-600"}`}
                                        >
                                          <i className="ph ph-dot-outline text-xs" /> {sub.name}
                                        </button>
                                      </li>
                                    );
                                  })}
                                </ul>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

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
                        renderThumb={({ key, ...props }, state) => (
                          <div key={key} {...props} className="price-range__thumb">
                            <span className="price-tooltip">৳{formatMoney(state.valueNow)}</span>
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
                  Showing {totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1}-
                  {Math.min(currentPage * pageSize, totalCount)} of {totalCount} results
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
                  {allProducts.map((product) => (
                    <div key={product.id} className="col-xxl-3 col-xl-4 col-sm-6">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}

              {totalPages > 1 && (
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

                      const renderPage = (num) => (
                        <li key={num} className={`page-item ${currentPage === num ? "active" : ""}`}>
                          <button
                            className="page-link h-48 w-48 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
                            onClick={() => handlePageChange(num)}
                          >
                            {num}
                          </button>
                        </li>
                      );

                      const renderDots = (key) => (
                        <li key={key} className="page-item">
                          <span className="page-link h-48 w-48 flex-center text-md text-gray-400 border-0">...</span>
                        </li>
                      );

                      if (totalPages <= 7) {
                        for (let i = 1; i <= totalPages; i += 1) pages.push(renderPage(i));
                      } else {
                        pages.push(renderPage(1));
                        if (currentPage > 3) pages.push(renderDots("dots-start"));
                        const start = Math.max(2, currentPage - 1);
                        const end = Math.min(totalPages - 1, currentPage + 1);
                        for (let i = start; i <= end; i += 1) pages.push(renderPage(i));
                        if (currentPage < totalPages - 2) pages.push(renderDots("dots-end"));
                        pages.push(renderPage(totalPages));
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


