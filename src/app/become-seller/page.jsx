import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";
import Breadcrumb from "@/components/Breadcrumb";
import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/become-seller" },
  title: "Become a Seller - SobarbazarBD",
  description: "Join SobarbazarBD as a supplier and grow your business.",
};

const BecomeSeller = () => {
  return (
    <>
      <ColorInit color={true} />
      <ScrollToTopInit color="#299E60" />
      <Breadcrumb title="Become a Seller" />

      <section className="py-80">
        <div className="container container-lg">

          {/* Hero */}
          <div className="text-center mb-64">
            <span className="badge bg-main-50 text-main-600 px-20 py-8 rounded-pill text-sm fw-medium mb-16 d-inline-block">
              Join Our Marketplace
            </span>
            <h2 className="mb-16">Start Selling on SobarbazarBD</h2>
            <p className="text-gray-600 text-xl mx-auto" style={{ maxWidth: 600 }}>
              Reach thousands of customers across Bangladesh. Set up your store in minutes and start earning today.
            </p>
            <Link
              href="/account"
              className="btn btn-main rounded-pill py-16 px-48 text-lg mt-32 d-inline-flex align-items-center gap-8"
            >
              <i className="ph ph-storefront" />
              Register as Seller/Store Owner
            </Link>
          </div>

          {/* Steps */}
          <div className="row g-24 mb-64">
            {[
              { icon: "ph-user-plus", step: "01", title: "Create Account", desc: "Sign up as a supplier and complete your store profile with your business details." },
              { icon: "ph-package", step: "02", title: "Add Products", desc: "Upload your products with photos, descriptions, pricing, and stock levels." },
              { icon: "ph-check-circle", step: "03", title: "Get Approved", desc: "Our admin team reviews and approves your products to go live on the marketplace." },
              { icon: "ph-currency-circle-dollar", step: "04", title: "Start Earning", desc: "Customers place orders, you fulfil them, and receive payment directly." },
            ].map(({ icon, step, title, desc }) => (
              <div key={step} className="col-lg-3 col-sm-6">
                <div className="text-center p-32 border border-gray-100 rounded-16 h-100 hover-border-main-600 transition-2">
                  <div className="w-72 h-72 bg-main-50 rounded-circle flex-center mx-auto mb-20 position-relative">
                    <i className={`ph ${icon} text-main-600 text-3xl`} />
                    <span
                      className="position-absolute bg-main-600 text-white rounded-circle flex-center fw-bold text-sm"
                      style={{ width: 24, height: 24, top: 0, right: 0 }}
                    >
                      {step}
                    </span>
                  </div>
                  <h5 className="mb-12">{title}</h5>
                  <p className="text-gray-600 text-sm mb-0">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="row g-24 mb-64">
            <div className="col-lg-6">
              <div className="bg-main-50 rounded-16 p-40 h-100">
                <h4 className="mb-24">Why Sell With Us?</h4>
                <ul className="list-unstyled mb-0">
                  {[
                    "Access to thousands of active buyers across Bangladesh",
                    "Easy-to-use supplier dashboard to manage products & orders",
                    "Real-time stock management and order notifications",
                    "Secure payment processing and fast payouts",
                    "Dedicated support team to help you grow",
                    "Promotional opportunities through flash sales and featured listings",
                  ].map((benefit) => (
                    <li key={benefit} className="d-flex align-items-start gap-12 mb-16">
                      <span className="w-24 h-24 bg-main-600 text-white rounded-circle flex-center flex-shrink-0 mt-2">
                        <i className="ph ph-check text-sm" />
                      </span>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="border border-gray-100 rounded-16 p-40 h-100">
                <h4 className="mb-24">Requirements</h4>
                <ul className="list-unstyled mb-32">
                  {[
                    "Valid NID or trade license",
                    "Active bank account or mobile banking (bKash / Nagad)",
                    "Product photos (minimum 1 per product)",
                    "Commitment to fulfil orders within agreed timeframe",
                  ].map((req) => (
                    <li key={req} className="d-flex align-items-start gap-12 mb-16">
                      <span className="w-24 h-24 bg-gray-100 rounded-circle flex-center flex-shrink-0 mt-2">
                        <i className="ph ph-info text-gray-600 text-sm" />
                      </span>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className="btn btn-main rounded-pill py-14 px-40 w-100 text-center"
                >
                  Apply Now →
                </Link>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="text-center mb-32">
            <h4>Frequently Asked Questions</h4>
          </div>
          <div className="row g-24">
            {[
              { q: "Is there a fee to join?", a: "Registration is completely free. We only take a small commission on successful sales." },
              { q: "How long does approval take?", a: "Product approval usually takes 1–2 business days after submission." },
              { q: "When do I get paid?", a: "Payouts are processed after order delivery is confirmed by the customer." },
              { q: "Can I sell in multiple categories?", a: "Yes, you can list products across any category that your store is approved for." },
            ].map(({ q, a }) => (
              <div key={q} className="col-lg-6">
                <div className="border border-gray-100 rounded-12 p-24">
                  <h6 className="mb-8 fw-semibold">{q}</h6>
                  <p className="text-gray-600 mb-0 text-sm">{a}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default BecomeSeller;
