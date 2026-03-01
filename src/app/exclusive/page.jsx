import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import Breadcrumb from "@/components/Breadcrumb";
import ExclusiveSection from "@/components/ExclusiveSection";

export const metadata = {
  title: "Exclusive Products - SobarbazarBD",
  description: "Shop exclusive dropshipping products available only on SobarbazarBD",
};

const BASE_URL = "https://api.hetdcl.com";

async function getExclusiveProducts({ page = 1, search = "", minPrice, maxPrice, minRating, ordering } = {}) {
  const params = [`page=${page}`, "page_size=20"];
  if (search) params.push(`search=${encodeURIComponent(search)}`);
  if (minPrice) params.push(`min_price=${minPrice}`);
  if (maxPrice) params.push(`max_price=${maxPrice}`);
  if (minRating) params.push(`min_rating=${minRating}`);
  if (ordering) params.push(`ordering=${ordering}`);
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
  const minPrice = params?.min_price;
  const maxPrice = params?.max_price;
  const minRating = params?.min_rating;
  const ordering = params?.ordering;

  const productsData = await getExclusiveProducts({ 
    page: currentPage, 
    search,
    minPrice,
    maxPrice,
    minRating,
    ordering
  });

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
