import Script from "next/script";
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
import CategorySidebar from "@/components/CategorySidebar";
import WhatsappFloat from "@/components/WhatsappFloat";
import CookieConsent from "@/components/CookieConsent";
import I18nProvider from "@/components/I18nProvider";
import { Inter, Quicksand } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-quicksand",
});

export const metadata = {
  title: "SobazarBd - Online Shopping Complex",
  description: "SobazarBd - Online Shopping Complex",
};

const API_BASE = "https://api.hetdcl.com/api/v1.0";

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async function RootLayout({ children }) {
  let navData = null;
  try {
    const [navJson, exclusiveJson] = await Promise.all([
      fetchJsonWithTimeout(`${API_BASE}/base/navbar-data/`, {
        next: { revalidate: 900 },
      }),
      fetchJsonWithTimeout(`${API_BASE}/customers/exclusive/categories/`, {
        next: { revalidate: 3600 },
      }),
    ]);

    const navPayload = navJson?.data ?? null;
    let categories = navPayload?.categories ?? [];
    const ownerInfo = navPayload?.owner_info ?? null;

    // Lightweight fallback only when navbar categories are unavailable.
    if (!Array.isArray(categories) || categories.length === 0) {
      const categoryJson = await fetchJsonWithTimeout(
        `${API_BASE}/stores/categories/?pagination=0`,
        { next: { revalidate: 1800 } }
      );
      categories = categoryJson?.data ?? [];
    }

    const exclusiveCategories = exclusiveJson?.data ?? [];

    navData = {
      ...(navPayload ?? {}),
      owner_info: ownerInfo,
      categories,
      exclusive_categories: exclusiveCategories,
    };
  } catch (e) {
    navData = null;
  }

  return (
    <html lang="en" className={`${inter.variable} ${quicksand.variable}`}>
      <head>
        {/* Google Tag Manager (Stape) */}
        <Script
          id="gtm-stape-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://boztcmtf.usb.stape.io/5boztcmtf.js?"+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','7=DxBQJCA3QjYhNy5QOEIkRBBJX01F');`,
          }}
        />
        {/* End Google Tag Manager (Stape) */}
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TGCC3L8K');`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body suppressHydrationWarning={true}>
        {/* Google Tag Manager (noscript) - Stape */}
        <noscript>
          <iframe
            src="https://boztcmtf.usb.stape.io/ns.html?id=GTM-TGCC3L8K"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) - Stape */}
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TGCC3L8K"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <BootstrapInit />
        <Toaster position="top-right" />
        <PhosphorIconInit />
        <RouteScrollToTop />
        <Animation />
        <PreloaderWrapper>
          <I18nProvider>
          <ShopModeProvider>
            <NavFooterProvider initialData={navData}>
              <AuthProvider>
                <GeolocationProvider>
                <CartProvider>
                  <CategorySidebar />
                  <div className="page-wrapper-with-sidebar">
                    <HeaderOne />
                    {children}
                    <ShippingOne />
                    <NewsletterOne />
                    <FooterOne />
                  </div>
                  <FloatingCart />
                  <WhatsappFloat />
                  <CookieConsent />
                </CartProvider>
                </GeolocationProvider>
              </AuthProvider>
            </NavFooterProvider>
            <TawkToWidget />
          </ShopModeProvider>
          </I18nProvider>
        </PreloaderWrapper>
      </body>
    </html>
  );
}
