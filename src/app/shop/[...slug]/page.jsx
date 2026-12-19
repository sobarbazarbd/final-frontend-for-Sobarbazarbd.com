import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import ProductDetailsTwo from "@/components/ProductDetailsTwo";
import { notFound, permanentRedirect } from "next/navigation";
import { getProductUrl } from "@/lib/product-url";
import { API_ORIGIN } from "@/lib/api-origin";

const BASE_URL = API_ORIGIN;
const SITE_URL = "https://www.sobarbazarbd.com";

// Category landing data is public catalogue content. Detail and checkout flows
// still fetch live stock and final prices independently.
export const revalidate = 120;

async function getProductDetail(id) {
  try {
    const res = await fetch(`${BASE_URL}/api/v1.0/customers/products/${id}/`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

function plainText(value = "") {
  return typeof value === "string"
    ? value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    : "";
}

function absoluteAssetUrl(value) {
  if (!value) return undefined;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("/media/")) return `${BASE_URL}${value}`;
  if (value.startsWith("/")) return `${SITE_URL}${value}`;
  return value;
}

function getProductId(slug) {
  const value = Array.isArray(slug) ? slug.at(-1) : slug;
  const match = String(value ?? "").match(/(?:^|-)(\d+)$/);
  return match?.[1] ?? null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const id = getProductId(slug);
  const product = id ? await getProductDetail(id) : null;

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description =
    (plainText(product.short_description) || plainText(product.description)).slice(0, 160) ||
    `Buy ${product.name} online from SobarbazarBD with delivery across Bangladesh.`;
  const image = absoluteAssetUrl(product.images?.[0]?.image || product.image);

  return {
    title: `${product.name} Price in Bangladesh`,
    description,
    alternates: { canonical: getProductUrl(product) },
    openGraph: {
      type: "website",
      title: product.name,
      description,
      url: getProductUrl(product),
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

const ProductDetailContent = async ({ productId }) => {
  const product = await getProductDetail(productId);

  if (!product) notFound();

  const defaultVariant = product.variants?.find(v => v.is_default) || product.variants?.[0];
  const image = absoluteAssetUrl(product.images?.[0]?.image || product.image);
  const description = plainText(product.short_description) || plainText(product.description);
  const currentPrice = defaultVariant?.final_price ?? defaultVariant?.price;
  const stock = defaultVariant?.available_stock ?? defaultVariant?.stock;
  const hasValidPrice = currentPrice != null && currentPrice !== "" &&
    Number.isFinite(Number(currentPrice)) && Number(currentPrice) >= 0;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: image ? [image] : undefined,
    description: description || undefined,
    sku: defaultVariant?.sku || String(product.id),
    brand: product.brand?.name
      ? {
          "@type": "Brand",
          name: product.brand.name,
        }
      : undefined,
    offers: hasValidPrice
      ? {
          "@type": "Offer",
          url: `${SITE_URL}${getProductUrl(product)}`,
          priceCurrency: "BDT",
          price: String(currentPrice),
          availability: stock == null
            ? undefined
            : Number(stock) > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
        }
      : undefined,
    aggregateRating: Number(product.rating) > 0 && Number(product.review_count) > 0
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.review_count,
        }
      : undefined,
  };

  // Example: Prepare discount display string if needed
  let discountText = "";
  if (defaultVariant?.discount) {
    const d = defaultVariant.discount;
    if (d.is_percentage) {
      discountText = `-${d.value}%`;
    } else {
      discountText = `-৳${d.value}`;
    }
  }

  return (
    <>
      <ColorInit color={false} />
      <ScrollToTopInit color='#E0392B' />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c") }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop` }, { "@type": "ListItem", position: 3, name: product.name, item: `${SITE_URL}${getProductUrl(product)}` }] }).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: `What is the price of ${product.name} in Bangladesh?`, acceptedAnswer: { "@type": "Answer", text: hasValidPrice ? `The price of ${product.name} at SobarbazarBD is ৳${currentPrice}. Delivery charge is shown at checkout.` : `See the current price of ${product.name} on this page. Delivery charge is shown at checkout.` } }, { "@type": "Question", name: "Is cash on delivery available?", acceptedAnswer: { "@type": "Answer", text: "Cash on delivery availability is shown at checkout for your delivery address in Bangladesh." } }] }).replace(/</g, "\\u003c") }} />
      {/* Pass discountText as a prop if needed */}
      <ProductDetailsTwo product={product} discountText={discountText} />
    </>
  );
};

const ProductDetailPage = async ({ params }) => {
  const { slug } = await params;
  const id = getProductId(slug);
  if (!id) notFound();

  // Preserve old /shop/37 links while consolidating SEO signals on the
  // readable store-name/product-name URL.
  if (Array.isArray(slug) && slug.length === 1) {
    const product = await getProductDetail(id);
    if (!product) notFound();
    permanentRedirect(getProductUrl(product));
  }

  return <ProductDetailContent productId={id} />;
};

export default ProductDetailPage;
