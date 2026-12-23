import { unstable_cache } from "next/cache";
import HeroSection2 from "@/components/HeroSection2";
import LimitedTimeDeals from "@/components/LimitedTimeDeals";
import DealSpotlight from "@/components/DealSpotlight";
import BestSellsOne from "@/components/BestSellsOne";
import BrandOne from "@/components/BrandOne";
import DealsOne from "@/components/DealsOne";
import FeatureOne from "@/components/FeatureOne";
import FlashSalesOne from "@/components/FlashSalesOne";
import HotDealsOne from "@/components/HotDealsOne";
import NewArrivalOne from "@/components/NewArrivalOne";
import OfferOne from "@/components/OfferOne";
import OrganicOne from "@/components/OrganicOne";
import PopularProductsOne from "@/components/PopularProductsOne";
import PromotionalThree from "@/components/PromotionalThree";
import RecommendedOne from "@/components/RecommendedOne";
import SobarbazarFlashSale from "@/components/SobarbazarFlashSale";
import TopVendorsOne from "@/components/TopVendorsOne";
import Trending from "@/components/Trending";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import { API_ORIGIN } from "@/lib/api-origin";

const API_BASE_URL = API_ORIGIN;

export const metadata = {
  title: "SobarbazarBD - Online Shopping in Bangladesh",
  description:
    "SobarbazarBD (Sobar Bazar BD) is an online shopping marketplace for fashion, electronics, home and kitchen products with delivery across Bangladesh.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SobarbazarBD - Online Shopping in Bangladesh",
    description:
      "Shop fashion, electronics, home and kitchen products from trusted sellers on SobarbazarBD, with delivery across Bangladesh.",
    url: "/",
    images: [{ url: "/assets/images/logo/sobarbazarbd-brand.png", width: 1024, height: 1024, alt: "SobarbazarBD" }],
  },
  twitter: { card: "summary_large_image", images: ["/assets/images/logo/sobarbazarbd-brand.png"] },
};

// Product data remains short-lived, while slower-changing homepage modules share
// this route cache. Product/cart flows still verify live values before purchase.
export const revalidate = 120;

// Fetch data on the server side
// Cache only data used here; the upstream response exceeds the 2 MB fetch-cache limit.
const getHomePageData = unstable_cache(async () => {
  const res = await fetch(`${API_BASE_URL}/api/v1.0/base/home-page-data/`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error("Home API returned " + res.status);
  const json = await res.json();
  const { droploo_products, droploo_categories, ...data } = json?.data || {};
  return { data };
}, ["homepage-essential-data-v4-side-banner"], { revalidate: 120 });

const getRakamariProducts = async () => {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1.0/customers/exclusive/?page=1&page_size=20`,
      {
        next: { revalidate: 120 },
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const json = await res.json();
    return json?.data?.results || json?.results || [];
  } catch (err) {
    console.error("Failed to fetch RAKAMARI products:", err);
    return [];
  }
};

const getExclusiveCategories = async () => {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1.0/customers/exclusive/categories/`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data ?? [];
  } catch {
    return [];
  }
};

