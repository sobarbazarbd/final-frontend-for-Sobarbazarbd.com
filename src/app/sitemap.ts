import type { MetadataRoute } from "next";
import { API_V1_ORIGIN as API_URL } from "@/lib/api-origin";
import { getProductUrl } from "@/lib/product-url";
import { shoppingGuides } from "@/lib/shopping-guides";

const SITE_URL = "https://www.sobarbazarbd.com";
export const revalidate = 3600;

type ApiItem = {
  id?: number | string;
  slug?: string;
  name?: string;
  store?: { name?: string };
  updated_at?: string;
  created_at?: string;
  subcategories?: ApiItem[];
};

type PaginatedResponse = {
  data?: {
    next?: string | null;
    results?: ApiItem[];
  } | ApiItem[];
  next?: string | null;
  results?: ApiItem[];
};

async function fetchAll(url: string): Promise<ApiItem[]> {
  const items: ApiItem[] = [];
  let next: string | null = url;
  const visited = new Set<string>();
  const origin = new URL(url).origin;

  while (next) {
    if (visited.has(next)) throw new Error(`Repeated sitemap page: ${next}`);
    visited.add(next);
    const response = await fetch(next, {
      next: { revalidate },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Sitemap API returned ${response.status}: ${next}`);

    const payload = (await response.json()) as PaginatedResponse;
    const container = Array.isArray(payload.data) ? null : payload.data;
    const results = Array.isArray(payload.data)
      ? payload.data
      : container?.results ?? payload.results;
    if (!Array.isArray(results)) throw new Error(`Invalid sitemap response: ${next}`);

    items.push(...results);
    const nextPage = container?.next ?? payload.next;
    const nextUrl = nextPage ? new URL(nextPage, next) : null;
    // Pagination may advertise a different scheme behind a reverse proxy.
    next = nextUrl ? origin + nextUrl.pathname + nextUrl.search : null;
  }

  return items;
}

function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function uniqueRoutes(routes: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  return routes.filter((route) => {
    if (seen.has(route.url)) return false;
    seen.add(route.url);
    return true;
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRouteDefinitions = [
    { path: "/", priority: 1, changeFrequency: "daily" },
    { path: "/shop", priority: 0.9, changeFrequency: "daily" },
    { path: "/exclusive", priority: 0.9, changeFrequency: "daily" },
    { path: "/rokomari", priority: 0.8, changeFrequency: "daily" },
    { path: "/vendor", priority: 0.7, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
    { path: "/about-us", priority: 0.5, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
    { path: "/become-seller", priority: 0.5, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/return-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-conditions", priority: 0.3, changeFrequency: "yearly" },
  ] as const;

  const staticRoutes: MetadataRoute.Sitemap = staticRouteDefinitions.map(
    ({ path, ...entry }) => ({ url: `${SITE_URL}${path}`, ...entry })
  );

  const [products, categories, exclusiveProducts, stores] = await Promise.all([
    fetchAll(`${API_URL}/customers/products/?pagination=1&page_size=100`),
    fetchAll(`${API_URL}/stores/categories/?pagination=0`),
    fetchAll(`${API_URL}/customers/exclusive/?page_size=100`),
    fetchAll(`${API_URL}/stores/public/`),
  ]);

  const productRoutes: MetadataRoute.Sitemap = products
    .filter((item) => item.id != null)
    .map((item) => ({
      url: `${SITE_URL}${getProductUrl(item)}`,
      lastModified: validDate(item.updated_at ?? item.created_at),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const categoryRoutes: MetadataRoute.Sitemap = categories
    .filter((item) => item.id != null)
    .map((item) => ({
      url: `${SITE_URL}/category/${item.id}`,
      lastModified: validDate(item.updated_at ?? item.created_at),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  const subcategoryRoutes: MetadataRoute.Sitemap = categories.flatMap((category) =>
    (category.subcategories ?? [])
      .filter((subcategory) => category.id != null && subcategory.id != null)
      .map((subcategory) => ({
        url: `${SITE_URL}/category/${category.id}?subcategory=${subcategory.id}`,
        lastModified: validDate(
          subcategory.updated_at ??
            subcategory.created_at ??
            category.updated_at ??
            category.created_at
        ),
        changeFrequency: "weekly",
        priority: 0.65,
      }))
  );

  const exclusiveRoutes: MetadataRoute.Sitemap = exclusiveProducts
    .filter((item) => item.id != null)
    .map((item) => ({
      url: `${SITE_URL}/exclusive/${item.id}`,
      lastModified: validDate(item.updated_at ?? item.created_at),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const storeRoutes: MetadataRoute.Sitemap = stores
    .filter((item) => item.id != null)
    .map((item) => ({
      url: `${SITE_URL}/shop?store=${item.id}`,
      lastModified: validDate(item.updated_at ?? item.created_at),
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  return uniqueRoutes([
    ...staticRoutes,
    ...shoppingGuides.map(({ slug }) => ({ url: `${SITE_URL}/blog/${slug}` })),
    ...productRoutes,
    ...categoryRoutes,
    ...subcategoryRoutes,
    ...exclusiveRoutes,
    ...storeRoutes,
  ]);
}
