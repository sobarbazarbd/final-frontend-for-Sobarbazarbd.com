const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sobarbazarbd.com").replace(/\/+$/, "");

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/account",
          "/cart",
          "/checkout",
          "/wishlist",
          "/login",
          "/signup",
          "/forgot-password",
          "/reset-password",
          "/order-success",
          "/order-failed",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
