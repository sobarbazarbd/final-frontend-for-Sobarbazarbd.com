"use client";
import OptimizedImage from "./OptimizedImage";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import { trackAddToCart } from "@/lib/metaPixel";
import { pushAddToCart } from "@/lib/dataLayer";
import { getProductUrl } from "@/lib/product-url";
import { formatMoney } from "@/lib/money";

// Helper for countdown
function getCountdownTo(startDate, endDate) {
  let end;
  if (endDate) {
    end = new Date(endDate);
  } else if (startDate) {
    end = new Date(new Date(startDate).getTime() + 24 * 60 * 60 * 1000);
  } else {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const now = new Date();
  if (!Number.isFinite(end.getTime()) || end <= now) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  let diff = Math.max(0, end - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);
  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * (1000 * 60);
  const seconds = Math.floor(diff / 1000);
  return { days, hours, minutes, seconds, expired: false };
}

// Banner links come from admin/API data. Never send customers to a
// localhost or private-network address that was saved by mistake.
function safeBannerHref(url) {
  if (!url) return "/shop";
  try {
    const parsed = new URL(url, "https://www.sobarbazarbd.com");
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "/shop";
    }
    const host = parsed.hostname.toLowerCase();
    const isPrivateIp =
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host);
    if (host === "localhost" || host.endsWith(".localhost") || isPrivateIp) {
      return "/shop";
    }
    return url;
  } catch {
    return "/shop";
  }
}

function firstPositivePrice(values) {
  for (const value of values) {
    const amount = Number(value);
    if (Number.isFinite(amount) && amount > 0) return amount;
  }
  return 0;
}

