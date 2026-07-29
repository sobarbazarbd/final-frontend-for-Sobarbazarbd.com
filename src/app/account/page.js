import Account from "@/components/Account";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  title: "Seller Registration - SobarbazarBD",
  description: "Create your SobarbazarBD seller account and start selling online.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <>
      <ColorInit color={false} />
      <ScrollToTopInit color="#299E60" />
      <Account />
    </>
  );
}
