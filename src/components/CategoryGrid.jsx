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

const CategoryGrid = ({ title = "Shop by Categories" }) => {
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
            {categoryData.map((category, index) => (
              <div key={category.id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6">
                <Link 
                  href={`/rokomari?category=${category.slug}`}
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
                        {category.iconType === 'phosphor' ? (
                          <i className={`${category.icon} category-card__icon position-relative z-1`}></i>
                        ) : category.iconType === 'image' ? (
                          <Image
                            src={category.icon}
                            alt={category.name}
                            width={50}
                            height={50}
                            className="category-card__icon position-relative z-1"
                          />
                        ) : (
                          <div className="category-placeholder bg-main text-white rounded-circle d-flex align-items-center justify-content-center mx-auto position-relative z-1" style={{width: '50px', height: '50px'}}>
                            <i className="ph ph-package fs-4"></i>
                          </div>
                        )}
                      </div>
                      
                      <h6 className="category-card__title text-heading mb-2 fw-semibold">
                        {category.name}
                      </h6>
                      
                      <div className="category-card__count">
                        <span className="text-gray-500 small">{category.itemCount}</span>
                        <span className="text-gray-400 small ms-1">items</span>
                      </div>
                      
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
            ))}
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