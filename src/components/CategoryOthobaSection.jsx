"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import { getProductUrl } from "@/lib/product-url";

const getProductImage = (product) =>
  product?.images?.[0]?.image ||
  product?.image ||
  product?.thumbnail ||
  "/assets/images/thumbs/product-two-img1.png";

const getPrice = (product) =>
  product?.default_variant?.final_price ??
  product?.default_variant?.price ??
  product?.display_price ??
  product?.selling_price ??
  product?.regular_price ??
  null;

const getOldPrice = (product) => {
  const price = Number(product?.default_variant?.price);
  const finalPrice = Number(product?.default_variant?.final_price);
  if (Number.isFinite(price) && Number.isFinite(finalPrice) && finalPrice < price) {
    return price;
  }
  return null;
};

const formatMoney = (value) => {
  if (value === null || value === undefined || value === "") return "৳--";
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return value;
  return `৳${numericValue.toLocaleString()}`;
};

const CategoryOthobaSection = ({
  categoryId,
  categoryName,
  subcategories = [],
  productsData,
  currentPage = 1,
  pageSize = 20,
  selectedSubcategory,
  selectedOrdering,
  routeMode = "category",
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart, refreshCart } = useCart();
  const [addingId, setAddingId] = useState(null);

  const products = productsData?.results || [];
  const totalCount = productsData?.count || products.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  const buildUrl = (updates = {}) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    if (routeMode === "shop") {
      if (updates.supplier_product__subcategories) {
        params.delete("category");
      }
      if (updates.category) {
        params.delete("supplier_product__subcategories");
      }
    }

    const query = params.toString();
    const basePath = routeMode === "shop" ? "/shop" : `/category/${categoryId}`;
    return `${basePath}${query ? `?${query}` : ""}`;
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    router.push(buildUrl({ ordering: value, page: null }));
  };

  const handlePageChange = (page) => {
    router.push(buildUrl({ page }));
  };

  const handleAddToCart = async (product) => {
    if (!product?.default_variant?.id) {
      toast.error("No variant available for this product.");
      return;
    }

    setAddingId(product.id);
    const result = await addToCart(product.default_variant.id, 1);
    setAddingId(null);

    if (result.success) {
      refreshCart();
      toast.success("Added to cart!");
    } else {
      toast.error(result.error || "Failed to add to cart");
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)
    .filter((page) => {
      if (totalPages <= 5) return true;
      return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
    });

  return (
    <section className="othoba-category">
      <div className="container container-lg">
        <div className="othoba-category__head">
          <div>
            <div className="othoba-category__crumb">
              <Link href="/">Home</Link>
              <i className="ph ph-caret-right" />
              <span>{categoryName}</span>
            </div>
            <h1>{categoryName}</h1>
          </div>
          <span className="othoba-category__count">{totalCount} Products</span>
        </div>

        <div className="othoba-category__layout">
          <aside className="othoba-category__sidebar">
            <div className="othoba-category__sidebar-title">
              <i className="ph ph-funnel" />
              Filters
            </div>

            <div className="othoba-category__filter-box">
              <h3>Categories</h3>
              <Link
                href={
                  routeMode === "shop"
                    ? buildUrl({ category: categoryId, supplier_product__subcategories: null, page: null })
                    : `/category/${categoryId}`
                }
                className={!selectedSubcategory ? "is-active" : ""}
              >
                All {categoryName}
              </Link>
              {subcategories.map((subcategory) => (
                <Link
                  key={subcategory.id}
                  href={
                    routeMode === "shop"
                      ? buildUrl({
                          supplier_product__subcategories: subcategory.id,
                          category: null,
                          page: null,
                        })
                      : buildUrl({ subcategory: subcategory.id, page: null })
                  }
                  className={
                    String(selectedSubcategory) === String(subcategory.id)
                      ? "is-active"
                      : ""
                  }
                >
                  <span>{subcategory.name}</span>
                  <small>
                    {subcategory.customer_products_count ||
                      subcategory.supplier_products_count ||
                      0}
                  </small>
                </Link>
              ))}
            </div>

            <div className="othoba-category__filter-box">
              <h3>Delivery</h3>
              <label className="othoba-category__check">
                <input type="checkbox" defaultChecked readOnly />
                <span>Free delivery</span>
              </label>
            </div>
          </aside>

          <div className="othoba-category__content">
            <div className="othoba-category__toolbar">
              <span>
                Showing {startItem} - {endItem} of {totalCount} Products
              </span>
              <label>
                Sort by
                <select value={selectedOrdering || ""} onChange={handleSortChange}>
                  <option value="">Select</option>
                  <option value="-created_at">Newest</option>
                  <option value="variants__price">Price: Low to High</option>
                  <option value="-variants__price">Price: High to Low</option>
                </select>
              </label>
            </div>

            {products.length === 0 ? (
              <div className="othoba-category__empty">
                <i className="ph ph-package" />
                <h2>No products found</h2>
                <p>Try another subcategory or clear filters.</p>
              </div>
            ) : (
              <div className="othoba-category__grid">
                {products.map((product) => {
                  const price = getPrice(product);
                  const oldPrice = getOldPrice(product);
                  const rating = Number(product.rating || 0).toFixed(1);
                  const reviews = product.review_count || product.reviews || 0;

                  return (
                    <article className="othoba-product" key={product.id}>
                      <Link href={getProductUrl(product)} className="othoba-product__media">
                        <img
                          src={getProductImage(product)}
                          alt={product.name}
                          onError={(event) => {
                            event.currentTarget.src =
                              "/assets/images/thumbs/product-two-img1.png";
                          }}
                        />
                      </Link>
                      <div className="othoba-product__body">
                        <Link href={getProductUrl(product)} className="othoba-product__title">
                          {product.name}
                        </Link>
                        <div className="othoba-product__rating">
                          <span>{rating}</span>
                          <i className="ph-fill ph-star" />
                          <span>({reviews})</span>
                          <b>|</b>
                          <small>Free delivery</small>
                        </div>
                        <div className="othoba-product__price">
                          {oldPrice && <del>{formatMoney(oldPrice)}</del>}
                          <strong>{formatMoney(price)}</strong>
                        </div>
                        <div className="othoba-product__actions">
                          <button type="button" aria-label="Wishlist">
                            <i className="ph ph-heart" />
                          </button>
                          <button type="button" aria-label="Compare">
                            <i className="ph ph-arrows-left-right" />
                          </button>
                          <Link href={getProductUrl(product)} aria-label="View product">
                            <i className="ph ph-eye" />
                          </Link>
                          <button
                            type="button"
                            aria-label="Add to cart"
                            onClick={() => handleAddToCart(product)}
                            disabled={addingId === product.id}
                          >
                            <i
                              className={
                                addingId === product.id
                                  ? "ph ph-spinner"
                                  : "ph ph-shopping-cart-simple"
                              }
                            />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {totalPages > 1 && (
              <nav className="othoba-category__pagination" aria-label="Pagination">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Prev
                </button>
                {pageNumbers.map((page, index) => (
                  <React.Fragment key={page}>
                    {index > 0 && page - pageNumbers[index - 1] > 1 && <span>...</span>}
                    <button
                      type="button"
                      className={page === currentPage ? "is-active" : ""}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                ))}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryOthobaSection;
