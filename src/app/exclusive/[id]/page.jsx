import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import Breadcrumb from "@/components/Breadcrumb";
import ExclusiveProductDetail from "@/components/ExclusiveProductDetail";
import { notFound } from "next/navigation";
import { cache } from "react";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";
const SITE_URL = "https://www.sobarbazarbd.com";

const getExclusiveProduct = cache(async (id) => {
  const res = await fetch(`${BASE_URL}/api/v1.0/customers/exclusive/${id}/`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.data ?? json ?? null;
});

function plainText(value = "") {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function getProductImage(product) {
  return (
    product?.image ||
    product?.images?.[0]?.image ||
    product?.product_images?.[0]?.image ||
    product?.product_images?.[0]?.url
  );
}

function absoluteAssetUrl(value) {
  if (!value) return undefined;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("/media/")) return `${BASE_URL}${value}`;
  if (value.startsWith("/")) return `${SITE_URL}${value}`;
  return value;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getExclusiveProduct(id);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description =
    plainText(product.short_description || product.description).slice(0, 160) ||
    `Buy ${product.name} online from SobarbazarBD with delivery across Bangladesh.`;
  const image = absoluteAssetUrl(getProductImage(product));

  return {
    title: product.name,
    description,
    alternates: { canonical: `/exclusive/${id}` },
    openGraph: {
      type: "website",
      title: product.name,
      description,
      url: `/exclusive/${id}`,
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: image ? [image] : undefined,
    },
  };
}

const ExclusiveProductPage = async ({ params }) => {
  const { id } = await params;
  const product = await getExclusiveProduct(id);

  if (!product) notFound();
  const image = absoluteAssetUrl(getProductImage(product));
  const description = plainText(product.short_description || product.description);
  const currentPrice =
    product.display_price || product.selling_price || product.regular_price;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: image ? [image] : undefined,
    description,
    sku: String(product.sku || product.id),
    offers: currentPrice
      ? {
          "@type": "Offer",
          url: `${SITE_URL}/exclusive/${id}`,
          priceCurrency: "BDT",
          price: String(currentPrice),
          availability: Number(product.qty) > 0
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
        }
      : undefined,
  };

  return (
    <>
      <ColorInit color={false} />
      <ScrollToTopInit color="#299E60" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb title={product.name} headingTag="p" />
      <ExclusiveProductDetail product={product} />
    </>
  );
};

export default ExclusiveProductPage;
