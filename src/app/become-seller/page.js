import BecomeSeller from "@/components/BecomeSeller";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  title: "Become a Seller - SobarbazarBD",
  description: "Join SobarbazarBD and grow your business as a trusted seller.",
};

export default function BecomeSellerPage() {
  return (
    <>
      <ColorInit color={false} />
      <ScrollToTopInit color="#299E60" />
      <BecomeSeller />
    </>
  );
}
