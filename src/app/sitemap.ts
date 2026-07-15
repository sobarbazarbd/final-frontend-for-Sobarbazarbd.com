import type { MetadataRoute } from "next";

const SITE_URL = "https://www.sobarbazarbd.com";
const API_URL = "https://api.hetdcl.com/api/v1.0";

type ApiItem = {
  id?: number | string;
  slug?: string;
  updated_at?: string;
  created_at?: string;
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
  let pageCount = 0;

  while (next && pageCount < 100) {
    try {
      const response: Response = await fetch(next, {
        next: { revalidate: 86400 },
      });
      if (!response.ok) break;

      const payload = (await response.json()) as PaginatedResponse;
      const container = Array.isArray(payload.data) ? null : payload.data;
      const results = Array.isArray(payload.data)
        ? payload.data
        : container?.results ?? payload.results ?? [];

      items.push(...results);
      next = container?.next ?? payload.next ?? null;
      pageCount += 1;
    } catch {
      break;
    }
  }

  return items;
}

function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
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
    { path: "/wholesale", priority: 0.5, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/return-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-conditions", priority: 0.3, changeFrequency: "yearly" },
  ] as const;

  const staticRoutes: MetadataRoute.Sitemap = staticRouteDefinitions.map(
    ({ path, ...entry }) => ({ url: `${SITE_URL}${path}`, ...entry })
  );

  const [products, categories, exclusiveProducts] = await Promise.all([
    fetchAll(`${API_URL}/customers/products/?pagination=1&page_size=100`),
    fetchAll(`${API_URL}/stores/categories/?pagination=1&page_size=100`),
    fetchAll(`${API_URL}/customers/exclusive/?page_size=100`),
  ]);

  const productRoutes: MetadataRoute.Sitemap = products
    .filter((item) => item.id != null)
    .map((item) => ({
      url: `${SITE_URL}/shop/${item.id}`,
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

  const exclusiveRoutes: MetadataRoute.Sitemap = exclusiveProducts
    .filter((item) => item.id != null)
    .map((item) => ({
      url: `${SITE_URL}/exclusive/${item.id}`,
      lastModified: validDate(item.updated_at ?? item.created_at),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...productRoutes, ...categoryRoutes, ...exclusiveRoutes];
}
