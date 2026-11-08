"use client";

import React from "react";
import Link from "next/link";
import Slider from "react-slick";
import { getProductUrl } from "@/lib/product-url";

const fallbackProducts = [
  {
    id: "flash-fallback-1",
    name: "Smart Sports Watch with Ring Touch Display",
    images: [{ image: "/assets/images/thumbs/product-two-img1.png" }],
    store: { name: "Sobarbazarbd" },
    rating: 4.8,
    default_variant: { price: 300, final_price: 196 },
  },
  {
    id: "flash-fallback-2",
    name: "Kitchen Appliance Mega Deal",
    images: [{ image: "/assets/images/thumbs/product-two-img2.png" }],
    store: { name: "Sobarbazarbd" },
    rating: 4.7,
    default_variant: { price: 1250, final_price: 890 },
  },
];

function SampleNextArrow(props) {
  const { className, onClick } = props;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${className} slick-next slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
    >
      <i className="ph ph-caret-right" />
    </button>
  );
}

function SamplePrevArrow(props) {
  const { className, onClick } = props;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${className} slick-prev slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
    >
      <i className="ph ph-caret-left" />
    </button>
  );
}

const getDetailUrl = (product) => {
  const isExclusive = Boolean(product?.is_exclusive);
  const exclusiveId = Number(
    product?.exclusive_id ??
      product?.exclusive_product_id ??
      String(product?.id || "").replace("exclusive-", "")
  );

  if (isExclusive && Number.isFinite(exclusiveId) && exclusiveId > 0) {
    return `/exclusive/${exclusiveId}`;
  }

  return getProductUrl(product);
};

const getImage = (product) =>
  product?.images?.[0]?.image ||
  product?.image_url ||
  product?.image ||
  "/assets/images/thumbs/product-two-img1.png";

const getPrice = (product) => {
  const variant = product?.default_variant || {};
  const finalPrice = Number(
    variant.final_price ?? product?.display_price ?? product?.selling_price ?? variant.price ?? 0
  );
  const regularPrice = Number(variant.price ?? product?.regular_price ?? finalPrice);
  const discount =
    regularPrice > finalPrice && finalPrice > 0
      ? Math.round(((regularPrice - finalPrice) / regularPrice) * 100)
      : 0;

  return { finalPrice, regularPrice, discount };
};

const FlashSaleProductCard = ({ product }) => {
  const { finalPrice, regularPrice, discount } = getPrice(product);
  const detailUrl = getDetailUrl(product);
  const rating = Number(product?.rating || 5);

  return (
    <div className="px-8 h-100">
      <div className="flash-sale-product-card product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 bg-white h-100">
        <span className="flash-sale-product-card__badge">
          {discount > 0 ? `-${discount}%` : "Sale"}
        </span>

        <Link href={detailUrl} className="product-card__thumb flex-center">
          <img src={getImage(product)} alt={product?.name || "Flash sale product"} />
        </Link>

        <div className="product-card__content mt-12 w-100">
          <h6 className="title text-lg fw-semibold mt-12 mb-8">
            <Link href={detailUrl} className="link text-line-2">
              {product?.name || "Flash sale product"}
            </Link>
          </h6>

          <div className="flex-align gap-4 mb-10">
            <span className="text-main-600 text-md d-flex">
              <i className="ph-fill ph-storefront" />
            </span>
            <span className="text-gray-500 text-xs">
              By {product?.store?.name || "SobarbazarBD"}
            </span>
          </div>

          <div className="flash-sale-product-card__rating flex-align gap-2 mb-10">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-15 d-flex ${
                  star <= Math.round(rating) ? "text-warning-600" : "text-gray-300"
                }`}
              >
                <i className="ph-fill ph-star" />
              </span>
            ))}
          </div>

          <div className="product-card__price">
            {regularPrice > finalPrice && (
              <span className="text-gray-400 text-md fw-semibold text-decoration-line-through d-block mb-2">
                Tk {regularPrice.toLocaleString("en-US")}
              </span>
            )}
            <span className="text-heading text-md fw-semibold">
              Tk {finalPrice.toLocaleString("en-US")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SobarbazarFlashSale = ({ products = [] }) => {
  const flashProducts = (Array.isArray(products) && products.length > 0
    ? products
    : fallbackProducts
  ).filter(Boolean);

  if (flashProducts.length === 0) return null;

  const settings = {
    dots: false,
    arrows: flashProducts.length > 1,
    infinite: flashProducts.length > 6,
    speed: 900,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: flashProducts.length > 6,
    autoplaySpeed: 2800,
    pauseOnHover: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1599, settings: { slidesToShow: 6 } },
      { breakpoint: 1399, settings: { slidesToShow: 5 } },
      { breakpoint: 1199, settings: { slidesToShow: 4 } },
      { breakpoint: 991, settings: { slidesToShow: 3 } },
      { breakpoint: 575, settings: { slidesToShow: 2 } },
      { breakpoint: 424, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="sobarbazar-flash-sale pt-80">
      <div className="container container-lg">
        <div className="section-heading">
          <div className="flex-between flex-wrap gap-8">
            <div className="flex-align gap-12">
              <span className="flash-sale-heading-icon flex-center rounded-circle">
                <i className="ph-fill ph-lightning" />
              </span>
              <div>
                <span className="text-main-600 text-sm fw-semibold d-block mb-2">
                  Limited Time Deals
                </span>
                <h5 className="mb-0">Flash Sale</h5>
              </div>
            </div>

            <Link
              href="/shop"
              className="text-sm fw-medium text-gray-700 hover-text-main-600 hover-text-decoration-underline"
            >
              View All Deals
            </Link>
          </div>
        </div>

        <div className="sobarbazar-flash-sale__slider arrow-style-two">
          <Slider {...settings}>
            {flashProducts.map((product, index) => (
              <FlashSaleProductCard
                key={`${product?.id || "flash"}-${index}`}
                product={product}
              />
            ))}
          </Slider>
        </div>
      </div>

      <style jsx>{`
        .flash-sale-heading-icon {
          width: 44px;
          height: 44px;
          background: var(--main-50);
          color: var(--main-600);
          font-size: 24px;
        }

        .flash-sale-product-card {
          min-height: 352px;
          overflow: hidden;
        }

        .flash-sale-product-card__badge {
          position: absolute;
          top: 0;
          left: 0;
          z-index: 2;
          padding: 5px 10px;
          border-radius: 16px 0 16px 0;
          background: #ff4d4f;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          line-height: 1;
        }

        .sobarbazar-flash-sale :global(.product-card__thumb) {
          background: #f7faf8;
          border-radius: 12px;
          height: 190px;
        }

        .sobarbazar-flash-sale :global(.product-card__thumb img) {
          width: 100%;
          height: 100%;
          max-width: 100%;
          max-height: 100%;
          object-fit: contain !important;
        }

        .sobarbazar-flash-sale :global(.slick-track) {
          display: flex;
        }

        .sobarbazar-flash-sale :global(.slick-slide) {
          height: auto;
        }

        .sobarbazar-flash-sale :global(.slick-slide > div) {
          height: 100%;
        }

        @media (max-width: 575.98px) {
          .sobarbazar-flash-sale {
            padding-top: 48px;
          }

          .flash-sale-product-card {
            min-height: 330px;
          }

          .sobarbazar-flash-sale :global(.product-card__thumb) {
            height: 170px;
          }
        }
      `}</style>
    </section>
  );
};

export default SobarbazarFlashSale;
