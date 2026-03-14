import { MetadataRoute } from 'next'

// This is a placeholder for your product type.
// You might need to adjust this based on your actual product data structure.
type Product = {
  slug: string;
  updatedAt: string; // or Date
}
type Post = {
    slug: string;
    updatedAt: string;
}


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://sobarbazarbd.com';

  // Static pages
  const staticRoutes = [
    '/',
    '/about-us',
    '/account',
    '/become-seller',
    '/blog',
    '/cart',
    '/checkout',
    '/contact',
    '/dashboard',
    '/exclusive',
    '/forgot-password',
    '/login',
    '/order-failed',
    '/order-success',
    '/privacy-policy',
    '/reset-password',
    '/return-policy',
    '/rokomari',
    '/shop',
    '/signup',
    '/terms-conditions',
    '/vendor',
    '/wholesale',
    '/wishlist',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Example for fetching dynamic product routes
  // IMPORTANT: You need to implement the fetching logic for your products.
  // Replace 'https://your-api.com/products' with your actual API endpoint.
  /*
  const products: Product[] = await fetch('https://your-api.com/products').then(res => res.json());
  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));
  */

  // Example for fetching dynamic blog routes
  /*
  const posts: Post[] = await fetch('https://your-api.com/posts').then(res => res.json());
  const blogRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
  }));
  */
 
  // Remember to add the dynamic routes to the returned array once you implement them
  // For example: return [...staticRoutes, ...productRoutes, ...blogRoutes];
  return [...staticRoutes];
}
