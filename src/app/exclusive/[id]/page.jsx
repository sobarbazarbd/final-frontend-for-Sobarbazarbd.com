import ColorInit from "@/helper/ColorInit";
import { API_ORIGIN } from "@/lib/api-origin";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import Breadcrumb from "@/components/Breadcrumb";
import ExclusiveProductDetail from "@/components/ExclusiveProductDetail";
import { notFound, permanentRedirect } from "next/navigation";
import { getExclusiveUrl, parseExclusiveId } from "@/lib/exclusive-url";
import { cache } from "react";

const BASE_URL = API_ORIGIN;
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
  const { id: slug } = await params;
  const id = parseExclusiveId(slug);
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
    title: `${product.name} Price in Bangladesh`,
    description,
    alternates: { canonical: getExclusiveUrl(product) },
    openGraph: {
      type: "website",
      title: product.name,
      description,
      url: getExclusiveUrl(product),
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
  const { id: slug } = await params;
  const id = parseExclusiveId(slug);
  const product = await getExclusiveProduct(id);

  if (!product) notFound();
  // Consolidate old numeric /exclusive/303 links onto the keyword slug URL.
  if (/^\d+$/.test(slug)) permanentRedirect(getExclusiveUrl(product));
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
          url: `${SITE_URL}${getExclusiveUrl(product)}`,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Exclusive Products", item: `${SITE_URL}/exclusive` }, { "@type": "ListItem", position: 3, name: product.name, item: `${SITE_URL}${getExclusiveUrl(product)}` }] }).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: `What is the price of ${product.name} in Bangladesh?`, acceptedAnswer: { "@type": "Answer", text: currentPrice ? `The price of ${product.name} at SobarbazarBD is ৳${currentPrice}. Delivery charge is shown at checkout.` : `See the current price of ${product.name} on this page. Delivery charge is shown at checkout.` } }, { "@type": "Question", name: "Is cash on delivery available?", acceptedAnswer: { "@type": "Answer", text: "Cash on delivery availability is shown at checkout for your delivery address in Bangladesh." } }] }).replace(/</g, "\\u003c") }} />
      <Breadcrumb title={product.name} headingTag="p" />
      <ExclusiveProductDetail product={product} />
    </>
  );
};

export default ExclusiveProductPage;
