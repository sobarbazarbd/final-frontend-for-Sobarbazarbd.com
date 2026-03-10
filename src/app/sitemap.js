const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sobarbazarbd.com").replace(/\/+$/, "");

export const revalidate = 3600;

function toAbsoluteUrl(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

async function fetchJson(url, options = {}) {
  const { revalidateSeconds = 3600, noStore = false } = options;

  try {
    const res = await fetch(
      url,
      noStore ? { cache: "no-store" } : { next: { revalidate: revalidateSeconds } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function getCategories() {
  const json = await fetchJson(`${API_BASE}/api/v1.0/stores/categories/?pagination=0`, {
    revalidateSeconds: 1800,
  });
  return Array.isArray(json?.data) ? json.data : [];
}

async function getAllProducts(maxItems = 5000) {
  const pageSize = 50;
  const out = [];
  let page = 1;

  while (out.length < maxItems) {
    const json = await fetchJson(
      `${API_BASE}/api/v1.0/customers/products/?pagination=1&page_size=${pageSize}&page=${page}`,
      { revalidateSeconds: 3600 }
    );
    const data = json?.data;
    const results = Array.isArray(data?.results) ? data.results : [];

    if (results.length === 0) break;

    out.push(...results);
    if (!data?.next) break;
    page += 1;
    if (page > 100) break;
  }

  return out.slice(0, maxItems);
}

async function getAllExclusiveProducts(maxItems = 5000) {
  const pageSize = 50;
  const out = [];
  let page = 1;

  while (out.length < maxItems) {
    const json = await fetchJson(
      `${API_BASE}/api/v1.0/customers/exclusive/?page_size=${pageSize}&page=${page}`,
      { noStore: true }
    );
    const data = json?.data ?? json;
    const results = Array.isArray(data?.results) ? data.results : [];

    if (results.length === 0) break;

    out.push(...results);
    if (!data?.next) break;
    page += 1;
    if (page > 100) break;
  }

  return out.slice(0, maxItems);
}

function dedupeByUrl(items) {
  const map = new Map();
  items.forEach((item) => {
    if (item?.url && !map.has(item.url)) {
      map.set(item.url, item);
    }
  });
  return Array.from(map.values());
}

export default async function sitemap() {
  const now = new Date();

  const staticPaths = [
    "/",
    "/about-us",
    "/shop",
    "/rokomari",
    "/exclusive",
    "/vendor",
    "/blog",
    "/contact",
    "/become-seller",
    "/return-policy",
  ];

  const staticEntries = staticPaths.map((path, index) => ({
    url: toAbsoluteUrl(path),
    lastModified: now,
    changeFrequency: index === 0 ? "daily" : "weekly",
    priority: index === 0 ? 1 : 0.7,
  }));

  const [categories, products, exclusiveProducts] = await Promise.all([
    getCategories(),
    getAllProducts(),
    getAllExclusiveProducts(),
  ]);

  const categoryEntries = categories
    .filter((item) => item?.id)
    .map((item) => ({
      url: toAbsoluteUrl(`/category/${item.id}`),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    }));

  const productEntries = products
    .filter((item) => item?.id)
    .map((item) => ({
      url: toAbsoluteUrl(`/shop/${item.id}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  const exclusiveEntries = exclusiveProducts
    .filter((item) => item?.id)
    .map((item) => ({
      url: toAbsoluteUrl(`/exclusive/${item.id}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  return dedupeByUrl([
    ...staticEntries,
    ...categoryEntries,
    ...productEntries,
    ...exclusiveEntries,
  ]);
}
