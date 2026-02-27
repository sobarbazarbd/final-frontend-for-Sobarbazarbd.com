import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import Breadcrumb from "@/components/Breadcrumb";
import ExclusiveSection from "@/components/ExclusiveSection";

export const metadata = {
  title: "Exclusive Products - SobarbazarBD",
  description: "Shop exclusive dropshipping products available only on SobarbazarBD",
};

const BASE_URL = "https://api.hetdcl.com";

async function getExclusiveProducts({ page = 1, search = "" } = {}) {
  const params = [`page=${page}`, "page_size=20"];
  if (search) params.push(`search=${encodeURIComponent(search)}`);
  const url = `${BASE_URL}/api/v1.0/customers/exclusive/?${params.join("&")}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? json ?? null;
  } catch {
    return null;
  }
}

const ExclusivePage = async ({ searchParams }) => {
  const params = await searchParams;
  const currentPage = params?.page ? parseInt(params.page) : 1;
  const search = params?.search || "";

  const productsData = await getExclusiveProducts({ page: currentPage, search });

  return (
    <>
      <ColorInit color={true} />
      <ScrollToTopInit color="#FA6400" />
      <Breadcrumb title="Exclusive Products" />
      <ExclusiveSection
        productsData={productsData}
        currentPage={currentPage}
        search={search}
      />
    </>
  );
};

export default ExclusivePage;
