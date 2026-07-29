"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const defaultSlides = [
  {
    id: 1,
    image: "/assets/images/thumbs/banner-img1.png",
    link: "/shop",
    alt: "Daily Grocery Order and Get Express Delivery",
  },
  {
    id: 2,
    image: "/assets/images/thumbs/banner-img3.png",
    link: "/shop",
    alt: "Fresh Products Delivered to Your Doorstep",
  },
  {
    id: 3,
    image: "/assets/images/thumbs/banner-img2.png",
    link: "/shop",
    alt: "Best Deals on Fresh Produce",
  },
];

const defaultPromos = [
  {
    id: 1,
    image: "/assets/images/thumbs/banner-three-img1.png",
    link: "/shop",
    alt: "Promo Banner 1",
  },
  {
    id: 2,
    image: "/assets/images/thumbs/banner-three-img2.png",
    link: "/shop",
    alt: "Promo Banner 2",
  },
  {
    id: 3,
    image: "/assets/images/thumbs/banner-three-img3.png",
    link: "/shop",
    alt: "Promo Banner 3",
  },
  {
    id: 4,
    image: "/assets/images/thumbs/banner-two-img.png",
    link: "/shop",
    alt: "Promo Banner 4",
  },
];

const sideAd = {
  image: "/assets/images/thumbs/hero-side-new-arrival.png",
  link: "/shop",
  alt: "New Arrival",
};

const HeroSection2 = ({ section, slideDuration = 5000 }) => {
  const slides = useMemo(
    () =>
      section?.banner_items?.length > 0
        ? section.banner_items.slice(0, 3).map((item) => ({
            id: item.id,
            image: item.image,
            link: "/shop",
            alt: item.title || "Banner",
          }))
        : defaultSlides.map((slide) => ({ ...slide, link: "/shop" })),
    [section]
  );

  const promos = useMemo(
    () =>
      section?.promo_items?.length > 0
        ? section.promo_items.slice(0, 4).map((item) => ({
            id: `promo-${item.id}`,
            image: item.image,
            link: item.link_url || "/shop",
            alt: item.title || "Promo",
          }))
        : defaultPromos,
    [section]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, Math.max(slideDuration, 3500));

    return () => clearInterval(timer);
  }, [slideDuration, slides.length]);

  return (
    <section className="hero2">
      <div className="container container-lg">
        <div className="hero2__wrapper">
          <div className="hero2__slider">
            <div className="hero2__slider-inner">
              {slides.map((slide, index) => (
                <Link
                  key={slide.id}
                  href={slide.link}
                  className={`hero2__slide ${
                    index === activeIndex ? "is-active" : ""
                  }`}
                  aria-hidden={index !== activeIndex}
                  tabIndex={index === activeIndex ? 0 : -1}
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="hero2__slide-img"
                  />
                </Link>
              ))}

              {slides.length > 1 && (
                <div className="hero2__dots" aria-label="Banner slider">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      className={`hero2__dot ${
                        index === activeIndex ? "is-active" : ""
                      }`}
                      aria-label={`Show banner ${index + 1}`}
                      aria-current={index === activeIndex ? "true" : undefined}
                      onClick={() => setActiveIndex(index)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hero2__side">
            <div className="hero2__promos">
              {promos.slice(0, 4).map((promo) => (
                <Link
                  key={promo.id}
                  href={promo.link}
                  className="hero2__promo-card"
                >
                  <img
                    src={promo.image}
                    alt={promo.alt}
                    className="hero2__promo-img"
                  />
                </Link>
              ))}
            </div>

            <Link href={sideAd.link} className="hero2__side-ad">
              <img
                src={sideAd.image}
                alt={sideAd.alt}
                className="hero2__side-ad-img"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection2;
