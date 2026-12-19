"use client";
import OptimizedImage from "./OptimizedImage";
import { getExclusiveUrl } from "@/lib/exclusive-url";

import Link from "next/link";
import Slider from "react-slick";
import { formatMoney } from "@/lib/money";

const formatPrice = formatMoney;

function SampleNextArrow(props) {
  const { className, onClick } = props;
  return (
    <button
      type="button"
      onClick={onClick}
      className={` ${className} slick-next slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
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

const RakamariProductsHome = ({ products = [] }) => {
  if (!Array.isArray(products) || products.length === 0) return null;

  const settings = {
    dots: false,
    arrows: products.length > 1,
    infinite: products.length > 5,
    speed: 700,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: products.length > 5,
    autoplaySpeed: 3200,
    pauseOnHover: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1399, settings: { slidesToShow: 4 } },
      { breakpoint: 1199, settings: { slidesToShow: 3 } },
      { breakpoint: 767, settings: { slidesToShow: 2 } },
      { breakpoint: 575, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-80 bg-color-three">
      <div className="container container-lg">
        <div className="section-heading">
          <div className="flex-between flex-wrap gap-8">
            <h5 className="mb-0">RAKAMARI Products</h5>
            <Link
              href="/rokomari"
              className="text-sm fw-medium text-gray-700 hover-text-main-600 hover-text-decoration-underline"
            >
              View All
            </Link>
          </div>
        </div>

        <div className="rakamari-products-slider arrow-style-two">
          <Slider {...settings}>
            {products.map((product) => {
              const currentPrice =
                product.display_price || product.selling_price || product.regular_price || 0;
              const hasDiscount =
                product.selling_price &&
                product.regular_price &&
                Number(product.selling_price) < Number(product.regular_price);
              const discountPercent = hasDiscount
                ? Math.round(
                    ((Number(product.regular_price) - Number(product.selling_price)) /
                      Number(product.regular_price)) *
                      100
                  )
                : 0;

              return (
                <div key={product.id} className="px-8">
                  <div className="product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 bg-white">
                    <Link
                      href={getExclusiveUrl(product)}
                      className="product-card__thumb d-block bg-gray-50 position-relative overflow-hidden rounded-8"
                      style={{ height: "170px" }}
                    >
                      <div className="product-card__image-frame w-100 h-100 d-flex align-items-center justify-content-center">
                        <OptimizedImage
                          src={product.image_url || "/assets/images/thumbs/product-two-img1.png"}
                          alt={product.name}
                          className="product-card__product-img"
                          style={{
                            width: "100%",
                            height: "100%",
                            maxWidth: "100%",
                            maxHeight: "100%",
                            objectFit: "contain",
                            objectPosition: "center",
                          }}
                        />
                      </div>
                      {discountPercent > 0 && (
                        <span className="product-card__badge product-card__discount-badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                          -{discountPercent}% Off
                        </span>
                      )}
                    </Link>

                    <div className="product-card__content mt-16">
                      <h6 className="title text-base fw-semibold mb-8">
                        <Link
                          href={getExclusiveUrl(product)}
                          className="link text-gray-900 hover-text-main-600 text-line-2"
                        >
                          {product.name}
                        </Link>
                      </h6>

                      <div className="d-flex align-items-center gap-8 mb-14">
                        <span className="text-heading fw-semibold text-lg">
                          Tk {formatPrice(currentPrice)}
                        </span>
                        {hasDiscount && (
                          <span className="text-gray-400 text-xs text-decoration-line-through">
                            Tk {formatPrice(product.regular_price)}
                          </span>
                        )}
                      </div>

                      <Link
                        href={getExclusiveUrl(product)}
                        className="product-card__cart btn bg-main-50 text-main-600 hover-bg-main-600 hover-text-white py-10 px-16 rounded-pill w-100 text-sm fw-medium"
                      >
                        View Product
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default RakamariProductsHome;
