"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Slider from "react-slick";
// slick CSS already imported in globals.scss — no duplicate import needed

const EMPTY_ARRAY = [];
const EMPTY_OBJECT = {};

const FeatureOne = ({
  apiEndpoint = "",
  data = EMPTY_ARRAY,
  exclusiveCategories = EMPTY_ARRAY,
  sectionId = "featureSection",
  showArrows = true,
  sliderConfig = EMPTY_OBJECT,
}) => {
  const [apiCategories, setApiCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const exclusiveFormatted = useMemo(
    () =>
      (Array.isArray(exclusiveCategories) ? exclusiveCategories : EMPTY_ARRAY).map((cat) => ({
        id: `exclusive-${cat.droploo_id}`,
        title: cat.name,
        image: cat.image_url || cat.image || "/assets/images/thumbs/feature-img1.png",
        productCount: "RAKAMARI",
        href: `/rokomari?category=${cat.droploo_id}#all-products`,
      })),
    [exclusiveCategories]
  );

  const propCategories = useMemo(
    () =>
      (Array.isArray(data) ? data : EMPTY_ARRAY).map((item) => ({
        id: item.id,
        title: item.name || item.title || "Category",
        image: item.image || "/assets/images/thumbs/feature-img1.png",
        productCount: `${item.customer_products_count || item.supplier_products_count || 0}+ Products`,
        href: `/shop?supplier_product__subcategories=${item.id}`,
      })),
    [data]
  );

  // Fetch only when apiEndpoint is provided and prop data is empty.
  // This prevents render loops from unstable array references.
  useEffect(() => {
    const shouldFetchFromApi = Boolean(apiEndpoint) && propCategories.length === 0;

    if (!shouldFetchFromApi) {
      setLoading(false);
      setApiCategories((prev) => (prev.length > 0 ? [] : prev));
      return;
    }

    let active = true;

    const fetchCategories = async () => {
      setLoading(true);
      try {
        const res = await fetch(apiEndpoint);
        const apiData = await res.json();
        const normalized = Array.isArray(apiData)
          ? apiData
          : Array.isArray(apiData?.data)
            ? apiData.data
            : EMPTY_ARRAY;
        if (active) {
          setApiCategories(normalized);
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
        if (active) {
          setApiCategories([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      active = false;
    };
  }, [apiEndpoint, propCategories.length]);

  const apiFormatted = useMemo(
    () =>
      apiCategories.map((item) => ({
        id: item.id,
        title: item.name || item.title || "Category",
        image: item.image || "/assets/images/thumbs/feature-img1.png",
        productCount: `${item.customer_products_count || item.supplier_products_count || 0}+ Products`,
        href: `/shop?supplier_product__subcategories=${item.id}`,
      })),
    [apiCategories]
  );

  const categories = useMemo(() => {
    if (propCategories.length > 0) {
      return [...propCategories, ...exclusiveFormatted];
    }
    if (apiEndpoint) {
      return [...apiFormatted, ...exclusiveFormatted];
    }
    return [...exclusiveFormatted];
  }, [propCategories, apiEndpoint, apiFormatted, exclusiveFormatted]);

  // 🔹 Slider settings - Fixed for your template
  const defaultSliderSettings = {
    dots: false,
    infinite: categories.length > 3,
    speed: 4200,
    slidesToShow: 10,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    arrows: showArrows,
    cssEase: "linear",
    pauseOnHover: false,
    pauseOnFocus: false,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1699, settings: { slidesToShow: 9, arrows: showArrows } },
      { breakpoint: 1599, settings: { slidesToShow: 8, arrows: showArrows } },
      { breakpoint: 1399, settings: { slidesToShow: 6, arrows: showArrows } },
      { breakpoint: 1199, settings: { slidesToShow: 5, arrows: showArrows } },
      { breakpoint: 992, settings: { slidesToShow: 4, arrows: false } },
      { breakpoint: 768, settings: { slidesToShow: 3, arrows: false } },
      { breakpoint: 576, settings: { slidesToShow: 3, arrows: false } },
      { breakpoint: 424, settings: { slidesToShow: 3, arrows: false } },
      { breakpoint: 359, settings: { slidesToShow: 3, arrows: false } },
    ],
  };

  const settings = { ...defaultSliderSettings, ...sliderConfig };

  // 🔹 Custom Arrow Component for your template
  const SamplePrevArrow = (props) => {
    const { className, onClick } = props;
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${className} slick-prev slick-arrow flex-center rounded-circle bg-white text-xl hover:bg-main-600 hover:text-white transition-all duration-300 shadow-md`}
        aria-label="Previous"
        style={{ 
          width: '40px', 
          height: '40px', 
          zIndex: 10,
          left: '-20px'
        }}
      >
        <i className="ph ph-caret-left" />
      </button>
    );
  };

  const SampleNextArrow = (props) => {
    const { className, onClick } = props;
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${className} slick-next slick-arrow flex-center rounded-circle bg-white text-xl hover:bg-main-600 hover:text-white transition-all duration-300 shadow-md`}
        aria-label="Next"
        style={{ 
          width: '40px', 
          height: '40px', 
          zIndex: 10,
          right: '-20px'
        }}
      >
        <i className="ph ph-caret-right" />
      </button>
    );
  };

  // Update settings with custom arrows
  if (showArrows) {
    settings.nextArrow = <SampleNextArrow />;
    settings.prevArrow = <SamplePrevArrow />;
  }

  if (loading) {
    return (
      <div className="feature" id={sectionId}>
        <div className="container container-lg">
          <div className="position-relative arrow-center">
            <div className="text-center py-10">
              <div className="spinner-border text-main-600" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="feature" id={sectionId}>
      <div className="container container-lg">
        <div className="position-relative arrow-center">
          <div className="feature-item-wrapper">
            {categories.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500">No categories found</p>
              </div>
            ) : (
              <Slider {...settings}>
                {categories.map((item) => {
                  return (
                    <div key={item.id} className="feature-item text-center px-2">
                      <div className="feature-item__thumb rounded-circle mx-auto">
                        <Link
                          href={item.href || `/shop?supplier_product__subcategories=${item.id}`}
                          className="w-100 h-100 flex-center"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="rounded-circle object-cover w-full h-full"
                            style={{ width: '100px', height: '100px' }}
                            onError={(e) => {
                              e.target.src = "/assets/images/thumbs/feature-img1.png";
                            }}
                          />
                        </Link>
                      </div>
                      <div className="feature-item__content mt-3">
                        <h6 className="feature-item__title text-base md:text-lg font-medium mb-2 line-clamp-1">
                          <Link
                            href={item.href || `/shop?subcategories=${item.id}`}
                            className="feature-item__title-link text-inherit text-xl hover:text-main-600 transition-colors"
                          >
                            {item.title}
                          </Link>
                        </h6>
                        <span className="text-xs md:text-sm text-gray-500">
                          {item.productCount}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </Slider>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureOne;
