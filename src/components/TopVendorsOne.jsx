"use client";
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
          <div className="top-vendors-mobile__scroll">
            {vendors.map((vendor) => (
              <Link
                key={vendor.id}
                href={vendor.isExclusive ? "/rokomari" : `/shop?store=${vendor.id}`}
                className="top-vendors-mobile__card"
              >
                {/* Logo */}
                <div
                  className={`top-vendors-mobile__logo-wrap ${vendor.isExclusive ? "top-vendors-mobile__logo-wrap--exclusive" : ""}`}
                >
                  <img
                    src={vendor.logo || "/assets/images/thumbs/vendor-logo2.png"}
                    alt={vendor.name}
                    className="top-vendors-mobile__logo-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/assets/images/thumbs/vendor-logo2.png";
                    }}
                  />
                </div>

                {/* Name */}
                <p className="top-vendors-mobile__name">{vendor.name}</p>

                {/* Badge */}
                {vendor.isExclusive ? (
                  <span className="top-vendors-mobile__badge top-vendors-mobile__badge--exclusive">
                    Exclusive
                  </span>
                ) : (
                  <span className="top-vendors-mobile__badge top-vendors-mobile__badge--regular">
                    Top Shop
                  </span>
                )}
              </Link>
            ))}
          </div>

          <style jsx>{`
            .top-vendors-mobile__scroll {
              display: flex;
              gap: 10px;
              overflow-x: auto;
              overflow-y: hidden;
              -webkit-overflow-scrolling: touch;
              scrollbar-width: none;
              padding: 8px 4px 16px;
              margin: 0 -4px;
            }
            .top-vendors-mobile__scroll::-webkit-scrollbar {
              display: none;
            }

            .top-vendors-mobile__card {
              display: flex;
              flex-direction: column;
              align-items: center;
              flex-shrink: 0;
              width: 88px;
              text-decoration: none !important;
              padding: 14px 8px 12px;
              background: #fff;
              border-radius: 18px;
              border: 1.5px solid #f0f2f5;
              box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
              transition: transform 0.2s ease, box-shadow 0.2s ease;
              -webkit-tap-highlight-color: transparent;
            }
            .top-vendors-mobile__card:active {
              transform: scale(0.95);
              box-shadow: 0 1px 6px rgba(0, 0, 0, 0.08);
            }

            .top-vendors-mobile__logo-wrap {
              width: 58px;
              height: 58px;
              border-radius: 50%;
              overflow: hidden;
              background: #f8faf9;
              border: 2.5px solid #e8f0ea;
              box-shadow: 0 2px 8px rgba(41, 158, 96, 0.1);
              display: flex;
              align-items: center;
              justify-content: center;
              margin-bottom: 9px;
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

            .top-vendors-mobile__name {
              font-size: 11px;
              font-weight: 700;
              color: #1f2937;
              text-align: center;
              line-height: 1.3;
              margin: 0 0 6px;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
              width: 100%;
            }

            .top-vendors-mobile__badge {
              font-size: 9px;
              font-weight: 700;
              border-radius: 20px;
              padding: 2px 8px;
              letter-spacing: 0.2px;
              white-space: nowrap;
            }
            .top-vendors-mobile__badge--exclusive {
              background: linear-gradient(135deg, #f59e0b, #d97706);
              color: #fff;
            }
            .top-vendors-mobile__badge--regular {
              background: #f0fdf4;
              color: #16a34a;
              border: 1px solid #bbf7d0;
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
                        <img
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
                      {(vendor.isExclusive
                        ? [
                            "/assets/images/thumbs/rakamari/cat-1.png",
                            "/assets/images/thumbs/rakamari/cat-2.png",
                            "/assets/images/thumbs/rakamari/cat-3.png",
                            "/assets/images/thumbs/rakamari/cat-4.png",
                            "/assets/images/thumbs/rakamari/cat-5.png",
                            "/assets/images/thumbs/rakamari/cat-6.png",
                            "/assets/images/thumbs/rakamari/cat-7.png",
                          ]
                        : vendor.showcase_images && vendor.showcase_images.length > 0
                        ? vendor.showcase_images.map((img) => img.image)
                        : [
                            "/assets/images/thumbs/vendor-img1.png",
                            "/assets/images/thumbs/vendor-img2.png",
                            "/assets/images/thumbs/vendor-img3.png",
                            "/assets/images/thumbs/vendor-img4.png",
                            "/assets/images/thumbs/vendor-img5.png",
                          ]
                      ).map((src, i) => (
                        <div
                          key={i}
                          className="vendor-card__item bg-white rounded-circle flex-center"
                        >
                          <img src={src} alt="" />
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
