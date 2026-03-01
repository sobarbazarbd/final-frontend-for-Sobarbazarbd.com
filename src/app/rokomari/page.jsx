import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import Breadcrumb from "@/components/Breadcrumb";
import ProductBannerSlider from "@/components/ProductBannerSlider";
import CategoryGrid from "@/components/CategoryGrid";
import RokomariStore from "@/components/RokomariStore";

export const metadata = {
  title: "Rokomari Store - Exclusive Products | SobarbazarBD",
  description: "Shop exclusive products from Rokomari store with fast delivery",
};

const BASE_URL = "https://api.hetdcl.com";

async function getExclusiveProducts({ page = 1, search = "", minPrice, maxPrice, minRating, ordering } = {}) {
  const params = [`page=${page}`, "page_size=20"];
  if (search) params.push(`search=${encodeURIComponent(search)}`);
  if (minPrice) params.push(`min_price=${minPrice}`);
  if (maxPrice) params.push(`max_price=${maxPrice}`);
  if (minRating) params.push(`min_rating=${minRating}`);
  if (ordering) params.push(`ordering=${ordering}`);
  const url = `${BASE_URL}/api/v1.0/customers/exclusive/?${params.join("&")}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? json ?? null;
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

  const productsData = await getExclusiveProducts({ 
    page: currentPage, 
    search,
    minPrice,
    maxPrice,
    minRating,
    ordering
  });

  // Get featured products for banner (first 5 products with images)
  const featuredProducts = productsData?.results?.filter(p => p.thumbnail || p.image)?.slice(0, 5) || [];

  return (
    <>
      <ColorInit color={true} />
      <ScrollToTopInit color="#FA6400" />
      <Breadcrumb title="Rokomari Store" />
      
      {/* Product Banner Slider */}
      <ProductBannerSlider featuredProducts={featuredProducts} />
      
      {/* Category Grid - Static Categories */}
      <CategoryGrid />
      
      {/* All Products Section */}
      <RokomariStore
        productsData={productsData}
        currentPage={currentPage}
        search={search}
      />
    </>
  );
};

export default RokomariPage;
