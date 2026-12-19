import React from "react";
import Link from "next/link";
import { shoppingGuides } from "@/lib/shopping-guides";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import ColorInit from "@/helper/ColorInit";
import { API_ORIGIN } from "@/lib/api-origin";
import CategoryOthobaSection from "@/components/CategoryOthobaSection";
import { notFound, permanentRedirect } from "next/navigation";
import { getCategoryUrl, parseCategoryId } from "@/lib/category-url";

const BASE_URL = API_ORIGIN;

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
  const categoryId = parseCategoryId(slug);
  const query = await searchParams;
  const selectedSubcategory = getFirstParam(query?.subcategory);
  const categories = await getCategories();
  const category = categories.find((c) => String(c.id) === categoryId);
  if (!category) notFound();
  const subcategory = category?.subcategories?.find(
    (item) => String(item.id) === String(selectedSubcategory)
  );
  const title = subcategory?.name || category?.name || "Category";
  const guide = shoppingGuides.find((item) => item.categoryId === categoryId);
  const canonicalParams = new URLSearchParams();
  if (subcategory) canonicalParams.set("subcategory", subcategory.id);
  const page = Number(getFirstParam(query?.page));
  if (Number.isSafeInteger(page) && page > 1) canonicalParams.set("page", String(page));
  const canonical = `${getCategoryUrl(category)}${canonicalParams.size ? `?${canonicalParams}` : ""}`;
  const hasFilters = ["ordering", "min_price", "max_price", "min_rating", "brand"].some(
    (key) => Boolean(getFirstParam(query?.[key]))
  );

  return {
    title: `Shop ${title} Online in Bangladesh`,
    description:
      (!subcategory && guide?.categoryDescription) ||
      `Browse ${title} at SobarbazarBD and compare prices and available product options.`,
    alternates: { canonical },
    openGraph: { title: `Shop ${title} Online in Bangladesh`, description: `Browse ${title} at SobarbazarBD with delivery across Bangladesh.`, url: canonical, images: [{ url: "/assets/images/logo/sobarbazarbd-brand.png", alt: title }] },
    robots: hasFilters ? { index: false, follow: true } : undefined,
  };
}

const CategoryPage = async ({ params, searchParams }) => {
  const { slug } = await params;
  const query = await searchParams;
  const categoryId = parseCategoryId(slug);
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
  if (slug !== getCategoryUrl(category).replace("/category/", "")) {
    const qs = new URLSearchParams(Object.entries(query || {}).filter(([,v]) => v != null).map(([k,v]) => [k, Array.isArray(v) ? v[0] : v]));
    permanentRedirect(`${getCategoryUrl(category)}${qs.size ? `?${qs}` : ""}`);
  }
  const subcategories = category?.subcategories || [];
  const activeSubcategory = subcategories.find(
    (item) => String(item.id) === String(selectedSubcategory)
  );
  const categoryTitle = activeSubcategory?.name || category?.name || "Category";
  const guide = shoppingGuides.find((item) => item.categoryId === categoryId);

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.sobarbazarbd.com/" }, { "@type": "ListItem", position: 2, name: category.name, item: `https://www.sobarbazarbd.com${getCategoryUrl(category)}` }] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: `Where can I buy ${categoryTitle} online in Bangladesh?`, acceptedAnswer: { "@type": "Answer", text: `You can buy ${categoryTitle} online at SobarbazarBD with delivery across Bangladesh. Compare prices and check delivery charge at checkout.` } }, { "@type": "Question", name: `Is cash on delivery available for ${categoryTitle}?`, acceptedAnswer: { "@type": "Answer", text: "Cash on delivery availability is shown at checkout for your delivery address in Bangladesh." } }] }) }} />
      <section className="container pb-24">
        <h2>{categoryTitle} price in Bangladesh</h2>
        <p>Shop {categoryTitle} online in Bangladesh at SobarbazarBD. Compare prices, product options and seller offers, then order with delivery across Bangladesh including Dhaka and Uttara. অর্ডারের আগে দাম, পণ্যের বিবরণ ও ডেলিভারি চার্জ দেখে নিন।</p>
        {guide && <p lang="bn"><Link href={`/blog/${guide.slug}`}>{guide.title}</Link></p>}
        <nav aria-label="More categories"><ul>{categories.filter((c) => String(c.id) !== categoryId).slice(0, 8).map((c) => <li key={c.id}><Link href={getCategoryUrl(c)}>{c.name} online in Bangladesh</Link></li>)}</ul></nav>
      </section>
    </>
  );
};

export default CategoryPage;
