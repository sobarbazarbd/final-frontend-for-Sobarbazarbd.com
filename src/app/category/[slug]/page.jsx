import React from "react";
import Breadcrumb from "@/components/Breadcrumb";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import ColorInit from "@/helper/ColorInit";
import FeatureOne from "@/components/FeatureOne";
import SubcategoryGrid from "@/components/SubcategoryGrid";
import CategoryProducts from "@/components/CategoryProducts";

const BASE_URL = "https://api.hetdcl.com";

async function getCategories() {
  try {
    const res = await fetch(
      `${BASE_URL}/api/v1.0/stores/categories/?pagination=0`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data ?? [];
  } catch {
    return [];
  }
}

async function getProducts(categoryId, page = 1, pageSize = 20) {
  try {
    const url = `${BASE_URL}/api/v1.0/customers/products/?supplier_product__subcategories__category=${categoryId}&pagination=1&page_size=${pageSize}&page=${page}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => String(c.id) === slug);
  return {
    title: category
      ? `${category.name} - SobazarBd`
      : "Category - SobazarBd",
    description: category
      ? `Browse ${category.name} subcategories and products`
      : "Browse category products",
  };
}

const CategoryPage = async ({ params }) => {
  const { slug } = await params;
  const categoryId = slug;

  const [categories, productsData] = await Promise.all([
    getCategories(),
    getProducts(categoryId),
  ]);

  const category = categories.find((c) => String(c.id) === categoryId);
  const subcategories = category?.subcategories || [];

  return (
    <>
      <ScrollToTopInit color="#299E60" />
      <ColorInit color={false} />
      <Breadcrumb title={category?.name || "Category"} />

      {/* Subcategory Slider - FeatureOne style */}
      {subcategories.length > 0 && (
        <FeatureOne
          data={subcategories}
          sectionId="categorySubcategories"
        />
      )}

      {/* Subcategory Grid Cards */}
      <SubcategoryGrid
        subcategories={subcategories}
        categoryName={category?.name}
      />

      {/* Products Section */}
      <CategoryProducts
        productsData={productsData}
        categoryId={categoryId}
        categoryName={category?.name || "Category"}
      />
    </>
  );
};

export default CategoryPage;
