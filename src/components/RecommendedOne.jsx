"use client";

import React, { useMemo, useState, useCallback } from "react";
import ProductTabSection from "./ProductTabSection";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";

const toNumber = (v, fb = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fb; };

const mapExclusive = (product) => {
  const regular = toNumber(product?.regular_price, 0);
  const display = toNumber(product?.display_price ?? product?.selling_price ?? product?.regular_price, 0);
  return {
    id: `exclusive-${product.id}`,
    exclusive_id: product.id,
    is_exclusive: true,
    is_variable: Boolean(product?.is_variable),
    product_images: Array.isArray(product?.product_images) ? product.product_images : [],
    name: product?.name || "Exclusive Product",
    images: [{ image: product?.thumbnail || product?.image_url || product?.image || "/assets/images/thumbs/product-two-img1.png", alt_text: product?.name || "" }],
    store: { id: "rokomari", name: "RAKAMARI" },
    subcategories: [],
    rating: toNumber(product?.rating, 0),
    reviews: 0,
    review_count: 0,
    default_variant: {
      id: null,
      name: product?.is_variable ? "Select Variant" : "Default",
      price: regular || display,
      final_price: display || regular,
      discount: regular > 0 && display > 0 && display < regular ? regular - display : 0,
      stock: toNumber(product?.qty, 0),
    },
    display_price: display,
    regular_price: regular,
    selling_price: toNumber(product?.selling_price, display),
    categories: [],
  };
};

const RecommendedOne = ({ data = [], exclusiveCategories = [], exclusiveProducts = [] }) => {
  const [exclusiveCatProducts, setExclusiveCatProducts] = useState(null); // null = not yet fetched
  const [loadingExclusive, setLoadingExclusive] = useState(false);
  const [activeCatId, setActiveCatId] = useState("all");

  const subcategories = useMemo(() => {
    const subs = [];
    data.forEach((product) => {
      product.subcategories?.forEach((sub) => {
        if (sub && !subs.find((s) => s.id === sub.id)) subs.push(sub);
      });
    });
    exclusiveCategories.forEach((cat) => {
      const linkId = `exclusive-${cat.droploo_id}`;
      if (cat && !subs.find((s) => s.id === linkId)) {
        subs.push({ id: linkId, name: cat.name, isExclusive: true, droploo_id: cat.droploo_id });
      }
    });
    return subs;
  }, [data, exclusiveCategories]);

  const productsWithCategories = useMemo(() => data.map((p) => ({ ...p, categories: p.subcategories || [] })), [data]);

  const handleTabChange = useCallback(async (catId) => {
    setActiveCatId(catId);
    if (!String(catId).startsWith("exclusive-")) return;

    // Extract droploo_id from catId e.g. "exclusive-123" → 123
    const droplooId = catId.replace("exclusive-", "");
    setLoadingExclusive(true);
    setExclusiveCatProducts(null);
    try {
      const res = await fetch(
        `${BASE_URL}/api/v1.0/customers/exclusive/?category=${droplooId}&page=1&page_size=24`,
        { cache: "no-store" }
      );
      const json = await res.json();
      const results = json?.data?.results || json?.results || [];
      setExclusiveCatProducts(results.length > 0 ? results.map(mapExclusive) : exclusiveProducts);
    } catch {
      setExclusiveCatProducts(exclusiveProducts);
    } finally {
      setLoadingExclusive(false);
    }
  }, [exclusiveProducts]);

  // Compute what to show based on activeCatId
  const displayProducts = useMemo(() => {
    if (activeCatId === "all") return productsWithCategories;
    if (String(activeCatId).startsWith("exclusive-")) {
      return exclusiveCatProducts ?? [];
    }
    return productsWithCategories.filter((product) => {
      if (Array.isArray(product.categories)) return product.categories.some((c) => c.id === activeCatId);
      if (product.subcategory_id) return product.subcategory_id === activeCatId;
      return false;
    });
  }, [activeCatId, productsWithCategories, exclusiveCatProducts]);

  return (
    <ProductTabSection
      sectionTitle="Recommended for you"
      categories={subcategories}
      data={displayProducts}
      activeCatId={activeCatId}
      onTabChange={handleTabChange}
      isLoading={loadingExclusive}
      tabClassName="common-tab nav-pills"
    />
  );
};

export default RecommendedOne;
