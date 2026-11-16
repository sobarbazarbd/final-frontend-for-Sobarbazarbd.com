import DealProductsPage from "@/components/DealProductsPage";
import { API_ORIGIN } from "@/lib/api-origin";

export const metadata = {
  title: "Hot Deals - SobarbazarBD",
  description: "Shop current discounted products and hot offers on SobarbazarBD.",
  alternates: { canonical: "/hot-deals" },
};

export const revalidate = 120;

const PAGE_SIZE = 24;

const isDiscounted = (product) => {
  const regular = Number(product?.default_variant?.price);
  const sale = Number(product?.default_variant?.final_price);
  return Number.isFinite(regular) && Number.isFinite(sale) && sale < regular;
};

async function getHotDeals(page) {
  try {
    // Fetch a larger current window, then show only genuinely discounted products.
    const response = await fetch(
      `${API_ORIGIN}/api/v1.0/customers/products/?pagination=1&page=1&page_size=100&ordering=-updated_at`,
      { next: { revalidate: 120 }, signal: AbortSignal.timeout(8000) }
    );
    if (!response.ok) return { products: [], hasNextPage: false };
    const payload = await response.json();
    const all = payload?.data?.results || payload?.results || [];
    const discounted = all.filter(isDiscounted);
    const start = (page - 1) * PAGE_SIZE;
    return {
      products: discounted.slice(start, start + PAGE_SIZE),
      hasNextPage: start + PAGE_SIZE < discounted.length,
    };
  } catch {
    return { products: [], hasNextPage: false };
  }
}

export default async function HotDealsPage({ searchParams }) {
  const params = await searchParams;
  const requestedPage = Number(Array.isArray(params?.page) ? params.page[0] : params?.page);
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const { products, hasNextPage } = await getHotDeals(page);
  return <DealProductsPage title="Hot Deals" description="Products with a current reduced price. Prices and stock are confirmed again at checkout." products={products} page={page} hasNextPage={hasNextPage} accent="danger-600" heroImage="/assets/images/banners/hot-deals-hero.png" heroLabel="LIMITED TIME SAVINGS" heroMessage="Discover standout finds and special prices, selected for you today." />;
}
