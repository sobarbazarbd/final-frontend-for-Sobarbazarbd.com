import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import Breadcrumb from "@/components/Breadcrumb";
import ExclusiveProductDetail from "@/components/ExclusiveProductDetail";

const BASE_URL = "https://api.hetdcl.com";

async function getExclusiveProduct(id) {
  const res = await fetch(`${BASE_URL}/api/v1.0/customers/exclusive/${id}/`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.data ?? json ?? null;
}

const ExclusiveProductPage = async ({ params }) => {
  const { id } = await params;
  const product = await getExclusiveProduct(id);

  if (!product) return <div className="py-80 text-center">Product not found.</div>;

  return (
    <>
      <ColorInit color={false} />
      <ScrollToTopInit color="#299E60" />
      <Breadcrumb title={product.name} />
      <ExclusiveProductDetail product={product} />
    </>
  );
};

export default ExclusiveProductPage;
