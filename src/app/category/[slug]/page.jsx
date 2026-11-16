import React from "react";
import Breadcrumb from "@/components/Breadcrumb";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import ColorInit from "@/helper/ColorInit";
import CategoryOthobaSection from "@/components/CategoryOthobaSection";
import { notFound } from "next/navigation";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";

// Keep category pages fast without making the catalogue stale for long.
export const revalidate = 120;

const getFirstParam = (value) => (Array.isArray(value) ? value[0] : value);

async function getCategories() {
  try {
    const res = await fetch(
      `${BASE_URL}/api/v1.0/stores/categories/?pagination=0`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data ?? [];
  } catch {
    return [];
  }
}

async function getProducts({
  categoryId,
  subcategoryId,
  page = 1,
  pageSize = 20,
  ordering,
  filters = {},
}) {
  try {
    const params = new URLSearchParams({
      pagination: "1",
      page_size: String(pageSize),
      page: String(page),
    });

    if (subcategoryId) {
      params.set("supplier_product__subcategories", subcategoryId);
    } else {
      params.set("supplier_product__subcategories__category", categoryId);
    }

    if (ordering) params.set("ordering", ordering);
    for (const key of ['min_price','max_price','min_rating']) {
      if (filters[key]) params.set(key, filters[key]);
    }
    if (filters.brand) params.set('supplier_product__brand_or_company', filters.brand);

    const url = `${BASE_URL}/api/v1.0/customers/products/?${params.toString()}`;
    const res = await fetch(url, { next: { revalidate: 120 } });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params, searchParams }) {
  const { slug } = await params;
  const query = await searchParams;
  const selectedSubcategory = getFirstParam(query?.subcategory);
  const categories = await getCategories();
  const category = categories.find((c) => String(c.id) === slug);
  if (!category) notFound();
  const subcategory = category?.subcategories?.find(
    (item) => String(item.id) === String(selectedSubcategory)
  );
  const title = subcategory?.name || category?.name || "Category";
  const canonical = subcategory
    ? `/category/${slug}?subcategory=${subcategory.id}`
    : `/category/${slug}`;

  return {
    title: `${title} - SobarbazarBD`,
    description:
      subcategory || category
        ? `Browse ${title} products online at SobarbazarBD.`
        : "Browse category products",
    alternates: {
      canonical,
    },
  };
}

const CategoryPage = async ({ params, searchParams }) => {
  const { slug } = await params;
  const query = await searchParams;
  const categoryId = slug;
  const currentPage = query?.page ? parseInt(query.page, 10) : 1;
  const pageSize = 40;
  const selectedSubcategory = query?.subcategory || null;
  const selectedOrdering = query?.ordering || "";

  const [categories, productsData] = await Promise.all([
    getCategories(),
    getProducts({
      categoryId,
      subcategoryId: selectedSubcategory,
      page: currentPage,
      pageSize,
      ordering: selectedOrdering,
      filters: query,
    }),
  ]);

  const category = categories.find((c) => String(c.id) === categoryId);
  if (!category) notFound();
  const subcategories = category?.subcategories || [];
  const activeSubcategory = subcategories.find(
    (item) => String(item.id) === String(selectedSubcategory)
  );
  const categoryTitle = activeSubcategory?.name || category?.name || "Category";

  return (
    <>
      <ScrollToTopInit color="#299E60" />
      <ColorInit color={false} />

        <CategoryOthobaSection
          productsData={productsData}
          categoryId={categoryId}
          categoryName={categoryTitle}
          parentCategoryName={category?.name || categoryTitle}
          subcategories={subcategories}
        currentPage={currentPage}
        pageSize={pageSize}
        selectedSubcategory={selectedSubcategory}
        selectedOrdering={selectedOrdering}
      />
    </>
  );
};

export default CategoryPage;
