import type { MetadataRoute } from "next";

const SITE_URL = "https://www.sobarbazarbd.com";
const API_URL = (process.env.NODE_ENV === "production"
  ? "https://api.hetdcl.com/api/v1.0"
  : (process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1.0")
).replace(/\/$/, "");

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

function getProductUrl(item: ApiItem): string {
  const slugify = (value: unknown, fallback: string) => {
    const slug = String(value ?? "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\u0980-\u09ff]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 96);
    return slug || fallback;
  };

  return `/shop/${slugify(item.store?.name, "store")}/${slugify(
    item.name,
    "product"
  )}-${item.id}`;
}

async function fetchAll(url: string): Promise<ApiItem[]> {
  const items: ApiItem[] = [];
  let next: string | null = url;
  let pageCount = 0;

  while (next && pageCount < 100) {
    try {
      const response: Response = await fetch(next, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(10000),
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
    { path: "/wholesale", priority: 0.5, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/return-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-conditions", priority: 0.3, changeFrequency: "yearly" },
  ] as const;

  const staticRoutes: MetadataRoute.Sitemap = staticRouteDefinitions.map(
    ({ path, ...entry }) => ({ url: `${SITE_URL}${path}`, ...entry })
  );

  const [products, categories, exclusiveProducts, stores] = await Promise.all([
    fetchAll(`${API_URL}/customers/products/?pagination=1&page_size=100`),
    fetchAll(`${API_URL}/stores/categories/?pagination=1&page_size=100`),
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
    ...productRoutes,
    ...categoryRoutes,
    ...subcategoryRoutes,
    ...exclusiveRoutes,
    ...storeRoutes,
  ]);
}
