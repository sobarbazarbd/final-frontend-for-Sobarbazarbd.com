import DealProductsPage from "@/components/DealProductsPage";
import { API_ORIGIN } from "@/lib/api-origin";

export const metadata = {
  title: "Daily Deals - SobarbazarBD",
  description: "Discover today’s newly added deals on SobarbazarBD.",
  alternates: { canonical: "/daily-deals" },
};

export const revalidate = 120;

const PAGE_SIZE = 24;

async function getDailyDeals(page) {
  try {
    const response = await fetch(
      `${API_ORIGIN}/api/v1.0/customers/products/?pagination=1&page=${page}&page_size=${PAGE_SIZE}&ordering=-created_at`,
      { next: { revalidate: 120 }, signal: AbortSignal.timeout(8000) }
    );
    if (!response.ok) return { products: [], hasNextPage: false };
    const payload = await response.json();
    const result = payload?.data ?? payload ?? {};
    const products = result?.results || [];
    const count = Number(result?.count || 0);
    return { products, hasNextPage: page * PAGE_SIZE < count };
  } catch {
    return { products: [], hasNextPage: false };
  }
}

export default async function DailyDealsPage({ searchParams }) {
  const params = await searchParams;
  const requestedPage = Number(Array.isArray(params?.page) ? params.page[0] : params?.page);
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const { products, hasNextPage } = await getDailyDeals(page);
  return <DealProductsPage title="Daily Deals" description="A fresh selection of the latest products, updated throughout the day." products={products} page={page} hasNextPage={hasNextPage} heroImage="/assets/images/banners/daily-deals-hero.png" heroLabel="FRESH FINDS, EVERY DAY" heroMessage="Everyday essentials and new arrivals in one carefully curated collection." />;
}
