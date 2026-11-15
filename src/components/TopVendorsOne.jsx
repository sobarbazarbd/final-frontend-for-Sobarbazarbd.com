"use client";
import OptimizedImage from "./OptimizedImage";
import React from "react";
import Link from "next/link";
import Slider from "react-slick";

function NextArrow({ className, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${className} slick-next slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
      aria-label="Next shops"
    >
      <i className="ph ph-caret-right" />
    </button>
  );
}

function PrevArrow({ className, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${className} slick-prev slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
      aria-label="Previous shops"
    >
      <i className="ph ph-caret-left" />
    </button>
  );
}

const TopVendorsOne = ({ data }) => {
  const rokomariStore = {
    id: "rokomari",
    name: "RAKAMARI",
    logo: "/assets/images/thumbs/rokomari-logo.png",
    isExclusive: true,
  };

  const apiVendors = Array.isArray(data) ? data : [];
  const pinnedStoreId = "23";
  const pinnedVendor = apiVendors.find(
    (vendor) => String(vendor?.id || "") === pinnedStoreId
  );
  const orderedApiVendors = pinnedVendor
    ? [
        pinnedVendor,
        ...apiVendors.filter((vendor) => String(vendor?.id || "") !== pinnedStoreId),
      ]
    : apiVendors;

  const hasRakamariFromApi = orderedApiVendors.some(
    (vendor) =>
      String(vendor?.id || "").toLowerCase() === "rokomari" ||
      String(vendor?.name || "").trim().toLowerCase() === "rakamari"
  );

  const middleIndex = Math.floor(orderedApiVendors.length / 2);
  const vendors = hasRakamariFromApi
    ? orderedApiVendors
    : [
        ...orderedApiVendors.slice(0, middleIndex),
        rokomariStore,
        ...orderedApiVendors.slice(middleIndex),
      ];

  const getVendorImages = (vendor, limit = 5) => {
    const fallbackImages = vendor.isExclusive
      ? [
          "/assets/images/thumbs/rakamari/cat-1.png",
          "/assets/images/thumbs/rakamari/cat-2.png",
          "/assets/images/thumbs/rakamari/cat-3.png",
          "/assets/images/thumbs/rakamari/cat-4.png",
          "/assets/images/thumbs/rakamari/cat-5.png",
          "/assets/images/thumbs/rakamari/cat-6.png",
          "/assets/images/thumbs/rakamari/cat-7.png",
        ]
      : [
          "/assets/images/thumbs/vendor-img1.png",
          "/assets/images/thumbs/vendor-img2.png",
          "/assets/images/thumbs/vendor-img3.png",
          "/assets/images/thumbs/vendor-img4.png",
          "/assets/images/thumbs/vendor-img5.png",
        ];

    const showcaseImages =
      !vendor.isExclusive &&
      Array.isArray(vendor.showcase_images) &&
      vendor.showcase_images.length > 0
        ? vendor.showcase_images.map((img) => img.image).filter(Boolean)
        : fallbackImages;

    return showcaseImages.slice(0, limit);
  };

  const sliderSettings = {
    dots: false,
    arrows: vendors.length > 4,
    infinite: vendors.length > 4,
    speed: 650,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: vendors.length > 4,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1399, settings: { slidesToShow: 3 } },
      { breakpoint: 991, settings: { slidesToShow: 2 } },
      { breakpoint: 575, settings: { slidesToShow: 1 } },
    ],
  };

  const mobileSliderSettings = {
    dots: false,
    arrows: false,
    infinite: vendors.length > 3,
    speed: 550,
    slidesToShow: 3,
    slidesToScroll: 1,
    swipeToSlide: true,
    autoplay: vendors.length > 3,
    autoplaySpeed: 3800,
    pauseOnHover: true,
  };

  return (
    <section className="top-vendors py-80">
      <div className="container container-lg">
        {/* Section Header */}
        <div className="section-heading">
          <div className="flex-between flex-wrap gap-8">
            <h5 className="mb-0">Weekly Top Shop</h5>
            <Link
              href="/vendor"
              className="text-sm fw-medium text-gray-700 hover-text-main-600 hover-text-decoration-underline"
            >
              All Vendors
            </Link>
          </div>
        </div>

        {/* ===== MOBILE LAYOUT (< 576px) ===== */}
        <div className="d-sm-none top-vendors-mobile">
          <Slider className="top-vendors-mobile-slider" {...mobileSliderSettings}>
            {vendors.map((vendor) => (
              <div key={vendor.id} className="top-vendors-mobile__slide">
                <Link
                  href={vendor.isExclusive ? "/rokomari" : `/shop?store=${vendor.id}`}
                  className="top-vendors-mobile__card"
                >
                  <div className="top-vendors-mobile__media">
                    <div className="top-vendors-mobile__media-grid">
                      {getVendorImages(vendor, 3).map((src, i) => (
                        <span key={i} className="top-vendors-mobile__media-item">
                          <OptimizedImage src={src} alt="" />
                        </span>
                      ))}
                    </div>
                    <span
                      className={`top-vendors-mobile__logo-wrap ${vendor.isExclusive ? "top-vendors-mobile__logo-wrap--exclusive" : ""}`}
                    >
                      <OptimizedImage
                        src={vendor.logo || "/assets/images/thumbs/vendor-logo2.png"}
                        alt={vendor.name}
                        className="top-vendors-mobile__logo-img"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/assets/images/thumbs/vendor-logo2.png";
                        }}
                      />
                    </span>
                  </div>

                  <div className="top-vendors-mobile__body">
                    <p className="top-vendors-mobile__name">{vendor.name}</p>
                    <span className="top-vendors-mobile__cta">
                      {vendor.isExclusive ? "Exclusive" : "Visit Store"}
                      <i className="ph ph-arrow-right" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </Slider>

          <style jsx>{`
            .top-vendors-mobile {
              margin: 0 -4px;
            }

            :global(.top-vendors-mobile-slider .slick-list) {
              padding: 8px 0 18px;
              overflow: hidden;
            }

            :global(.top-vendors-mobile-slider .slick-track) {
              display: flex !important;
              align-items: stretch;
            }

            :global(.top-vendors-mobile-slider .slick-slide) {
              height: auto;
            }

            :global(.top-vendors-mobile-slider .slick-slide > div) {
              height: 100%;
            }

            .top-vendors-mobile__slide {
              height: 100%;
              padding: 0 4px;
            }

            .top-vendors-mobile__card {
              display: block;
              height: 172px;
              text-decoration: none !important;
              padding: 6px;
              background: #f7faec;
              border-radius: 16px;
              border: 1px solid #e1edcf;
              box-shadow: 0 8px 22px rgba(20, 38, 24, 0.09);
              transition: transform 0.2s ease, box-shadow 0.2s ease;
              -webkit-tap-highlight-color: transparent;
              overflow: hidden;
            }
            .top-vendors-mobile__card:active {
              transform: scale(0.97);
              box-shadow: 0 2px 8px rgba(20, 38, 24, 0.1);
            }

            .top-vendors-mobile__media {
              position: relative;
              height: 76px;
              border-radius: 12px;
              overflow: visible;
              background: #eef5df;
            }

            .top-vendors-mobile__media-grid {
              display: grid;
              grid-template-columns: 1.35fr 1fr;
              grid-template-rows: repeat(2, 1fr);
              gap: 3px;
              height: 100%;
              overflow: hidden;
              border-radius: 12px;
            }

            .top-vendors-mobile__media-item {
              display: block;
              min-width: 0;
              overflow: hidden;
              background: #fff;
            }

            .top-vendors-mobile__media-item:first-child {
              grid-row: 1 / 3;
            }

            .top-vendors-mobile__media-item img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              display: block;
            }

            .top-vendors-mobile__logo-wrap {
              position: absolute;
              left: 7px;
              bottom: -16px;
              width: 40px;
              height: 40px;
              border-radius: 50%;
              overflow: hidden;
              background: #fff;
              border: 2px solid #fff;
              box-shadow: 0 5px 14px rgba(10, 33, 18, 0.18);
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
            }
            .top-vendors-mobile__logo-wrap--exclusive {
              border-color: #fbbf24;
              box-shadow: 0 2px 10px rgba(251, 191, 36, 0.3);
              background: linear-gradient(135deg, #fffbeb, #fef3c7);
            }

            .top-vendors-mobile__logo-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }

            .top-vendors-mobile__body {
              padding: 19px 2px 0;
            }

            .top-vendors-mobile__name {
              font-size: 12px;
              font-weight: 800;
              color: #101532;
              text-align: left;
              line-height: 1.25;
              margin: 0 0 8px;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
              width: 100%;
              min-height: 30px;
            }

            .top-vendors-mobile__cta {
              display: inline-flex;
              align-items: center;
              justify-content: space-between;
              width: 100%;
              min-height: 28px;
              padding: 6px 8px;
              border-radius: 999px;
              background: #eaf9ef;
              color: #12904d;
              border: 1px solid #b7ecc9;
              font-size: 10px;
              font-weight: 800;
              line-height: 1;
              white-space: nowrap;
            }

            @media (max-width: 360px) {
              .top-vendors-mobile__card {
                padding-left: 5px;
                padding-right: 5px;
                height: 166px;
              }
              .top-vendors-mobile__media {
                height: 72px;
              }
              .top-vendors-mobile__name {
                font-size: 11px;
              }
              .top-vendors-mobile__cta {
                padding-left: 7px;
                padding-right: 7px;
                font-size: 9px;
              }
            }
          `}</style>
        </div>

        {/* ===== DESKTOP LAYOUT (>= 576px) — unchanged ===== */}
        <div className="d-none d-sm-block">
          <div className="top-vendors-slider arrow-style-two">
            <Slider {...sliderSettings}>
            {vendors.map((vendor) => (
              <div key={vendor.id} className="px-8 pb-8">
                <Link
                  href={vendor.isExclusive ? "/rokomari" : `/shop?store=${vendor.id}`}
                  className="vendor-card-link h-100"
                >
                  <div className="vendor-card text-center px-16 pb-24 cursor-pointer h-100">
                    <div className="position-relative">
                      <div
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: "50%",
                          overflow: "hidden",
                          border: "2px solid #f0f0f0",
                          backgroundColor: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          margin: "12px auto",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                        }}
                      >
                        <OptimizedImage
                          src={vendor.logo || "/assets/images/thumbs/vendor-logo2.png"}
                          alt={vendor.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "/assets/images/thumbs/vendor-logo2.png";
                          }}
                        />
                      </div>
                      <h6 className="title mt-8">
                        {vendor.name}
                        {vendor.isExclusive && (
                          <span className="badge bg-danger-600 text-white text-10 ms-8 rounded-pill px-8 py-2">
                            Exclusive
                          </span>
                        )}
                      </h6>
                      <span className="text-heading text-sm d-block">
                        {vendor.isExclusive ? "Fast Delivery" : "Delivery by 6:15am"}
                      </span>
                    </div>
                    <div className="vendor-card__list mt-22 flex-center flex-wrap gap-8">
                      {getVendorImages(vendor, vendor.isExclusive ? 7 : 5).map((src, i) => (
                        <div
                          key={i}
                          className="vendor-card__item bg-white rounded-circle flex-center"
                        >
                          <OptimizedImage src={src} alt="" />
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
            </Slider>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TopVendorsOne;
