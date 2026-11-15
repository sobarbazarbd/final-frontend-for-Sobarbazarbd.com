"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import OptimizedImage from "./OptimizedImage";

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

const HeroSection2 = ({ section, gridSection, sideSection, slideDuration = 5000 }) => {
  const slides = useMemo(
    () =>
      section
        ? (section.banner_items || []).map((item) => ({
            id: item.id,
            image: item.image,
            link: item.link_url || "/shop",
            target: item.link_target || "_self",
            alt: item.title || "Banner",
          }))
        : defaultSlides.map((slide) => ({ ...slide, link: "/shop" })),
    [section]
  );

  const promos = useMemo(
    () =>
      gridSection
        ? (gridSection.banner_items || []).slice(0, 4).map((item) => ({
            id: `promo-${item.id}`,
            image: item.image,
            link: item.link_url || "/shop",
            target: item.link_target || "_self",
            alt: item.title || "Promo",
          }))
        : defaultPromos,
    [gridSection]
  );

  const sideBanner = sideSection ? (sideSection.banner_items?.[0] ? {
    image: sideSection.banner_items[0].image,
    link: sideSection.banner_items[0].link_url || "/shop",
    target: sideSection.banner_items[0].link_target || "_self",
    alt: sideSection.banner_items[0].title,
  } : null) : sideAd;

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => { setActiveIndex(0); }, [slides.length]);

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
                  target={slide.target}
                  rel={slide.target === "_blank" ? "noopener noreferrer" : undefined}
                  className={`hero2__slide ${
                    index === activeIndex ? "is-active" : ""
                  }`}
                  aria-hidden={index !== activeIndex}
                  tabIndex={index === activeIndex ? 0 : -1}
                >
                  <OptimizedImage
                    src={slide.image}
                    width={1200}
                    height={500}
                    sizes="(max-width: 767px) 100vw, 65vw"
                    priority={index === 0}
                    loading={index === 0 ? "eager" : "lazy"}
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
            <div className="hero2__promos" style={promos.length ? { aspectRatio: "1", width: "100%", gridTemplateRows: "repeat(2, minmax(0, 1fr))" } : undefined}>
              {promos.slice(0, 4).map((promo) => (
                <Link
                  key={promo.id}
                  href={promo.link}
                  target={promo.target}
                  rel={promo.target === "_blank" ? "noopener noreferrer" : undefined}
                  className="hero2__promo-card"
                >
                  <OptimizedImage
                    src={promo.image}
                    width={600}
                    height={600}
                    sizes="(max-width: 991px) 50vw, 200px"
                    alt={promo.alt}
                    className="hero2__promo-img"
                  />
                </Link>
              ))}
            </div>

            {sideBanner && <Link href={sideBanner.link} target={sideBanner.target} rel={sideBanner.target === "_blank" ? "noopener noreferrer" : undefined} className="hero2__side-ad" style={{aspectRatio:"780 / 300",flex:"none"}}>
              <OptimizedImage
                src={sideBanner.image}
                width={780}
                height={300}
                sizes="(max-width: 991px) 100vw, 390px"
                alt={sideBanner.alt}
                className="hero2__side-ad-img"
              />
            </Link>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection2;