const BestSellsOne = ({ section, data = [] }) => {
  // Maintain countdowns for each product
  const [countdowns, setCountdowns] = useState({});
  const [addingId, setAddingId] = useState(null);
  const { addToCart, addDropshippingToCart } = useCart();

  useEffect(() => {
    function updateCountdowns() {
      const newCountdowns = {};
      data.forEach((product) => {
        newCountdowns[product.id] = getCountdownTo(
          product.start_date,
          product.end_date
        );
      });
      setCountdowns(newCountdowns);
    }
    updateCountdowns();
    const interval = setInterval(updateCountdowns, 1000);
    return () => clearInterval(interval);
  }, [data]);

  const handleAddToCart = async (product) => {
    if (addingId) return;
    setAddingId(product.id);

    try {
      const productPrice = firstPositivePrice([
        product?.default_variant?.final_price,
        product?.default_variant?.price,
        product?.display_price,
        product?.selling_price,
        product?.price,
        product?.regular_price,
      ]);
      if (productPrice <= 0) {
        toast.error("Price is not available for this product yet.");
        return;
      }

      const isExclusive = Boolean(product?.is_exclusive);
      
      if (isExclusive) {
        // Handle exclusive/dropshipping product
        const exclusiveId = Number(
          product?.exclusive_id ??
            product?.exclusive_product_id ??
            String(product?.id || "").replace("exclusive-", "")
        );
        
        if (!Number.isFinite(exclusiveId) || exclusiveId <= 0) {
          toast.error("Invalid exclusive product ID");
          console.error("Invalid exclusive ID:", exclusiveId);
          return;
        }

        await addDropshippingToCart(exclusiveId, 1);
        toast.success(`${product.name} added to cart!`);
      } else {
        // Handle regular product
        const variantId = product?.default_variant?.id;

        if (!variantId) {
          toast.error("No variant available for this product");
          console.error("No variant ID found:", product);
          return;
        }

        await addToCart(variantId, 1);
        trackAddToCart({
          product,
          variant: product.default_variant,
          contentName: product.name,
          value: product.default_variant?.final_price || product.default_variant?.price || 0,
          quantity: 1,
        });
        pushAddToCart({
          id: product.id,
          name: product.name,
          price: product.default_variant?.final_price || product.default_variant?.price || 0,
          quantity: 1,
          category: product?.category?.name || "",
        });
        toast.success(`${product.name} added to cart!`);
      }
    } catch (error) {
      console.error("BestSells - Add to cart error:", error);
      toast.error(error?.message || "Failed to add product to cart");
    } finally {
      setAddingId(null);
    }
  };

  return (
    <section className='best sells pb-80'>
      <div className='container container-lg'>
        <div className='section-heading'>
          <div className='flex-between flex-wrap gap-8'>
            <h5 className='mb-0'>Daily Best Sells</h5>
          </div>
        </div>
        <div className='row g-12'>
          <div className='col-xxl-8'>
            <div className='row gy-4'>
              {data && data.length > 0 ? (
                data.slice(0, 4).map((product, idx) => {
                  const countdown = countdowns[product.id] || {
                    hours: 0,
                    minutes: 0,
                    seconds: 0,
                    expired: true,
                  };
                  const imageUrl =
                    product.images?.[0]?.image ||
                    "/assets/images/thumbs/best-sell" + (idx + 1) + ".png";
                  const price = firstPositivePrice([
                    product.default_variant?.final_price,
                    product.default_variant?.price,
                    product.display_price,
                    product.selling_price,
                    product.price,
                    product.regular_price,
                  ]);
                  const originalPrice = firstPositivePrice([
                    product.default_variant?.price,
                    product.regular_price,
                  ]);
                  const hasValidPrice = price > 0;
                  const hasDiscount = hasValidPrice && originalPrice > price;
                  const ratingValue = Number(product.rating);
                  const hasRating =
                    Number.isFinite(ratingValue) && ratingValue > 0;
                  const reviews = product.reviews ?? product.review_count;
                  const hasReviews =
                    reviews !== null &&
                    reviews !== undefined &&
                    reviews !== "" &&
                    Number(reviews) !== 0;
                  const storeName = product.store?.name || null;
                  const discountPercent = hasDiscount
                    ? Math.round(((originalPrice - price) / originalPrice) * 100)
                    : 0;
                  const badgeText =
                    product.badge ||
                    (discountPercent > 0 ? `-${discountPercent}% Off` : null);
                  const badgeClass = "bg-danger-600";
                  const sold = product.sold ?? null;
                  const hasSold =
                    sold !== null && sold !== "" && Number(sold) !== 0;
                  const progressValue = Number(product.progress);
                  const hasProgress =
                    Number.isFinite(progressValue) && progressValue > 0;
                  const progress = hasProgress
                    ? Math.min(100, progressValue)
                    : 0;
                  const isExclusive = Boolean(product?.is_exclusive);
                  const exclusiveId = Number(
                    product?.exclusive_id ??
                      product?.exclusive_product_id ??
                      String(product?.id || "").replace("exclusive-", "")
                  );
                  const detailUrl =
                    isExclusive && Number.isFinite(exclusiveId) && exclusiveId > 0
                      ? `/exclusive/${exclusiveId}`
                      : getProductUrl(product);

                  return (
                    <div className='col-md-6' key={product.id}>
                      <div className='product-card style-two h-100 p-8 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 flex-align gap-16'>
                        <div>
                          {badgeText && (
                            <span
                              className={`product-card__badge product-card__discount-badge ${badgeClass} px-8 py-4 text-sm text-white`}
                            >
                              {badgeText}
                            </span>
                          )}
                          <Link
                            href={detailUrl}
                            className='product-card__thumb flex-center'
                          >
                            <OptimizedImage src={imageUrl} alt={product.name} />
                          </Link>
                          {!countdown.expired && (
                          <div className='countdown' id={`countdown${product.id}`}>
                            <ul className='countdown-list style-three flex-align flex-wrap'>
                              <li className='countdown-list__item text-heading flex-align gap-4 text-sm fw-medium'>
                                <span className='hours' />
                                {countdown.hours} Hours
                              </li>
                              <li className='countdown-list__item text-heading flex-align gap-4 text-sm fw-medium'>
                                <span className='minutes' />
                                {countdown.minutes} Min
                              </li>
                              <li className='countdown-list__item text-heading flex-align gap-4 text-sm fw-medium'>
                                <span className='seconds' />
                                {countdown.seconds} Sec
                              </li>
                            </ul>
                          </div>
                          )}
                        </div>
                        <div className='product-card__content'>
                          <div className='product-card__price mb-16'>
                            {hasDiscount && (
                              <span className='text-gray-400 text-md fw-semibold text-decoration-line-through'>
                                ৳{formatMoney(originalPrice)}{" "}
                              </span>
                            )}
                            {hasValidPrice ? (
                              <span className='text-heading text-md fw-semibold '>
                                ৳{formatMoney(price)}{" "}
                                <span className='text-gray-500 fw-normal'>/Qty</span>{" "}
                              </span>
                            ) : (
                              <span className='text-gray-500 text-md fw-semibold'>
                                Price unavailable
                              </span>
                            )}
                          </div>
                          {(hasRating || hasReviews) && (
                            <div className='flex-align gap-6'>
                              {hasRating && (
                                <>
                                  <span className='text-xs fw-bold text-gray-600'>
                                    {ratingValue}
                                  </span>
                                  <span className='text-15 fw-bold text-warning-600 d-flex'>
                                    <i className='ph-fill ph-star' />
                                  </span>
                                </>
                              )}
                              {hasReviews && (
                                <span className='text-xs fw-bold text-gray-600'>
                                  ({reviews})
                                </span>
                              )}
                            </div>
                          )}
                          <h6 className='title text-lg fw-semibold mt-12 mb-8'>
                            <Link
                              href={detailUrl}
                              className='link text-line-2'
                            >
                              {product.name}
                            </Link>
                          </h6>
                          {storeName && (
                            <div className='flex-align gap-4'>
                              <span className='text-main-600 text-md d-flex'>
                                <i className='ph-fill ph-storefront' />
                              </span>
                              <span className='text-gray-500 text-xs'>
                                By {storeName}
                              </span>
                            </div>
                          )}
                          {(hasSold || hasProgress) && (
                          <div className='mt-12'>
                            {hasProgress && (
                            <div
                              className='progress w-100  bg-color-three rounded-pill h-4'
                              role='progressbar'
                              aria-label='Basic example'
                              aria-valuenow={progress}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            >
                              <div
                                className='progress-bar bg-main-600 rounded-pill'
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            )}
                            {hasSold && (
                              <span className='text-gray-900 text-xs fw-medium mt-8'>
                                Sold: {sold}
                              </span>
                            )}
                          </div>
                          )}
                          <button
                            onClick={() => handleAddToCart(product)}
                            disabled={addingId === product.id || !hasValidPrice}
                            className='product-card__cart btn bg-main-50 text-main-600 hover-bg-main-600 hover-text-white py-11 px-24 rounded-pill flex-align gap-8 mt-24 w-100 justify-content-center'
                            style={{
                              opacity: addingId === product.id ? 0.7 : hasValidPrice ? 1 : 0.5,
                              cursor: addingId === product.id || !hasValidPrice ? 'not-allowed' : 'pointer'
                            }}
                          >
                            {addingId === product.id ? (
                              <>Adding... <i className='ph ph-spinner' /></>
                            ) : !hasValidPrice ? (
                              <>Unavailable</>
                            ) : (
                              <>Add To Cart <i className='ph ph-shopping-cart' /></>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className='text-center w-100 py-5 text-gray-500'>
                  No best selling products available.
                </div>
              )}
            </div>
          </div>
          {section?.banner_items?.[0]?.image && (
            <div className='col-xxl-4'>
              <div className='rounded-16 border border-gray-100 overflow-hidden h-100 bg-white'>
                <a href={safeBannerHref(section.banner_items[0].link_url)}
                  target={section.banner_items[0].link_target || "_self"}
                  rel={section.banner_items[0].link_target === "_blank" ? "noopener noreferrer" : undefined}
                  className='d-block h-100'>
                  <img src={section.banner_items[0].image}
                    alt={section.banner_items[0].title || section.title || "Special Snacks"}
                    loading="lazy"
                    style={{ display: "block", width: "100%", height: "auto" }} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BestSellsOne;
