"use client";

import React, { useEffect, useState, memo } from "react";
import Link from "next/link";

// Helper to get countdown for a given end date or fallback to start_date + 24h
function getCountdownTo(startDate, endDate) {
  let end;
  if (endDate) {
    end = new Date(endDate);
  } else if (startDate) {
    end = new Date(new Date(startDate).getTime() + 24 * 60 * 60 * 1000);
  } else {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const now = new Date();
  let diff = Math.max(0, end - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);
  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * (1000 * 60);
  const seconds = Math.floor(diff / 1000);
  return { days, hours, minutes, seconds };
}

// Isolated countdown component — only this re-renders every second, not the whole page
const CountdownTimer = memo(function CountdownTimer({ startDate, endDate }) {
  const [timeLeft, setTimeLeft] = useState(() => getCountdownTo(startDate, endDate));

  useEffect(() => {
    if (!endDate && !startDate) return;
    const interval = setInterval(() => {
      setTimeLeft(getCountdownTo(startDate, endDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [startDate, endDate]);

  return (
    <div className="countdown mt-4">
      <ul className="countdown-list style-four flex-center flex-wrap">
        {["days", "hours", "minutes", "seconds"].map((unit) => (
          <li
            key={unit}
            className="countdown-list__item flex-align flex-column text-sm fw-medium text-white rounded-circle bg-neutral-600 w-56 h-56"
          >
            {timeLeft[unit]} <br />
            {unit.charAt(0).toUpperCase() + unit.slice(1, -1)}
          </li>
        ))}
      </ul>
    </div>
  );
});

const PopularProductsOne = ({ section, categories = [] }) => {
  const featuredOffer = section?.banner_items?.[0];

  // Limit categories & subcategories
  const limitedCategories = categories.slice(0, 8).map((cat) => ({
    ...cat,
    subcategories: (cat.subcategories || []).slice(0, 4),
  }));

  return (
    <section className="popular-products pt-80">
      <div className="container container-lg">
        <div className="border border-gray-100 p-24 rounded-16">
          {/* Section Heading */}
          <div className="section-heading mb-24">
            <div className="flex-between flex-wrap gap-8">
              <h5 className="mb-0">Popular Categories</h5>
              <div className="flex-align gap-16">
                <Link
                  href="/shop"
                  className="text-sm fw-medium text-gray-700 hover-text-main-600 hover-text-decoration-underline"
                >
                  View All
                </Link>
              </div>
            </div>
          </div>

          {/* Featured Offer */}
          <div className="popular-products-box rounded-16 overflow-hidden flex-between position-relative z-1 mb-24">
            <img
              src={featuredOffer?.image || "/assets/images/bg/expensive-offer-bg.png"}
              alt={featuredOffer?.title || ""}
              className="position-absolute inset-block-start-0 w-100 h-100 z-n1"
            />
            <div className="d-lg-block d-none ps-32">
              <img src="/assets/images/thumbs/expensive-offer1.png" alt="" />
            </div>
            <div className="popular-products-box__content px-sm-4 d-block w-100 text-center py-20">
              <div className="flex-align gap-16 justify-content-center">
                <h6 className="mb-0">{featuredOffer?.title || "Exclusive Offer"}</h6>
              </div>
              {featuredOffer?.end_date && (
                <CountdownTimer startDate={featuredOffer.start_date} endDate={featuredOffer.end_date} />
              )}
              <Link
                href={featuredOffer?.link_url || "/shop"}
                target={featuredOffer?.link_target || "_self"}
                className="btn btn-main d-inline-flex align-items-center rounded-pill gap-8 mt-24"
              >
                {featuredOffer?.button_text || "Shop Now"}
                <span className="icon text-xl d-flex">
                  <i className="ph ph-arrow-right" />
                </span>
              </Link>
            </div>
            <div className="d-lg-block d-none">
              <img src="/assets/images/thumbs/expensive-offer2.png" alt="" />
            </div>
          </div>

          {/* Dynamic Category Grid */}
          <div className="row gy-4 popular-cat-grid">
            {limitedCategories.map((category) => (
              <div key={category.id} className="col-12 col-sm-6 col-xl-4 col-xxl-3">
                <div className="popular-cat-card h-100 d-flex gap-12 p-12 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                  <div className="popular-cat-card__thumb flex-center rounded-8 bg-gray-50 flex-shrink-0">
                    <img
                      src={category.image || "/assets/images/thumbs/brand-three-img9.png"}
                      alt={category.name}
                      loading="lazy"
                      className="object-contain"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/assets/images/thumbs/brand-three-img9.png";
                      }}
                    />
                  </div>
                  <div className="popular-cat-card__content flex-grow-1" style={{ minWidth: 0 }}>
                    <h6 className="title fw-semibold mb-8 text-truncate">
                      <Link href={`/shop?category=${category.id}`} className="link text-gray-900 hover-text-main-600">
                        {category.name}
                      </Link>
                    </h6>

                    {/* Subcategories */}
                    <ul className="list-unstyled text-gray-600 mb-8 popular-cat-card__sublist">
                      {category.subcategories.map((sub) => (
                        <li key={sub.id} className="mb-2 text-truncate">
                          <Link
                            href={`/shop?supplier_product__subcategories=${sub.id}`}
                            className="hover-text-main-600 text-gray-600"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/shop?category=${category.id}`}
                      className="text-tertiary-600 d-inline-flex align-items-center gap-4 mt-4 fw-medium popular-cat-card__viewall"
                    >
                      View All <i className="ph ph-arrow-right d-flex" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <style jsx>{`
            .popular-cat-card__thumb {
              width: 96px;
              height: 96px;
              padding: 10px;
            }
            .popular-cat-card__thumb img {
              width: 100%;
              height: 100%;
              object-fit: contain;
            }
            .popular-cat-card__sublist {
              font-size: 13px;
              line-height: 1.6;
            }
            .popular-cat-card__sublist li {
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              max-width: 100%;
            }
            .popular-cat-card .title {
              font-size: 15px;
              line-height: 1.3;
            }
            .popular-cat-card__viewall {
              font-size: 13px;
            }
            @media (max-width: 575.98px) {
              .popular-cat-card__thumb {
                width: 84px;
                height: 84px;
                padding: 8px;
              }
              .popular-cat-card__sublist {
                font-size: 12.5px;
                line-height: 1.55;
              }
              .popular-cat-card .title {
                font-size: 14.5px;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
};

export default PopularProductsOne;