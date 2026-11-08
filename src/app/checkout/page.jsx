import Breadcrumb from "@/components/Breadcrumb";
import Checkout from "@/components/Checkout";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  title: "Checkout - SobarbazarBD",
  description: "Complete your SobarbazarBD order securely.",
  robots: { index: false, follow: false },
};

const page = () => {
  return (
    <>
     

      {/* ScrollToTop */}
      <ScrollToTopInit color='#FA6400' />

     



      {/* Breadcrumb */}
      <Breadcrumb title={"Checkout"} />

      {/* Checkout */}
      <Checkout />

    
    </>
  );
};

export default page;