const getPublicStores = async () => {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1.0/stores/public/`,
      { next: { revalidate: 120 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return [];

    const json = await res.json();
    const stores = Array.isArray(json) ? json : json?.data;
    if (!Array.isArray(stores)) return [];

    return [...stores].sort((a, b) => {
      const dateA = Date.parse(a?.created_at || "") || 0;
      const dateB = Date.parse(b?.created_at || "") || 0;
      if (dateA !== dateB) return dateB - dateA;
      return Number(b?.id || 0) - Number(a?.id || 0);
    });
  } catch {
    return [];
  }
};

const getStoreProductShowcaseImages = async (storeId, limit = 5) => {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1.0/customers/products/?supplier_product__store=${storeId}&page=1&page_size=${limit}`,
      { next: { revalidate: 120 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return [];

    const json = await res.json();
    const products = json?.data?.results || json?.results || [];
    if (!Array.isArray(products)) return [];

    return products
      .map((product, index) => {
        const image =
          product?.images?.find((item) => item?.is_feature)?.image ||
          product?.images?.[0]?.image ||
          product?.image;

        return image
          ? {
              id: `store-${storeId}-product-${product?.id || index}`,
              image,
              order: index,
            }
          : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
};

const mergeStoresWithShowcaseImages = (stores = [], storesWithImages = []) => {
  if (!Array.isArray(stores) || stores.length === 0) return storesWithImages || [];
  if (!Array.isArray(storesWithImages) || storesWithImages.length === 0) return stores;

  const imageMap = new Map(
    storesWithImages.map((store) => [String(store?.id || ""), store])
  );

  return stores.map((store) => {
    const imageStore = imageMap.get(String(store?.id || ""));
    const hasShowcaseImages =
      Array.isArray(store?.showcase_images) && store.showcase_images.length > 0;

    if (!imageStore || hasShowcaseImages) return store;

    return {
      ...store,
      showcase_images: Array.isArray(imageStore?.showcase_images)
        ? imageStore.showcase_images
        : store.showcase_images,
    };
  });
};

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const mapExclusiveToHomeProduct = (product) => {
  const regularPrice = toNumber(product?.regular_price, 0);
  const displayPrice = toNumber(
    product?.display_price ?? product?.selling_price ?? product?.regular_price,
    0
  );
  const discountAmount =
    regularPrice > 0 && displayPrice > 0 && displayPrice < regularPrice
      ? regularPrice - displayPrice
      : 0;

  return {
    id: `exclusive-${product.id}`,
    exclusive_id: product.id,
    is_exclusive: true,
    is_variable: Boolean(product?.is_variable),
    product_images: Array.isArray(product?.product_images) ? product.product_images : [],
    name: product?.name || "Exclusive Product",
    images: [
      {
        image: product?.image_url || "/assets/images/thumbs/product-two-img1.png",
        alt_text: product?.name || "Exclusive Product",
      },
    ],
    store: {
      id: "rokomari",
      name: "RAKAMARI",
      logo: "/assets/images/thumbs/rokomari-logo.png",
    },
    subcategories: [],
    rating: product?.rating ?? null,
    reviews: product?.reviews ?? product?.review_count ?? null,
    review_count: product?.review_count ?? product?.reviews ?? null,
    default_variant: {
      id: null,
      name: product?.is_variable ? "Select Variant" : "Default",
      price: regularPrice || displayPrice,
      final_price: displayPrice || regularPrice,
      discount: discountAmount,
      stock: toNumber(product?.qty, 0),
      sold: 0,
    },
    display_price: displayPrice,
    regular_price: regularPrice,
    selling_price: toNumber(product?.selling_price, displayPrice),
  };
};

const getProductKey = (product) => {
  if (!product) return "unknown";
  if (product?.is_exclusive) {
    return `x-${product?.exclusive_id ?? product?.id}`;
  }
  return `r-${product?.id}`;
};

const dedupeProducts = (products = []) => {
  const map = new Map();
  products.forEach((product) => {
    if (!product) return;
    const key = getProductKey(product);
    if (!map.has(key)) {
      map.set(key, product);
    }
  });
  return Array.from(map.values());
};

const hashString = (value) => {
  let hash = 0;
  const str = String(value ?? "");
  for (let i = 0; i < str.length; i += 1) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) >>> 0;
  }
  return hash;
};

const buildSeededOrder = (products = [], salt = "default") => {
  if (!Array.isArray(products) || products.length === 0) return [];
  const timeBucket = Math.floor(Date.now() / (1000 * 60 * 10)); // rotate every 10 mins
  return [...products].sort((a, b) => {
    const scoreA = hashString(`${salt}-${timeBucket}-${getProductKey(a)}`);
    const scoreB = hashString(`${salt}-${timeBucket}-${getProductKey(b)}`);
    return scoreA - scoreB;
  });
};

const pickFromSeeded = (seeded = [], start = 0, limit = 0) => {
  if (!Array.isArray(seeded) || seeded.length === 0 || limit <= 0) return [];

  const max = Math.min(limit, seeded.length);
  const items = [];
  for (let i = 0; i < max; i += 1) {
    items.push(seeded[(start + i) % seeded.length]);
  }
  return items;
};

const getDailyBestSells = async () => {
  // Keep the merchant's selected products in their requested order.
  const products = await Promise.all([39, 59, 57, 58].map(async (id) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1.0/customers/products/${id}/`,
        { next: { revalidate: 120 }, signal: AbortSignal.timeout(8000) }
      );
      if (!response.ok) return null;
      const json = await response.json();
      const product = json?.data;
      return product?.id && product.is_active !== false ? product : null;
    } catch {
      return null;
    }
  }));
  return products.filter(Boolean);
};

const Page = async () => {
  const [
    homeData,
    rakamariProducts,
    exclusiveCategories,
    publicStores,
    sobarbazarbdShowcaseImages,
    bestSellsHomeProducts,
  ] = await Promise.all([
    getHomePageData().catch((error) => {
      console.error("Failed to fetch home page data:", error);
      return null;
    }),
    getRakamariProducts(),
    getExclusiveCategories(),
    getPublicStores(),
    getStoreProductShowcaseImages(23),
    getDailyBestSells(),
  ]);

  let bannerMap = {};
  if (homeData?.data?.banner_sections) {
    homeData.data.banner_sections.forEach((section) => {
      if (section.type) {
        bannerMap[section.type] = section;
      }
    });
  }

  const recommendedProducts = homeData?.data?.recommended_products || [];
  const newlyArrivedProducts = homeData?.data?.newly_arrived_products || [];
  const mappedExclusiveForHome = (rakamariProducts || []).map(mapExclusiveToHomeProduct);
  const productPool = dedupeProducts([
    ...newlyArrivedProducts,
    ...recommendedProducts,
    ...mappedExclusiveForHome,
  ]);
  const recentThenRakamariProducts = dedupeProducts([
    ...newlyArrivedProducts,
    ...mappedExclusiveForHome,
    ...recommendedProducts,
  ]);

  const seededHomePool = buildSeededOrder(productPool, "home-pool");
  const marketplaceFlashProducts = dedupeProducts([
    ...newlyArrivedProducts,
    ...recommendedProducts,
  ]);
  const mixedFlashProducts = dedupeProducts([
    ...pickFromSeeded(buildSeededOrder(marketplaceFlashProducts, "flash-marketplace"), 0, 10),
    ...pickFromSeeded(buildSeededOrder(mappedExclusiveForHome, "flash-rakamari"), 0, 4),
    ...seededHomePool,
  ]);

  const flashSaleShowcaseProducts = mixedFlashProducts;
  const recommendedHomeProducts = recentThenRakamariProducts.slice(0, 24);
  const hotDealsHomeProducts = pickFromSeeded(seededHomePool, 24, 18);
  // Trending must not repeat the Recommended list: take the next distinct
  // products, topping up from the seeded pool without duplicating either list.
  const recommendedKeys = new Set(recommendedHomeProducts.map(getProductKey));
  const trendingHomeProducts = dedupeProducts([
    ...recentThenRakamariProducts.slice(24),
    ...seededHomePool,
  ])
    .filter((product) => !recommendedKeys.has(getProductKey(product)))
    .slice(0, 24);
  const dealsHomeProducts = pickFromSeeded(seededHomePool, 66, 18);
  const organicHomeProducts = pickFromSeeded(seededHomePool, 92, 18);
  const newArrivalHomeProducts = pickFromSeeded(seededHomePool, 110, 18);
  const topVendorStores = mergeStoresWithShowcaseImages(
    publicStores.length > 0 ? publicStores : homeData?.data?.stores,
    homeData?.data?.stores
  ).map((store) => {
    const isSobarbazarbd = String(store?.id || "") === "23";
    const hasShowcaseImages =
      Array.isArray(store?.showcase_images) && store.showcase_images.length > 0;

    if (!isSobarbazarbd || hasShowcaseImages || sobarbazarbdShowcaseImages.length === 0) {
      return store;
    }

    return {
      ...store,
      showcase_images: sobarbazarbdShowcaseImages,
    };
  });

  return (
    <>
      <ScrollToTopInit color="#299E60" />
      <ColorInit color={false} />
      <h1 className="visually-hidden">
        SobarbazarBD - Online Shopping Marketplace in Bangladesh
      </h1>
      <HeroSection2 section={bannerMap?.HeroBanner} gridSection={bannerMap?.HeroGrid} sideSection={bannerMap?.HeroSideAd} />
      <DealSpotlight />

      <FeatureOne data={homeData?.data?.subcategories || []} exclusiveCategories={exclusiveCategories} />
       <TopVendorsOne data={topVendorStores}/>
      <SobarbazarFlashSale products={flashSaleShowcaseProducts} />
      {/* <MegaDealsBanner section={bannerMap?.Deals} /> */}
      <FlashSalesOne section={bannerMap?.FlashSales} />
      <LimitedTimeDeals section={bannerMap?.LimitedTimeDeals} />
      <RecommendedOne data={recommendedHomeProducts} categories={homeData?.data?.categories} exclusiveCategories={exclusiveCategories} exclusiveProducts={mappedExclusiveForHome} />
      <HotDealsOne section={bannerMap?.Deals}  data={hotDealsHomeProducts} />
      <PopularProductsOne categories={homeData?.data?.categories} section={bannerMap?.PopularProducts} />
      {trendingHomeProducts.length > 0 && (
        <Trending data={trendingHomeProducts} />
      )}
      <DealsOne section={bannerMap?.Deals}  data={dealsHomeProducts} />
      <PromotionalThree section={bannerMap?.PromotionalTwo} />
      <OfferOne section={bannerMap?.Offer} />
      
     
      <BestSellsOne section={bannerMap?.SpecialSnacks} data={bestSellsHomeProducts} />
      <OrganicOne data={organicHomeProducts} />
      {/* <ShortProductOne /> */}
      <BrandOne data={homeData?.data?.brands || []} />
      <NewArrivalOne data={newArrivalHomeProducts} />
      <section className="container py-40" aria-label="Online shopping in Bangladesh">
        <h2>Online Shopping in Bangladesh — Sobar Bazar BD</h2>
        <p>SobarbazarBD (Sobar Bazar BD) থেকে সারাদেশে ডেলিভারিতে অনলাইনে কেনাকাটা করুন — jewellery, electronics, grocery, apparel, accessories, furniture ও home appliances. Compare prices in Bangladeshi taka, check delivery charge at checkout, and pay cash on delivery where available.</p>
        <ul>
          <li><a href="/category/jewellery-16">Jewellery price in Bangladesh — অনলাইনে জুয়েলারি কিনুন</a></li>
          <li><a href="/category/electronics-12">Electronics price in Bangladesh</a></li>
          <li><a href="/category/grocery-10">Online grocery shopping in Bangladesh</a></li>
          <li><a href="/category/apparel-11">Apparel online in Bangladesh</a></li>
          <li><a href="/category/accessories-15">Accessories online in Bangladesh</a></li>
          <li><a href="/category/home-appliances-13">Home appliances price in Bangladesh</a></li>
          <li><a href="/blog">কেনাকাটার গাইড — shopping guides</a></li>
          <li><a href="/become-seller">Become a seller on SobarbazarBD</a></li>
        </ul>
      </section>
    </>
  );
};

export default Page;
