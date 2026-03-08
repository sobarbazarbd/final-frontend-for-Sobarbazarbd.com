import HeroSection2 from "@/components/HeroSection2";
import CategoryGrid from "@/components/CategoryGrid";
import RokomariStoreEnhanced from "@/components/RokomariStoreEnhanced";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  title: "RAKAMARI Store - Exclusive Products | SobarbazarBD",
  description: "Shop exclusive products from RAKAMARI store with fast delivery",
};

const BASE_URL = "https://api.hetdcl.com";

async function parseJsonSafely(res, fallback = null) {
  try {
    const text = await res.text();
    if (!text) return fallback;
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

async function getExclusiveProducts({
  page = 1,
  search = "",
  minPrice,
  maxPrice,
  minRating,
  ordering,
  category,
  subcategory,
} = {}) {
  const params = [`page=${page}`, "page_size=20"];
  if (search) params.push(`search=${encodeURIComponent(search)}`);
  if (minPrice) params.push(`min_price=${minPrice}`);
  if (maxPrice) params.push(`max_price=${maxPrice}`);
  if (minRating) params.push(`min_rating=${minRating}`);
  if (ordering) params.push(`ordering=${ordering}`);
  if (subcategory) params.push(`subcategory=${subcategory}`);
  else if (category) params.push(`category=${category}`);
  const url = `${BASE_URL}/api/v1.0/customers/exclusive/?${params.join("&")}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await parseJsonSafely(res, null);
    return json?.data ?? json ?? null;
  } catch {
    return null;
  }
}

async function getExclusiveCategories() {
  try {
    const res = await fetch(`${BASE_URL}/api/v1.0/customers/exclusive/categories/`, { cache: "force-cache" });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data ?? [];
  } catch {
    return [];
  }
}

async function getHomeHeroSection() {
  try {
    const res = await fetch(`${BASE_URL}/api/v1.0/base/home-page-data/`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;

    const json = await parseJsonSafely(res, null);
    const bannerSections = json?.data?.banner_sections;
    if (!Array.isArray(bannerSections)) return null;

    return (
      bannerSections.find((section) => section?.type === "HeroBanner") || null
    );
  } catch {
    return null;
  }
}

const RokomariPage = async ({ searchParams }) => {
  const params = await searchParams;
  const currentPage = params?.page ? parseInt(params.page) : 1;
  const search = params?.search || "";
  const minPrice = params?.min_price;
  const maxPrice = params?.max_price;
  const minRating = params?.min_rating;
  const ordering = params?.ordering;
  const category = params?.category;
  const subcategory = params?.subcategory;

  const [productsData, homeHeroSection, categories] = await Promise.all([
    getExclusiveProducts({
      page: currentPage,
      search,
      minPrice,
      maxPrice,
      minRating,
      ordering,
      category,
      subcategory,
    }),
    getHomeHeroSection(),
    getExclusiveCategories(),
  ]);

  const totalProducts = Number(productsData?.count || 0);
  const listedProducts = Array.isArray(productsData?.results)
    ? productsData.results
    : [];
  const discountedCount = listedProducts.filter((item) => {
    const regular = Number(item?.regular_price || 0);
    const sale = Number(item?.selling_price || item?.display_price || 0);
    return regular > 0 && sale > 0 && sale < regular;
  }).length;
  const maxListedPrice = listedProducts.reduce((max, product) => {
    const price = Number(
      product?.display_price || product?.selling_price || product?.regular_price || 0
    );
    return price > max ? price : max;
  }, 0);

  return (
    <div className="rokomari-page-modern">
      <ColorInit color={false} />
      <ScrollToTopInit color="#299E60" />

      <section className="rokomari-showcase">
        <div className="container container-lg">
          <div className="rokomari-showcase__panel">
            <div className="rokomari-showcase__content">
              <span className="rokomari-showcase__badge">
                RAKAMARI Exclusive Store
              </span>
              <h1 className="rokomari-showcase__title">
                Modern Shopping Experience with Trusted Delivery
              </h1>
              <p className="rokomari-showcase__subtitle">
                Curated products, competitive pricing, and smooth checkout in one
                premium storefront.
              </p>
            </div>

            <div className="rokomari-showcase__stats">
              <div className="rokomari-stat-card">
                <span className="rokomari-stat-card__value">{totalProducts}+</span>
                <span className="rokomari-stat-card__label">Exclusive Products</span>
              </div>
              <div className="rokomari-stat-card">
                <span className="rokomari-stat-card__value">{discountedCount}+</span>
                <span className="rokomari-stat-card__label">Hot Deals Live</span>
              </div>
              <div className="rokomari-stat-card">
                <span className="rokomari-stat-card__value">
                  ৳{maxListedPrice.toLocaleString()}
                </span>
                <span className="rokomari-stat-card__label">Top Product Value</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rokomari-home-slider-wrap">
        <HeroSection2 section={homeHeroSection} />
      </div>

      <CategoryGrid title="Explore RAKAMARI Categories" categories={categories} />

      <RokomariStoreEnhanced
        productsData={productsData}
        currentPage={currentPage}
        search={search}
        categories={categories}
        category={category}
        subcategory={subcategory}
      />
    </div>
  );
};

export default RokomariPage;
