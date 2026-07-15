import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import ProductDetailsTwo from "@/components/ProductDetailsTwo";
import { notFound } from "next/navigation";

const BASE_URL = "https://api.hetdcl.com";

export const revalidate = 30;

async function getProductDetail(id) {
  try {
    const res = await fetch(`${BASE_URL}/api/v1.0/customers/products/${id}/`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

function plainText(value = "") {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductDetail(id);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description =
    plainText(product.short_description || product.description).slice(0, 160) ||
    `Buy ${product.name} online from SobarbazarBD with delivery across Bangladesh.`;
  const image = product.images?.[0]?.image || product.image;

  return {
    title: product.name,
    description,
    alternates: { canonical: `/shop/${id}` },
    openGraph: {
      type: "website",
      title: product.name,
      description,
      url: `/shop/${id}`,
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

const ProductDetailPage = async ({ params }) => {
  const { id } = await params;
  const product = await getProductDetail(id);

  if (!product) notFound();

  const defaultVariant = product.variants?.find(v => v.is_default) || product.variants?.[0];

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
      {/* Pass discountText as a prop if needed */}
      <ProductDetailsTwo product={product} discountText={discountText} />
    </>
  );
};

export default ProductDetailPage;
