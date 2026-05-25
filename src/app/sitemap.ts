import { MetadataRoute } from 'next';

// Define a generic type for sitemap items
type SitemapItem = {
  slug: string;
  updated_at?: string | Date; // Use 'updated_at' based on Django REST Framework convention
  updatedAt?: string | Date;
};

const BASE_URL = 'https://www.sobarbazarbd.com';
const API_BASE_URL = 'https://api.hetdcl.com';

/**
 * Fetches all items from a paginated API endpoint.
 * It will recursively fetch pages until there are no more results.
 * @param url - The API endpoint URL without page number.
 * @returns An array of all items.
 */
async function fetchAllPaginatedItems(url: string): Promise<SitemapItem[]> {
  let allItems: SitemapItem[] = [];
  const initialSeparator = url.includes('?') ? '&' : '?';
  let nextPageUrl: string | null = `${url}${initialSeparator}pagination=1&page_size=100`;
  let page = 1;

  while (nextPageUrl && page < 100) { // Safety break at 100 pages (10,000 items)
    try {
      const res = await fetch(nextPageUrl, { next: { revalidate: 86400 } }); // Revalidate once per day
      if (!res.ok) {
        // If an error occurs, break the loop and return what we have.
        console.error(`Failed to fetch sitemap data from ${nextPageUrl}. Status: ${res.status}`);
        break;
      }
      const data = await res.json();
      
      const items = data.results || data.data || [];
      if (items.length > 0) {
        allItems = [...allItems, ...items];
      }

      // Check for the next page. The API might use 'next' or we increment page.
      if (data.next) {
        nextPageUrl = data.next;
      } else if (items.length > 0) {
        page++;
        const separator = url.includes('?') ? '&' : '?';
        nextPageUrl = `${url}${separator}pagination=1&page_size=100&page=${page}`;
      } else {
        nextPageUrl = null;
      }

    } catch (error) {
      console.error(`Failed to fetch sitemap data from ${nextPageUrl}:`, error);
      nextPageUrl = null; // Stop on error
    }
  }

  return allItems;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '/', '/about-us', '/account', '/become-seller', '/blog', '/cart',
    '/checkout', '/contact', '/dashboard', '/exclusive', '/forgot-password',
    '/login', '/order-failed', '/order-success', '/privacy-policy',
    '/reset-password', '/return-policy', '/rokomari', '/shop', '/signup',
    '/terms-conditions', '/vendor', '/wholesale', '/wishlist',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Fetching dynamic routes
  const [products, categories, brands, posts] = await Promise.all([
    fetchAllPaginatedItems(`${API_BASE_URL}/api/v1.0/customers/products/?`),
    fetchAllPaginatedItems(`${API_BASE_URL}/api/v1.0/stores/categories/?`),
    fetchAllPaginatedItems(`${API_BASE_URL}/api/v1.0/stores/brands/?`),
    fetchAllPaginatedItems(`${API_BASE_URL}/api/v1.0/blogs/posts/?`),
  ]);

  const productRoutes = products.map((item) => ({
    url: `${BASE_URL}/product/${item.slug}`,
    lastModified: item.updated_at || item.updatedAt || new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const categoryRoutes = categories.map((item) => ({
    url: `${BASE_URL}/category/${item.slug}`,
    lastModified: item.updated_at || item.updatedAt || new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
  
  const brandRoutes = brands.map((item) => ({
    url: `${BASE_URL}/brand/${item.slug}`, // Assuming a /brand/[slug] route exists
    lastModified: item.updated_at || item.updatedAt || new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const blogRoutes = posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
  }));
 
  return [
    ...staticRoutes,
    ...productRoutes,
    ...categoryRoutes,
    ...brandRoutes,
    ...blogRoutes,
  ];
}
