import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/wholesale" },
  title: "Wholesale - Coming Soon | SobarbazarBD",
  description: "Wholesale shopping is coming soon on SobarbazarBD.",
};

const WholesaleComingSoonPage = () => {
  return (
    <section
      className="py-120"
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container container-lg text-center">
        <h1 className="mb-16">Wholesale Coming Soon</h1>
        <p className="text-neutral-600 mb-32">
          We are preparing wholesale shopping for bulk buyers. Please check back soon.
        </p>
        <Link
          href="/"
          className="btn btn-main px-32 py-12 rounded-pill"
        >
          Go to Retail Shop
        </Link>
      </div>
    </section>
  );
};

export default WholesaleComingSoonPage;
