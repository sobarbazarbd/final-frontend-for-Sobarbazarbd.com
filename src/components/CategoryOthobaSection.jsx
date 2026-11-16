"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import { getProductUrl } from "@/lib/product-url";
import { formatMoney as formatTaka } from "@/lib/money";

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
  return `৳${formatTaka(numericValue)}`;
};

const CategoryOthobaSection = ({
  categoryId,
  categoryName,
  parentCategoryName = categoryName,
  brands = [],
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
  const [minimumPrice, setMinimumPrice] = useState(searchParams.get('min_price') || '');
  const [maximumPrice, setMaximumPrice] = useState(searchParams.get('max_price') || '');

  const products = Array.from(new Map((productsData?.results || []).map(product => [product.id, product])).values());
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
        <div className="category-summary-bar">
          <span>{startItem}–{endItem} of {totalCount} results for <strong>“{categoryName}”</strong></span>
          <label>Sort by: <select aria-label="Sort products" value={selectedOrdering || ''} onChange={handleSortChange}><option value="">Featured</option><option value="-created_at">Newest arrivals</option><option value="variants__price">Price: Low to High</option><option value="-variants__price">Price: High to Low</option></select></label>
        </div>

        <div className="othoba-category__layout">
          <aside className="othoba-category__sidebar">
            <div className="category-filter-heading">Refine your results</div>

            <div className="othoba-category__filter-box">
              <h3>{parentCategoryName || "Categories"}</h3>
              <Link
                href={
                  routeMode === "shop"
                    ? buildUrl({ category: categoryId, supplier_product__subcategories: null, page: null })
                    : `/category/${categoryId}`
                }
                className={!selectedSubcategory ? "is-active" : ""}
              >
                All {parentCategoryName}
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
                    {subcategory.customer_products_count ?? subcategory.supplier_products_count ?? 0}
                  </small>
                </Link>
              ))}
            </div>

            <div className="othoba-category__filter-box">
              <h3>Shopping options</h3>
              <Link href={buildUrl({ ordering: "-created_at", page: null })}>New arrivals</Link>
              <Link href={buildUrl({ ordering: "variants__price", page: null })}>Price: Low to High</Link>
              <Link href={buildUrl({ ordering: "-variants__price", page: null })}>Price: High to Low</Link>
            </div>
            <div className="othoba-category__filter-box"><h3>Customer Reviews</h3>{[4,3,2,1].map(rating => <Link key={rating} href={buildUrl({min_rating:rating,page:null})} aria-label={`${rating} stars and up`} className={searchParams.get('min_rating') === String(rating) ? 'is-active' : ''}><span className="category-filter-stars">{'★'.repeat(rating)}{'☆'.repeat(5-rating)}</span><span>& Up</span></Link>)}</div>
            <div className="othoba-category__filter-box"><h3>Price</h3><form className="category-price-form" onSubmit={event => {event.preventDefault();router.push(buildUrl({min_price:minimumPrice,max_price:maximumPrice,page:null}));}}><div><label>Min ৳<input aria-label="Minimum price" type="number" min="0" value={minimumPrice} onChange={event=>setMinimumPrice(event.target.value)} /></label><label>Max ৳<input aria-label="Maximum price" type="number" min={minimumPrice || 0} value={maximumPrice} onChange={event=>setMaximumPrice(event.target.value)} /></label></div><button type="submit">Apply price</button></form></div>
            {brands.length > 0 && <div className="othoba-category__filter-box"><h3>Brands</h3>{brands.map(brand => <Link key={brand.id} href={buildUrl({brand:brand.id,page:null})} className={searchParams.get('brand') === String(brand.id) ? 'is-active' : ''}>{brand.name}</Link>)}</div>}
            <div className="othoba-category__filter-box"><Link href={buildUrl({min_price:null,max_price:null,min_rating:null,brand:null,ordering:null,page:null})}>Clear filters</Link><Link href="/shop">All departments</Link></div>
          </aside>

          <div className="othoba-category__content">
            <div className="category-results-heading"><h1 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "4px" }}>{categoryName || parentCategoryName || "Results"}</h1><p>Explore {parentCategoryName}. Check each product page for available options and details.</p></div>
            <div className="othoba-category__toolbar" style={{display:'none'}}>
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
                        {oldPrice && <span className="category-deal-badge">Limited time deal</span>}
                        <img
                          src={getProductImage(product)}
                          alt={product.name}
                          width={420}
                          height={480}
                          loading="lazy"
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
                        {product.short_description && <p className="category-product-description">{product.short_description.replace(/<[^>]*>/g,'')}</p>}
                        {Number(reviews) > 0 ? <div className="othoba-product__rating">
                          <span>{rating}</span>
                          <i className="ph-fill ph-star" />
                          <span>({reviews})</span>
                        </div> : <div className="category-review-note">View product details</div>}
                        <div className="othoba-product__price">
                          <strong>{formatMoney(price)}</strong>
                          {oldPrice && <del>{formatMoney(oldPrice)}</del>}
                        </div>
                        {oldPrice && <p className="category-savings">Save {formatMoney(Number(oldPrice) - Number(price))}</p>}
                        <p className="category-availability">{Number(product.default_variant?.stock ?? product.default_variant?.available_stock ?? 1) > 0 ? 'Available to order' : 'Currently unavailable'}</p>
                        <div className="othoba-product__actions">
                          <button
                            type="button"
                            aria-label="Add to cart"
                            onClick={() => handleAddToCart(product)}
                            disabled={addingId === product.id || !product.default_variant?.id || Number(product.default_variant?.stock ?? product.default_variant?.available_stock ?? 1) <= 0}
                          >
                            <i
                              className={
                                addingId === product.id
                                  ? "ph ph-spinner"
                                  : "ph ph-shopping-cart-simple"
                              }
                            />
                            {addingId === product.id ? "Adding…" : "Add to cart"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {subcategories.length > 0 && <section className="category-related"><h2>Explore more in {parentCategoryName}</h2><p>Find your next favourite by department.</p><div>{subcategories.map(subcategory => <Link key={subcategory.id} href={routeMode === 'shop' ? buildUrl({supplier_product__subcategories:subcategory.id,category:null,page:null}) : buildUrl({subcategory:subcategory.id,page:null})}>{subcategory.image && <img src={subcategory.image} alt={subcategory.name} width={240} height={180} loading="lazy" />}<strong>{subcategory.name}</strong><span>Shop now →</span></Link>)}</div></section>}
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
