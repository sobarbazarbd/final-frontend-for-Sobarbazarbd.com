import BootstrapInit from "@/helper/BootstrapInit";
import RouteScrollToTop from "@/helper/RouteScrollToTop";
import "./font.css";
import "./globals.scss";
import PhosphorIconInit from "@/helper/PhosphorIconInit";
import { Suspense } from "react";
import MetaPixel from "@/components/MetaPixel";
import HeaderOne from "@/components/Header/HeaderOne";
import NewsletterOne from "@/components/NewsletterOne";
import ShippingOne from "@/components/ShippingOne";
import "./dashboard/dashboard.css";
import NavFooterProvider from "@/context/NavFooterProvider";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { ShopModeProvider } from "@/context/ShopModeContext";
import { GeolocationProvider } from "@/context/GeolocationContext";
import { Toaster } from "react-hot-toast";
import FooterOne from "@/components/Footer/FooterOne";
import TawkToWidget from "@/components/TawkToWidget";
import PreloaderWrapper from "@/components/Preloader/PreloaderWrapper";
import Animation from "@/helper/Animation";
import FloatingCart from "@/components/FloatingCart";

export const metadata = {
  title: "SobazarBd - Online Shopping Complex",
  description: "SobazarBd - Online Shopping Complex",
};

export default async function RootLayout({ children }) {
  let navData = null;
  try {
    const [navRes, homeRes] = await Promise.all([
      fetch("https://api.hetdcl.com/api/v1.0/base/navbar-data/", { cache: "force-cache" }).catch(() => null),
      fetch("https://api.hetdcl.com/api/v1.0/base/home-page-data/", { next: { revalidate: 300 } }).catch(() => null),
    ]);

    let categories = [];
    let ownerInfo = null;

    if (navRes && navRes.ok) {
      const navJson = await navRes.json();
      navData = navJson?.data ?? null;
      ownerInfo = navData?.owner_info ?? null;
      categories = navData?.categories ?? [];
    }

    // If categories are empty from navbar API, fallback to home-page-data categories
    if (categories.length === 0 && homeRes && homeRes.ok) {
      const homeJson = await homeRes.json();
      categories = homeJson?.data?.categories ?? [];
      if (!ownerInfo) ownerInfo = homeJson?.data?.owner_info ?? null;
    }

    // Fetch exclusive (RAKAMARI) categories
    let exclusiveCategories = [];
    try {
      const excRes = await fetch("https://api.hetdcl.com/api/v1.0/customers/exclusive/categories/", { next: { revalidate: 3600 } });
      if (excRes.ok) {
        const excJson = await excRes.json();
        exclusiveCategories = excJson?.data ?? [];
      }
    } catch {}

    navData = { ...(navData ?? {}), owner_info: ownerInfo, categories, exclusive_categories: exclusiveCategories };
  } catch (e) {
    navData = null;
  }

  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <BootstrapInit />
        <Toaster position="top-right" />
        <PhosphorIconInit />
        <RouteScrollToTop />
        <Animation />
        <PreloaderWrapper>
          <ShopModeProvider>
            <NavFooterProvider initialData={navData}>
              <AuthProvider>
                <GeolocationProvider>
                <CartProvider>
                  <HeaderOne />
                  {children}
                  <ShippingOne />
                  <NewsletterOne />
                  <FooterOne />
                  <FloatingCart />
                </CartProvider>
                </GeolocationProvider>
              </AuthProvider>
            </NavFooterProvider>
            <TawkToWidget />
          </ShopModeProvider>
        </PreloaderWrapper>
      </body>
    </html>
  );
}
