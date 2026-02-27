"use client";

import React from "react";
import Link from "next/link";

const SubcategoryGrid = ({ subcategories, categoryName }) => {
  if (!subcategories || subcategories.length === 0) return null;

  return (
    <section className="py-32">
      <div className="container container-lg">
        <h5 className="mb-24 fw-semibold">
          Browse {categoryName} Subcategories
        </h5>
        <div className="row g-3">
          {subcategories.map((sub) => (
            <div key={sub.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
              <Link
                href={`/shop/?supplier_product__subcategories=${sub.id}`}
                className="d-block text-center border border-gray-100 rounded-16 p-16 h-100 hover-border-main-600 transition-2"
                style={{ textDecoration: "none" }}
              >
                <div
                  className="mx-auto mb-12 rounded-circle overflow-hidden bg-gray-50 flex-center"
                  style={{ width: "80px", height: "80px" }}
                >
                  <img
                    src={sub.image || "/assets/images/thumbs/feature-img1.png"}
                    alt={sub.name}
                    className="w-100 h-100"
                    style={{ objectFit: "cover" }}
                    onError={(e) => {
                      e.target.src = "/assets/images/thumbs/feature-img1.png";
                    }}
                  />
                </div>
                <h6 className="text-sm fw-semibold mb-4 text-line-1 text-heading">
                  {sub.name}
                </h6>
                <span className="text-xs text-gray-500">
                  {sub.customer_products_count ||
                    sub.supplier_products_count ||
                    0}
                  + Products
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SubcategoryGrid;
