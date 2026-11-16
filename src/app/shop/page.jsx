import Breadcrumb from "@/components/Breadcrumb";
import ShopSection from "@/components/ShopSection";
import CategoryOthobaSection from "@/components/CategoryOthobaSection";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";

const getFirstParam = (value) => (Array.isArray(value) ? value[0] : value);

async function parseJsonSafely(res, fallback = null) {
  try {
    const text = await res.text();
    if (!text) return fallback;
    return JSON.parse(text);
  } catch (error) {
    return fallback;
  }
}

function normalizeArrayPayload(payload) {
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload)) return payload;
  return [];
}

function normalizePaginatedPayload(payload) {
  const source = payload?.data ?? payload;
  if (source && Array.isArray(source.results)) {
    return {
      ...source,
      results: source.results,
      count: Number.isFinite(Number(source.count))
        ? Number(source.count)
        : source.results.length,
    };
  }
  if (Array.isArray(source)) {
    return { results: source, count: source.length };
  }
  return { results: [], count: 0 };
}

async function getCategories() {
  try {
    const res = await fetch(
      `${BASE_URL}/api/v1.0/stores/categories/?pagination=0`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await parseJsonSafely(res, {});
    return normalizeArrayPayload(json);
  } catch (error) {
    return [];
  }
}

async function getBrands() {
  try {
    const res = await fetch(
      `${BASE_URL}/api/v1.0/stores/brands/?pagination=0`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await parseJsonSafely(res, {});
    return normalizeArrayPayload(json);
  } catch (error) {
    return [];
  }
}

async function getStoreById(storeId) {
  try {
    const res = await fetch(
      `${BASE_URL}/api/v1.0/stores/${storeId}/detail/`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const json = await parseJsonSafely(res, {});
    return json.data ?? null;
  } catch (e) {
    console.error("Error fetching store:", e);
    return null;
  }
}

async function getCategoryContext(categoryId, subcategoryId) {
  const categories = await getCategories();
  const activeCategory =
    categories.find((category) => String(category.id) === String(categoryId)) ||
    categories.find((category) =>
      category.subcategories?.some(
        (subcategory) => String(subcategory.id) === String(subcategoryId)
      )
    );
  const activeSubcategory = activeCategory?.subcategories?.find(
    (subcategory) => String(subcategory.id) === String(subcategoryId)
  );

  return {
    activeCategory,
    activeSubcategory,
  };
}

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const selectedCategory = getFirstParam(params?.category);
  const subCategory = getFirstParam(params?.supplier_product__subcategories);
  const selectedStore = getFirstParam(params?.store);
  const search = getFirstParam(params?.search);
  const hasCategoryListing = Boolean(selectedCategory || subCategory);

  if (hasCategoryListing) {
    const { activeCategory, activeSubcategory } = await getCategoryContext(
      selectedCategory,
      subCategory
    );
    const title = activeSubcategory?.name || activeCategory?.name || "Category";
    const canonical = activeSubcategory
      ? `/category/${activeCategory?.id}?subcategory=${activeSubcategory.id}`
      : activeCategory
      ? `/category/${activeCategory.id}`
      : "/shop";

    return {
      title: `${title} - Shop Online in Bangladesh`,
      description: `Browse ${title} products online at SobarbazarBD with delivery across Bangladesh.`,
      alternates: { canonical },
    };
  }

  if (selectedStore) {
    const store = await getStoreById(selectedStore);
    const title = store?.name || "Store";

    return {
      title: `${title} - SobarbazarBD Store`,
      description: `Shop products from ${title} on SobarbazarBD.`,
      alternates: { canonical: `/shop?store=${selectedStore}` },
    };
  }

  return {
    title: search ? `Search results for ${search}` : "Shop Online in Bangladesh",
    description:
      "Browse products from trusted sellers and shop online with delivery across Bangladesh.",
    alternates: {
      canonical: "/shop",
    },
    robots: search
      ? {
          index: false,
          follow: true,
        }
      : undefined,
  };
}

async function getProducts({
  category,
  brand,
  page,
  page_size,
  subcategories,
  search,
  store,
  min_price,
  max_price,
  min_rating,
  ordering,
  lat,
  lng,
}) {
  const params = [];
  if (category)
    params.push(`supplier_product__subcategories__category=${category}`);
  // --- Fix: support multiple subcategories ---
  if (subcategories) {
    if (Array.isArray(subcategories)) {
      subcategories.forEach((sub) => {
        params.push(`supplier_product__subcategories=${encodeURIComponent(sub)}`);
      });
    } else {
      params.push(`supplier_product__subcategories=${encodeURIComponent(subcategories)}`);
    }
  }
  if (brand) params.push(`supplier_product__brand_or_company=${brand}`);
  if (store) params.push(`supplier_product__store=${store}`);
  if (search) params.push(`search=${encodeURIComponent(search)}`);
  if (min_price) params.push(`min_price=${min_price}`);
  if (max_price) params.push(`max_price=${max_price}`);
  if (min_rating) params.push(`min_rating=${min_rating}`);
  if (ordering) params.push(`ordering=${ordering}`);
  if (lat) params.push(`lat=${lat}`);
  if (lng) params.push(`lng=${lng}`);
  params.push(`pagination=1`);
  params.push(`page_size=${page_size || 20}`);
  if (page) params.push(`page=${page}`);
  const url = `${BASE_URL}/api/v1.0/customers/products/?${params.join("&")}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return { results: [], count: 0 };
    const json = await parseJsonSafely(res, {});
    return normalizePaginatedPayload(json);
  } catch (e) {
    return { results: [], count: 0 };
  }
}

async function getExclusiveProducts({
  page,
  page_size,
  search,
  min_price,
  max_price,
  min_rating,
  ordering,
}) {
  const params = [];
  if (search) params.push(`search=${encodeURIComponent(search)}`);
  if (min_price) params.push(`min_price=${min_price}`);
  if (max_price) params.push(`max_price=${max_price}`);
  if (min_rating) params.push(`min_rating=${min_rating}`);
  if (ordering) params.push(`ordering=${ordering}`);
  params.push(`page_size=${page_size || 20}`);
  if (page) params.push(`page=${page}`);

  const url = `${BASE_URL}/api/v1.0/customers/exclusive/?${params.join("&")}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return { results: [], count: 0 };
    const json = await parseJsonSafely(res, {});
    return normalizePaginatedPayload(json);
  } catch (e) {
    return { results: [], count: 0 };
  }
}

const Page = async ({ searchParams }) => {
  // Await the searchParams promise
  const params = await searchParams;
  const selectedCategory = getFirstParam(params?.category) || null;
  const subCategory = getFirstParam(params?.supplier_product__subcategories) || null;
  const selectedBrand = getFirstParam(params?.brand) || null;
  const selectedStore = getFirstParam(params?.store) || null;
  const pageParam = getFirstParam(params?.page);
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const isCategoryListing = Boolean(selectedCategory || subCategory);
  const pageSize = isCategoryListing ? 40 : 20;
  const search = getFirstParam(params?.search) || "";
  const minPrice = getFirstParam(params?.min_price) || null;
  const maxPrice = getFirstParam(params?.max_price) || null;
  const minRating = getFirstParam(params?.min_rating) || null;
  const ordering = getFirstParam(params?.ordering) || null;
  const lat = getFirstParam(params?.lat) || null;
  const lng = getFirstParam(params?.lng) || null;

  const shouldIncludeExclusive =
    !selectedCategory && !subCategory && !selectedBrand && !selectedStore;

  const [categories, brands, productsData, exclusiveProductsData, storeData] =
    await Promise.all([
      getCategories(),
      getBrands(),
      getProducts({
        category: selectedCategory,
        subcategories: subCategory,
        brand: selectedBrand,
        store: selectedStore,
        page: currentPage,
        page_size: pageSize,
        search,
        min_price: minPrice,
        max_price: maxPrice,
        min_rating: minRating,
        ordering: ordering,
        lat,
        lng,
      }),
      shouldIncludeExclusive
        ? getExclusiveProducts({
            page: currentPage,
            page_size: pageSize,
            search,
            min_price: minPrice,
            max_price: maxPrice,
            min_rating: minRating,
            ordering: ordering,
          })
        : Promise.resolve(null),
      selectedStore ? getStoreById(selectedStore) : Promise.resolve(null),
    ]);

  const safeProductsData = productsData || { results: [], count: 0 };
  const extraExclusiveProducts = shouldIncludeExclusive
    ? (exclusiveProductsData?.results || [])
    : [];
  const activeCategory =
    categories.find((category) => String(category.id) === String(selectedCategory)) ||
    categories.find((category) =>
      category.subcategories?.some(
        (subcategory) => String(subcategory.id) === String(subCategory)
      )
    );
  const activeSubcategory = activeCategory?.subcategories?.find(
    (subcategory) => String(subcategory.id) === String(subCategory)
  );
  const categoryTitle = activeSubcategory?.name || activeCategory?.name || "Category";

  // SSR loading/error handling
  if (!safeProductsData) {
    return <div>Loading or error...</div>;
  }

  return (
    <>
      <ColorInit color={true} />

      {/* ScrollToTop */}
      <ScrollToTopInit color='#FA6400' />

      {/* Breadcrumb */}
      {!isCategoryListing && <Breadcrumb title="Shop" />}

      {isCategoryListing ? (
        <CategoryOthobaSection
          productsData={safeProductsData}
          categoryId={activeCategory?.id || selectedCategory || ""}
          categoryName={categoryTitle}
          parentCategoryName={activeCategory?.name || categoryTitle}
          brands={brands}
          subcategories={activeCategory?.subcategories || []}
          currentPage={currentPage}
          pageSize={pageSize}
          selectedSubcategory={subCategory}
          selectedOrdering={ordering || ""}
          routeMode="shop"
        />
      ) : (
        <ShopSection
          categories={categories}
          brands={brands}
          productsData={safeProductsData}
          exclusiveProducts={extraExclusiveProducts}
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
          selectedStore={selectedStore}
          storeData={storeData}
          currentPage={currentPage}
          pageSize={pageSize}
          hasLocation={!!(lat && lng)}
        />
      )}
    </>
  );
};

export default Page;
