import BootstrapInit from "@/helper/BootstrapInit";
import RouteScrollToTop from "@/helper/RouteScrollToTop";
import "./font.css";
import "./globals.scss";
import PhosphorIconInit from "@/helper/PhosphorIconInit";
import { Suspense } from "react";
import HeaderOne from "@/components/Header/HeaderOne";
import NewsletterOne from "@/components/NewsletterOne";
import ShippingOne from "@/components/ShippingOne";
import NavFooterProvider from "@/context/NavFooterProvider";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import Providers from "./providers";
import { ShopModeProvider } from "@/context/ShopModeContext";
import { GeolocationProvider } from "@/context/GeolocationContext";
import { Toaster } from "react-hot-toast";
import FooterOne from "@/components/Footer/FooterOne";
import TawkToWidget from "@/components/TawkToWidget";
// import PreloaderWrapper from "@/components/Preloader/PreloaderWrapper";
import Animation from "@/helper/Animation";
import FloatingCart from "@/components/FloatingCart";
import CategorySidebar from "@/components/CategorySidebar";
import WhatsappFloat from "@/components/WhatsappFloat";
import { API_V1_ORIGIN } from "@/lib/api-origin";

// import CookieConsent from "@/components/CookieConsent";
import I18nProvider from "@/components/I18nProvider";
import { Inter, Quicksand } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-inter",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-quicksand",
});

const SITE_URL = "https://www.sobarbazarbd.com";
const SITE_NAME = "SobarbazarBD";
const SITE_DESCRIPTION =
  "SobarbazarBD - Bangladesh's trusted online shopping marketplace. Shop fashion, electronics, exclusive products, home & kitchen, and more with fast delivery across Bangladesh.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Online Shopping Marketplace in Bangladesh`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "online shopping bangladesh",
    "sobarbazar",
    "sobarbazarbd",
    "ecommerce bangladesh",
    "rakamari",
    "exclusive products bd",
    "fashion bd",
    "electronics bd",
    "home delivery bangladesh",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - Online Shopping Marketplace in Bangladesh`,
    description: SITE_DESCRIPTION,
    locale: "en_BD",
    images: [
      {
        url: "/assets/images/logo/sobarbazarbd-brand.png",
        width: 1024,
        height: 1024,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} - Online Shopping Marketplace in Bangladesh`,
    description: SITE_DESCRIPTION,
    images: ["/assets/images/logo/sobarbazarbd-brand.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon-48x48.png",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: [
    "Sobarbazar BD",
    "Sobar Bazar BD",
    "Sobarbazar",
    "সবার বাজার বিডি",
    "সবারবাজারবিডি",
  ],
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/shop?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: ["Sobarbazar BD", "Sobar Bazar BD", "সবার বাজার বিডি"],
  legalName: "SobarbazarBD",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/images/logo/sobarbazarbd-brand.png`,
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Muktijoddha K S Tower, Sector-12, Uttara",
    addressLocality: "Dhaka",
    postalCode: "1230",
    addressCountry: "BD",
  },
  telephone: "+8801348080750",
  sameAs: [
    "https://www.facebook.com/sobarbazarbd",
    "https://www.instagram.com/sobarbazarbd",
  ],
};

const siteNavigationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    { "@type": "SiteNavigationElement", position: 1, name: "Home", url: `${SITE_URL}/` },
    { "@type": "SiteNavigationElement", position: 2, name: "Exclusive", url: `${SITE_URL}/exclusive` },
    { "@type": "SiteNavigationElement", position: 3, name: "Shop", url: `${SITE_URL}/shop` },
    { "@type": "SiteNavigationElement", position: 4, name: "Store", url: `${SITE_URL}/vendor` },
    { "@type": "SiteNavigationElement", position: 5, name: "RAKAMARI", url: `${SITE_URL}/rokomari` },
    { "@type": "SiteNavigationElement", position: 6, name: "Blog", url: `${SITE_URL}/blog` },
    { "@type": "SiteNavigationElement", position: 7, name: "About Us", url: `${SITE_URL}/about-us` },
    { "@type": "SiteNavigationElement", position: 8, name: "Contact Us", url: `${SITE_URL}/contact` },
    { "@type": "SiteNavigationElement", position: 9, name: "Become a Seller", url: `${SITE_URL}/become-seller` },
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const API_BASE = API_V1_ORIGIN;

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 4500) {
  try {
    const res = await fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function RootLayout({ children }) {
  let navData = null;
  try {
    const [navJson, exclusiveJson] = await Promise.all([
      fetchJsonWithTimeout(`${API_BASE}/base/navbar-data/`, {
        // Navigation taxonomy changes far less often than product stock or pricing.
        // Keeping this shared layout cache warm prevents every public route from
        // regenerating the same menu data once per minute.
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
        { next: { revalidate: 3600 } }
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
    <html lang="en" className={`${inter.variable} ${quicksand.variable}`} suppressHydrationWarning>
      <head>
        {/* Remove browser-extension injected attributes before React hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var a=document.querySelectorAll('[bis_skin_checked]');for(var i=0;i<a.length;i++){a[i].removeAttribute('bis_skin_checked');}}catch(e){}})();`,
          }}
        />
        {/* JSON-LD structured data: helps Google understand the site, enables sitelinks search box, sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationJsonLd) }}
        />
        {/* Google Search Console verification — replace VERIFICATION_CODE with your actual code */}
        <meta name="google-site-verification" content="EBfa65MXtbUSMQl1DBnF1NwTN8BGB6B0Ht6ACYqU-1g" />
        {/* Google Tag Manager (Stape) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://boztcmtf.usb.stape.io/5boztcmtf.js?"+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','7=DxBQJCA3QjYhNy5QOEIkRBBJX01F');`,
          }}
        />
        {/* End Google Tag Manager (Stape) */}
        {/* Google Tag Manager (GTM-TGCC3L8K) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TGCC3L8K');`,
          }}
        />
        {/* End Google Tag Manager (GTM-TGCC3L8K) */}
        {/* Google Tag Manager (GTM-T93X9VNP) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-T93X9VNP');`,
          }}
        />
        {/* End Google Tag Manager (GTM-T93X9VNP) */}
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
        {/* Google Tag Manager (noscript) - GTM-T93X9VNP */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T93X9VNP"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) - GTM-T93X9VNP */}
        <BootstrapInit />
        <Toaster position="top-right" />
        <PhosphorIconInit />
        <RouteScrollToTop />
        <Animation />
        {/* <PreloaderWrapper> */}
          <I18nProvider>
          <ShopModeProvider>
            <NavFooterProvider initialData={navData}>
              <Providers>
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
                  {/* <CookieConsent /> */}
                </CartProvider>
                </GeolocationProvider>
              </AuthProvider>
              </Providers>
            </NavFooterProvider>
            <TawkToWidget />
          </ShopModeProvider>
          </I18nProvider>
        {/* </PreloaderWrapper> */}
      </body>
    </html>
  );
}
