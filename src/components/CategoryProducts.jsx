"use client";

import React from "react";
import { ProductCard } from "./ProductTabSection";
import Link from "next/link";

const CategoryProducts = ({ productsData, categoryId, categoryName }) => {
  const products = productsData?.results || [];
  const totalCount = productsData?.count || 0;

  return (
    <section className="shop py-48">
      <div className="container container-lg">
        {/* Header */}
        <div className="flex-between gap-16 flex-wrap mb-32">
          <div>
            <h5 className="fw-semibold mb-4">{categoryName} Products</h5>
            <span className="text-gray-500 text-sm">
              {totalCount} products found
            </span>
          </div>
          <Link
            href={`/shop/?category=${categoryId}`}
            className="btn btn-main rounded-8 px-24 py-12 fw-medium flex-align gap-8"
          >
            View All <i className="ph ph-arrow-right" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="row g-4">
          {products.length === 0 ? (
            <div className="col-12">
              <div className="text-center py-5">
                <i
                  className="ph ph-package text-gray-300"
                  style={{ fontSize: "64px" }}
                />
                <p className="text-gray-500 mt-16">
                  No products found in this category yet.
                </p>
              </div>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="col-6 col-sm-4 col-md-3 col-xl-2-4"
              >
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>

        {/* View more link if more products exist */}
        {totalCount > products.length && (
          <div className="text-center mt-40">
            <Link
              href={`/shop/?category=${categoryId}`}
              className="btn btn-main rounded-pill px-40 py-14 fw-medium"
            >
              View All {totalCount} Products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryProducts;
