import Contact from "@/components/Contact";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us - SobarbazarBD",
  description: "Contact SobarbazarBD for shopping support, orders, and seller assistance.",
};

const page = () => {
  return (
    <>
      {/* ColorInit */}
      <ColorInit color={true} />

      {/* ScrollToTop */}
      <ScrollToTopInit color='#FA6400' />


      

      {/* Breadcrumb */}

      {/* Contact */}
      <Contact />

    
    </>
  );
};

export default page;
