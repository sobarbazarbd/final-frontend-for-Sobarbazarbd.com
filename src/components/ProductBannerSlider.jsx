"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/money";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const ProductBannerSlider = ({ featuredProducts = [] }) => {
  const { addDropshippingToCart } = useCart();

  // Use first 5 products as featured if provided, otherwise use default
  const displayProducts = featuredProducts.length > 0 
    ? featuredProducts.slice(0, 5)
    : [
        {
          id: 1,
          title: "Premium Quality Books Collection",
          image: "/assets/images/thumbs/product-1.png",
          price: 1200,
          discountPrice: 999,
          discountPercent: 17
        },
        {
          id: 2,
          title: "Electronics & Gadgets Sale",  
          image: "/assets/images/thumbs/product-2.png",
          price: 5000,
          discountPrice: 3999,
          discountPercent: 20
        },
        {
          id: 3,
          title: "Fashion & Clothing Deals",
          image: "/assets/images/thumbs/product-3.png", 
          price: 2500,
          discountPrice: 1999,
          discountPercent: 20
        }
      ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 1500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: true,
    prevArrow: <SamplePrevArrow />,
    nextArrow: <SampleNextArrow />,
    dotsClass: "rokomari-slider-dots",
    fade: true,
    cssEase: 'cubic-bezier(0.87, 0.03, 0.41, 0.9)'
  };

  const handleAddToCart = async (product) => {
    try {
      await addDropshippingToCart({
        productId: product.id,
        droplooImageId: null,
        size: "",
        color: "",
        unitPrice: product.discountPrice || product.display_price || product.selling_price || product.regular_price,
        quantity: 1,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  return (
    <div className="rokomari-banner-slider py-40">
      <div className="container container-lg">
        <div className="banner-slider-wrapper position-relative">
          <Slider {...settings}>
            {displayProducts.map((product) => (
              <div key={product.id} className="rokomari-banner-slide">
                <div className="slide-content position-relative overflow-hidden rounded-24">
                  {/* Background overlay with gradient */}
                  <div className="slide-overlay position-absolute inset-0 z-1"></div>
                  
                  {/* Background pattern */}
                  <div className="slide-pattern position-absolute inset-0 z-0"></div>
                  
                  <div className="row align-items-center h-100 position-relative z-2">
                    <div className="col-lg-6 order-2 order-lg-1">
                      <div className="banner-content text-white p-5">
                        {/* Product badge */}
                        <div className="product-badge mb-3">
                          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-semibold">
                            <i className="ph ph-fire me-2"></i>Featured Product
                          </span>
                        </div>
                        
                        <h2 className="banner-title fw-bold mb-4 text-shadow">
                          {product.title || product.name}
                        </h2>
                        
                        <div className="price-section mb-4">
                          {product.discountPrice ? (
                            <>
                              <div className="price-original text-white-50 text-decoration-line-through mb-1">
                                ৳{formatMoney(product.price)}
                              </div>
                              <div className="d-flex align-items-center gap-3">
                                <span className="price-discounted text-warning fw-bold fs-3">
                                  ৳{formatMoney(product.discountPrice)}
                                </span>
                                <span className="discount-badge bg-danger text-white px-3 py-2 rounded-pill fw-semibold">
                                  {product.discountPercent}% OFF
                                </span>
                              </div>
                            </>
                          ) : (
                            <span className="price-current text-warning fw-bold fs-3">
                              ৳{formatMoney(product.price)}
                            </span>
                          )}
                        </div>
                        
                        <div className="banner-buttons d-flex flex-wrap gap-3">
                          <Link 
                            href={`/product/${product.id}`}
                            className="btn btn-main-gradient rounded-pill px-4 py-3 fw-semibold d-flex align-items-center gap-2"
                          >
                            <i className="ph ph-eye"></i>
                            View Details
                          </Link>
                          <button 
                            onClick={() => handleAddToCart(product)}
                            className="btn btn-outline-light rounded-pill px-4 py-3 fw-semibold d-flex align-items-center gap-2"
                          >
                            <i className="ph ph-shopping-cart"></i>
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-lg-6 order-1 order-lg-2">
                      <div className="banner-image position-relative p-4">
                        <div className="product-image-wrapper">
                          <Image
                            src={product.image || product.thumbnail || "/assets/images/thumbs/product-img1.png"}
                            alt={product.title || product.name}
                            width={400}
                            height={350}
                            className="product-image img-fluid"
                            priority={product.id === displayProducts[0]?.id}
                          />
                          {/* Floating elements */}
                          <div className="floating-elements">
                            <div className="floating-circle floating-circle-1"></div>
                            <div className="floating-circle floating-circle-2"></div>
                            <div className="floating-circle floating-circle-3"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

const SampleNextArrow = ({ className = "", onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`${className} rokomari-slider-arrow rokomari-slider-arrow--next`}
    style={{ display: "block" }}
  >
    <i className="ph ph-caret-right"></i>
  </button>
);

const SamplePrevArrow = ({ className = "", onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`${className} rokomari-slider-arrow rokomari-slider-arrow--prev`}
    style={{ display: "block" }}
  >
    <i className="ph ph-caret-left"></i>
  </button>
);

export default ProductBannerSlider;
