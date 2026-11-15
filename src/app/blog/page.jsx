import Blog from "@/components/Blog";
import Breadcrumb from "@/components/Breadcrumb";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Shopping Guides & Updates - SobarbazarBD",
  description: "Shopping guides, product updates, and useful tips from SobarbazarBD.",
};

const page = () => {
  return (
    <>
      {/* ColorInit */}
      <ColorInit color={true} />

      {/* ScrollToTop */}
      <ScrollToTopInit color='#FA6400' />

      {/* Breadcrumb */}
      <Breadcrumb title={"Blog"} />

      {/* Blog */}
      <Blog />

      
    </>
  );
};

export default page;
