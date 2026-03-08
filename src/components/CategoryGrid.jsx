"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { categoryData } from "@/data/categoryData";

// Dynamic import for AOS to avoid SSR issues
let AOS;
if (typeof window !== "undefined") {
  AOS = require("aos");
}

// Map common category name keywords to Phosphor icons
const getIconForCategory = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("book") || n.includes("stationery") || n.includes("education")) return "ph ph-book-open";
  if (n.includes("electronic") || n.includes("laptop") || n.includes("computer")) return "ph ph-laptop";
  if (n.includes("mobile") || n.includes("phone") || n.includes("tablet")) return "ph ph-device-mobile";
  if (n.includes("fashion") || n.includes("clothing") || n.includes("shirt") || n.includes("dress")) return "ph ph-t-shirt";
  if (n.includes("home") || n.includes("kitchen") || n.includes("furniture")) return "ph ph-house";
  if (n.includes("sport") || n.includes("fitness") || n.includes("gym")) return "ph ph-basketball";
  if (n.includes("beauty") || n.includes("cosmetic") || n.includes("skincare")) return "ph ph-sparkle";
  if (n.includes("toy") || n.includes("game") || n.includes("kids") || n.includes("children")) return "ph ph-game-controller";
  if (n.includes("health") || n.includes("medicine") || n.includes("pharmacy")) return "ph ph-heart";
  if (n.includes("bag") || n.includes("luggage") || n.includes("travel")) return "ph ph-handbag";
  if (n.includes("automotive") || n.includes("car") || n.includes("vehicle")) return "ph ph-car";
  if (n.includes("food") || n.includes("grocery") || n.includes("organic")) return "ph ph-shopping-cart";
  if (n.includes("jewel") || n.includes("watch") || n.includes("accessory") || n.includes("accessories")) return "ph ph-watch";
  if (n.includes("tool") || n.includes("hardware")) return "ph ph-wrench";
  if (n.includes("pet") || n.includes("animal")) return "ph ph-paw-print";
  if (n.includes("music") || n.includes("instrument")) return "ph ph-music-note";
  if (n.includes("camera") || n.includes("photo")) return "ph ph-camera";
  if (n.includes("baby") || n.includes("infant")) return "ph ph-baby";
  return "ph ph-package";
};

const CategoryGrid = ({ title = "Shop by Categories", categories = [] }) => {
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

  return (
    <section className="rokomari-categories py-80 bg-gray-50">
      <div className="container container-lg">
        <div className="row">
          <div className="col-12">
            <div className="section-heading text-center mb-60" data-aos="fade-up">
              <div className="section-heading__inner position-relative d-inline-block">
                <h2 className="section-heading__title text-heading fw-bold mb-3">
                  {title}
                </h2>
                <div className="section-heading__line position-absolute bottom-0 start-50 translate-middle-x"></div>
              </div>
              <p className="section-heading__desc text-gray-600 mt-3 fs-18">
                Discover our wide range of product categories
              </p>
            </div>
          </div>
        </div>
        
        <div className="categories-wrapper" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-4">
            {(categories.length > 0 ? categories : categoryData).map((category, index) => {
              const isApi = categories.length > 0;
              const id = isApi ? category.droploo_id : category.id;
              const name = category.name;
              const href = isApi
                ? `/rokomari?category=${category.droploo_id}#all-products`
                : `/rokomari?category=${category.slug}`;
              const icon = isApi ? getIconForCategory(name) : category.icon;
              const itemCount = isApi ? null : category.itemCount;

              return (
                <div key={id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6">
                  <Link
                    href={href}
                    className="rokomari-category-card text-decoration-none d-block"
                    data-aos="zoom-in"
                    data-aos-delay={index * 50}
                  >
                    <div className="category-card__inner bg-white rounded-20 p-4 h-100 text-center position-relative overflow-hidden">
                      {/* Background pattern */}
                      <div className="category-bg-pattern position-absolute inset-0"></div>

                      {/* Content */}
                      <div className="position-relative z-2">
                        <div className="category-card__icon-wrapper mb-3 position-relative">
                          <div className="category-card__icon-bg position-absolute inset-0 rounded-circle"></div>
                          <i className={`${icon} category-card__icon position-relative z-1`}></i>
                        </div>

                        <h6 className="category-card__title text-heading mb-2 fw-semibold">
                          {name}
                        </h6>

                        {itemCount && (
                          <div className="category-card__count">
                            <span className="text-gray-500 small">{itemCount}</span>
                            <span className="text-gray-400 small ms-1">items</span>
                          </div>
                        )}

                        {/* Hover arrow */}
                        <div className="category-card__arrow position-absolute top-50 end-0 translate-middle-y me-3">
                          <i className="ph ph-arrow-right text-main fs-5"></i>
                        </div>
                      </div>

                      {/* Shine effect */}
                      <div className="category-shine position-absolute inset-0"></div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* View All Categories Button */}
        <div className="row mt-5">
          <div className="col-12 text-center" data-aos="fade-up" data-aos-delay="200">
            <Link 
              href="/categories"
              className="btn btn-main-gradient rounded-pill px-5 py-3 fw-semibold d-inline-flex align-items-center gap-2"
            >
              <span>View All Categories</span>
              <i className="ph ph-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;