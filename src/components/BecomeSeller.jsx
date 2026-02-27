"use client";

import React from "react";
import Link from "next/link";

/* ─────────────────────────────────────────────
   1. HERO SECTION
   ───────────────────────────────────────────── */
const SellerHero = () => (
  <section
    className="position-relative z-1 overflow-hidden"
    style={{
      background: "#eefff7",
      minHeight: "520px",
    }}
  >
    {/* Decorative circles */}
    <div
      className="position-absolute rounded-circle"
      style={{
        width: "400px",
        height: "400px",
        background: "rgba(41, 158, 96, 0.08)",
        top: "-100px",
        right: "-100px",
        borderRadius: "50%",
      }}
    />
    <div
      className="position-absolute rounded-circle"
      style={{
        width: "300px",
        height: "300px",
        background: "rgba(41, 158, 96, 0.06)",
        bottom: "-80px",
        left: "-80px",
        borderRadius: "50%",
      }}
    />

    <div className="container container-lg position-relative z-1">
      <div className="row align-items-center" style={{ minHeight: "520px" }}>
        <div className="col-lg-7 py-80">
          <span
            className="d-inline-block px-16 py-6 rounded-pill text-sm fw-medium mb-20"
            style={{
              background: "rgba(41, 158, 96, 0.15)",
              color: "var(--main-600)",
              border: "1px solid rgba(41, 158, 96, 0.3)",
            }}
          >
            Trusted Multi-Vendor Marketplace
          </span>
          <h1
            className="fw-bold mb-16"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.25, color: "var(--main-600)" }}
          >
            Grow Your Business with
            <span style={{ color: "var(--main-600)" }}> SobarbazarBD</span>
          </h1>
          <p className="mb-8" style={{ fontSize: "20px", color: "#2d4a3e" }}>
            Your products, our platform — unlimited opportunities.
          </p>
          <p
            className="mb-40"
            style={{ fontSize: "16px", color: "#5a6e64", maxWidth: "520px" }}
          >
            Join thousands of sellers already growing their business on
            Bangladesh's trusted online supermarket and multi-vendor marketplace.
            No technical skills needed.
          </p>
          <div className="d-flex flex-wrap gap-16">
            <Link
              href="/account"
              className="btn rounded-pill px-32 py-16 fw-semibold text-lg"
              style={{
                background: "var(--main-600)",
                color: "#fff",
                border: "none",
                boxShadow: "0 4px 20px rgba(41, 158, 96, 0.35)",
              }}
            >
              <i className="ph ph-storefront me-8" />
              Become a Seller
            </Link>
            <a
              href="#how-it-works"
              className="btn rounded-pill px-32 py-16 fw-semibold text-lg text-main-600"
              style={{
                background: "transparent",
                border: "1.5px solid var(--main-600)",
              }}
            >
              <i className="ph ph-play-circle me-8" />
              Learn How It Works
            </a>
          </div>
        </div>
        <div className="col-lg-5 d-none d-lg-flex justify-content-center align-items-center">
          <div
            className="text-center"
            style={{
              background: "rgba(41,158,96,0.06)",
              borderRadius: "24px",
              border: "1px solid rgba(41,158,96,0.12)",
              padding: "48px 32px",
            }}
          >
            <div className="d-flex justify-content-center gap-24 mb-32">
              <div className="text-center">
                <h3 className="fw-bold mb-4" style={{ color: "var(--main-600)" }}>
                  185+
                </h3>
                <span style={{ color: "#8fa89b", fontSize: "13px" }}>
                  Active Stores
                </span>
              </div>
              <div
                style={{
                  width: "1px",
                  background: "rgba(41,158,96,0.15)",
                }}
              />
              <div className="text-center">
                <h3 className="fw-bold mb-4" style={{ color: "var(--main-600)" }}>
                  15K+
                </h3>
                <span style={{ color: "#8fa89b", fontSize: "13px" }}>
                  Customers
                </span>
              </div>
              <div
                style={{
                  width: "1px",
                  background: "rgba(41,158,96,0.15)",
                }}
              />
              <div className="text-center">
                <h3 className="fw-bold mb-4" style={{ color: "var(--main-600)" }}>
                  152K
                </h3>
                <span style={{ color: "#8fa89b", fontSize: "13px" }}>
                  Products Sold
                </span>
              </div>
            </div>
            <p style={{ color: "#8fa89b", fontSize: "14px" }}>
              Join a fast-growing community of successful sellers
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   2. WHY SELL ON SOBARBAZARBD
   ───────────────────────────────────────────── */
const whySellPoints = [
  {
    icon: "ph ph-users-three",
    title: "Large Customer Reach",
    text: "Access thousands of active buyers searching for products every day across Bangladesh.",
  },
  {
    icon: "ph ph-code",
    title: "Zero Technical Hassle",
    text: "No coding or tech skills required. We handle the technology — you focus on your products.",
  },
  {
    icon: "ph ph-storefront",
    title: "Online Supermarket + Marketplace",
    text: "SobarbazarBD combines the trust of a supermarket with the reach of a multi-vendor marketplace.",
  },
  {
    icon: "ph ph-shield-check",
    title: "Trusted Platform",
    text: "Customers trust us because we prioritise genuine, quality products on our platform.",
  },
  {
    icon: "ph ph-chart-line-up",
    title: "Business Growth Support",
    text: "Get marketing exposure, promotional campaigns, and tools to help your business grow.",
  },
  {
    icon: "ph ph-heart",
    title: "Genuine Products Only",
    text: "We prefer to provide genuine products because we care for our customers — and your reputation.",
  },
];

const WhySellSection = () => (
  <section className="py-80" style={{ background: "#f8faf9" }}>
    <div className="container container-lg">
      <div className="text-center mb-48 mx-auto" style={{ maxWidth: "640px" }}>
        <span
          className="d-inline-block px-16 py-6 rounded-pill text-sm fw-medium mb-12"
          style={{
            background: "rgba(41, 158, 96, 0.1)",
            color: "var(--main-600)",
          }}
        >
          Why SobarbazarBD?
        </span>
        <h3 className="fw-bold mb-12">Why Sell on SobarbazarBD?</h3>
        <p className="text-gray-600">
          SobarbazarBD is a modern online supermarket and multi-vendor
          marketplace where thousands of customers search for daily and special
          products. Here is why sellers love us.
        </p>
      </div>
      <div className="row g-4">
        {whySellPoints.map((item, i) => (
          <div key={i} className="col-lg-4 col-sm-6">
            <div
              className="bg-white rounded-16 p-32 h-100 border border-gray-100 hover-border-main-600 transition-2"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
            >
              <div
                className="w-56 h-56 rounded-12 flex-center mb-20"
                style={{ background: "rgba(41, 158, 96, 0.1)" }}
              >
                <i
                  className={item.icon}
                  style={{ fontSize: "26px", color: "var(--main-600)" }}
                />
              </div>
              <h6 className="fw-semibold mb-8">{item.title}</h6>
              <p className="text-gray-600 text-sm mb-0">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   3. WHO CAN SELL
   ───────────────────────────────────────────── */
const sellerTypes = [
  {
    icon: "ph ph-warehouse",
    title: "Wholesalers & Retailers",
    desc: "Expand your existing business to online customers.",
  },
  {
    icon: "ph ph-facebook-logo",
    title: "Online & Facebook Sellers",
    desc: "Move from social media to a professional selling platform.",
  },
  {
    icon: "ph ph-hand-heart",
    title: "Homemade & Handmade Sellers",
    desc: "Showcase your handcrafted and homemade products to a bigger audience.",
  },
  {
    icon: "ph ph-buildings",
    title: "Brands & Distributors",
    desc: "List your branded products and reach customers directly.",
  },
  {
    icon: "ph ph-rocket-launch",
    title: "New Entrepreneurs",
    desc: "Starting fresh? SobarbazarBD is the perfect launchpad for your business.",
  },
];

const WhoCanSellSection = () => (
  <section className="py-80">
    <div className="container container-lg">
      <div className="text-center mb-48 mx-auto" style={{ maxWidth: "580px" }}>
        <span
          className="d-inline-block px-16 py-6 rounded-pill text-sm fw-medium mb-12"
          style={{
            background: "rgba(41, 158, 96, 0.1)",
            color: "var(--main-600)",
          }}
        >
          Open for Everyone
        </span>
        <h3 className="fw-bold mb-12">Who Can Sell on SobarbazarBD?</h3>
        <p className="text-gray-600">
          Whether you are a large business or just starting out, everyone is
          welcome to sell on our platform.
        </p>
      </div>
      <div className="row g-4 justify-content-center">
        {sellerTypes.map((item, i) => (
          <div key={i} className="col-lg col-sm-6" style={{ minWidth: "220px" }}>
            <div
              className="text-center p-24 rounded-16 h-100 border border-gray-100 hover-border-main-600 transition-2"
              style={{ background: "#fff" }}
            >
              <div
                className="w-64 h-64 rounded-circle flex-center mx-auto mb-16"
                style={{
                  background: "rgba(41, 158, 96, 0.08)",
                  border: "2px solid rgba(41, 158, 96, 0.15)",
                }}
              >
                <i
                  className={item.icon}
                  style={{ fontSize: "28px", color: "var(--main-600)" }}
                />
              </div>
              <h6 className="fw-semibold mb-8 text-sm">{item.title}</h6>
              <p className="text-gray-600 text-xs mb-0">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   4. HOW TO BECOME A SELLER (STEPS)
   ───────────────────────────────────────────── */
const steps = [
  { num: "01", title: "Click 'Become a Seller'", desc: "Visit our website and click the Become a Seller button to get started." },
  { num: "02", title: "Create an Account", desc: "Sign up with your email or phone number to create your seller account." },
  { num: "03", title: "Fill Registration Form", desc: "Provide your store name, business details, and accurate information." },
  { num: "04", title: "Submit for Review", desc: "Submit your application. Our team will review your information carefully." },
  { num: "05", title: "Get Approved", desc: "Once verified, you will receive approval from the SobarbazarBD team." },
  { num: "06", title: "Access Seller Dashboard", desc: "Log in to your personalised seller dashboard to manage everything." },
  { num: "07", title: "Add Products & Start Selling", desc: "Upload your products, set prices, and start receiving orders." },
];

const StepsNewSection = () => (
  <section
    id="how-it-works"
    className="py-80"
    style={{ background: "#f8faf9" }}
  >
    <div className="container container-lg">
      <div className="text-center mb-48 mx-auto" style={{ maxWidth: "580px" }}>
        <span
          className="d-inline-block px-16 py-6 rounded-pill text-sm fw-medium mb-12"
          style={{
            background: "rgba(41, 158, 96, 0.1)",
            color: "var(--main-600)",
          }}
        >
          Simple Process
        </span>
        <h3 className="fw-bold mb-12">How to Become a Seller</h3>
        <p className="text-gray-600">
          Start selling in 7 simple steps. No technical knowledge needed.
        </p>
      </div>

      <div className="row g-4">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`${i < 4 ? "col-lg-3" : "col-lg-4"} col-sm-6`}
          >
            <div
              className="bg-white rounded-16 p-24 h-100 position-relative border border-gray-100"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}
            >
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-12 mb-16 fw-bold"
                style={{
                  width: "44px",
                  height: "44px",
                  background: "var(--main-600)",
                  color: "#fff",
                  fontSize: "16px",
                }}
              >
                {step.num}
              </div>
              <h6 className="fw-semibold mb-8">{step.title}</h6>
              <p className="text-gray-600 text-sm mb-0">{step.desc}</p>
              {i < steps.length - 1 && (
                <i
                  className="ph ph-arrow-right d-none d-lg-block position-absolute"
                  style={{
                    right: "-20px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontSize: "20px",
                    color: "var(--main-600)",
                    opacity: 0.4,
                    zIndex: 2,
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   5. BENEFITS OF SELLING
   ───────────────────────────────────────────── */
const benefits = [
  { icon: "ph ph-gift", title: "Free Registration", desc: "No registration fees — start selling without any upfront cost." },
  { icon: "ph ph-chart-bar", title: "Easy Dashboard", desc: "Manage orders, track stock, and view earnings from one simple dashboard." },
  { icon: "ph ph-truck", title: "Delivery Support", desc: "Use our delivery network to ship products to customers across Bangladesh." },
  { icon: "ph ph-credit-card", title: "Secure Payments", desc: "Receive your earnings safely and on time through our secure payment system." },
  { icon: "ph ph-megaphone", title: "Marketing Support", desc: "Get featured in SobarbazarBD campaigns, promotions, and special offers." },
  { icon: "ph ph-storefront", title: "Your Own Online Shop", desc: "Get a dedicated seller profile and shop page — your identity, your brand." },
  { icon: "ph ph-gear", title: "No Tech Worries", desc: "We handle all the technology. You just upload products and start selling." },
];

const BenefitsSection = () => (
  <section className="py-80">
    <div className="container container-lg">
      <div className="text-center mb-48 mx-auto" style={{ maxWidth: "580px" }}>
        <span
          className="d-inline-block px-16 py-6 rounded-pill text-sm fw-medium mb-12"
          style={{
            background: "rgba(41, 158, 96, 0.1)",
            color: "var(--main-600)",
          }}
        >
          Seller Benefits
        </span>
        <h3 className="fw-bold mb-12">Benefits of Selling on SobarbazarBD</h3>
        <p className="text-gray-600">
          Everything you need to run and grow a successful online business.
        </p>
      </div>

      <div className="row g-4">
        {benefits.map((item, i) => (
          <div key={i} className="col-lg-3 col-sm-6">
            <div className="d-flex gap-16 align-items-start p-20 rounded-12 h-100 bg-white border border-gray-100 hover-border-main-600 transition-2">
              <div
                className="w-48 h-48 rounded-12 flex-center flex-shrink-0"
                style={{ background: "rgba(41, 158, 96, 0.1)" }}
              >
                <i
                  className={item.icon}
                  style={{ fontSize: "22px", color: "var(--main-600)" }}
                />
              </div>
              <div>
                <h6 className="fw-semibold mb-4 text-sm">{item.title}</h6>
                <p className="text-gray-600 text-xs mb-0">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   6. WHY CHOOSE SOBARBAZARBD (Trust)
   ───────────────────────────────────────────── */
const trustPoints = [
  { icon: "ph-fill ph-seal-check", text: "Genuine Product Policy" },
  { icon: "ph-fill ph-handshake", text: "Seller-Friendly System" },
  { icon: "ph-fill ph-lock-key", text: "Secure Payment Processing" },
  { icon: "ph-fill ph-truck", text: "Nationwide Delivery Support" },
  { icon: "ph-fill ph-megaphone", text: "Promotion & Campaign Facilities" },
  { icon: "ph-fill ph-heart", text: "We Care for Sellers & Customers" },
];

const WhyChooseSection = () => (
  <section
    className="py-80"
    style={{
      background: "#eefff7",
    }}
  >
    <div className="container container-lg">
      <div className="row align-items-center gy-4">
        <div className="col-lg-5">
          <span
            className="d-inline-block px-16 py-6 rounded-pill text-sm fw-medium mb-12"
            style={{
              background: "rgba(41, 158, 96, 0.15)",
              color: "var(--main-600)",
            }}
          >
            Trust & Quality
          </span>
          <h3 className="fw-bold mb-16" style={{ color: "#1a1a2e" }}>
            Why Choose SobarbazarBD?
          </h3>
          <p style={{ color: "#5a6e64", fontSize: "16px" }}>
            We believe in building long-term relationships with our sellers.
            Your success is our success. That is why we have built a platform
            that is fair, transparent, and designed to help you grow.
          </p>
          <p
            className="fst-italic mt-20"
            style={{
              color: "var(--main-600)",
              fontSize: "15px",
              borderLeft: "3px solid var(--main-600)",
              paddingLeft: "16px",
            }}
          >
            "We prefer to provide genuine products because we care for you."
          </p>
        </div>
        <div className="col-lg-7">
          <div className="row g-3">
            {trustPoints.map((item, i) => (
              <div key={i} className="col-sm-6">
                <div
                  className="d-flex align-items-center gap-16 p-20 rounded-12"
                  style={{
                    background: "rgba(41,158,96,0.06)",
                    border: "1px solid rgba(41,158,96,0.12)",
                  }}
                >
                  <i
                    className={item.icon}
                    style={{ fontSize: "24px", color: "var(--main-600)" }}
                  />
                  <span className="fw-medium text-sm" style={{ color: "#2d4a3e" }}>
                    {item.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   7. FINAL CTA
   ───────────────────────────────────────────── */
const FinalCTA = () => (
  <section className="py-80">
    <div className="container container-lg">
      <div
        className="text-center rounded-24 py-64 px-24 position-relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, var(--main-600) 0%, #1a7a45 100%)",
        }}
      >
        {/* Decorative */}
        <div
          className="position-absolute rounded-circle"
          style={{
            width: "300px",
            height: "300px",
            background: "rgba(255,255,255,0.06)",
            top: "-80px",
            right: "-60px",
          }}
        />
        <div
          className="position-absolute rounded-circle"
          style={{
            width: "200px",
            height: "200px",
            background: "rgba(255,255,255,0.04)",
            bottom: "-60px",
            left: "-40px",
          }}
        />

        <div className="position-relative z-1" style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h3 className="text-white fw-bold mb-12">
            Ready to Start Your Selling Journey?
          </h3>
          <p className="text-white mb-32" style={{ opacity: 0.85 }}>
            Join SobarbazarBD today and reach thousands of customers. Free
            registration, full support, and unlimited growth potential.
          </p>
          <div className="d-flex flex-wrap gap-16 justify-content-center">
            <Link
              href="/signup"
              className="btn rounded-pill px-32 py-16 fw-semibold text-lg"
              style={{
                background: "#fff",
                color: "var(--main-600)",
                border: "none",
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
              }}
            >
              <i className="ph ph-rocket-launch me-8" />
              Start Selling Today
            </Link>
            <Link
              href="/contact"
              className="btn rounded-pill px-32 py-16 fw-semibold text-lg"
              style={{
                background: "transparent",
                color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.4)",
              }}
            >
              <i className="ph ph-chat-circle-dots me-8" />
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   8. CONTACT INFORMATION
   ───────────────────────────────────────────── */
const ContactSection = () => (
  <section className="pb-80">
    <div className="container container-lg">
      <div
        className="rounded-16 p-40 border border-gray-100"
        style={{ background: "#fafbfc" }}
      >
        <h5 className="fw-semibold mb-24 text-center">Need Help? Contact Us</h5>
        <div className="row g-4 justify-content-center">
          <div className="col-lg-3 col-sm-6">
            <div className="text-center">
              <div
                className="w-48 h-48 rounded-circle flex-center mx-auto mb-12"
                style={{ background: "rgba(41, 158, 96, 0.1)" }}
              >
                <i className="ph ph-phone" style={{ fontSize: "22px", color: "var(--main-600)" }} />
              </div>
              <span className="text-gray-500 text-sm d-block mb-4">Phone</span>
              <a href="tel:+8801713332003" className="fw-semibold text-heading text-sm">
                +8801713-332003
              </a>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="text-center">
              <div
                className="w-48 h-48 rounded-circle flex-center mx-auto mb-12"
                style={{ background: "rgba(41, 158, 96, 0.1)" }}
              >
                <i className="ph ph-envelope" style={{ fontSize: "22px", color: "var(--main-600)" }} />
              </div>
              <span className="text-gray-500 text-sm d-block mb-4">Email</span>
              <a href="mailto:info@sobarbazarbd.com" className="fw-semibold text-heading text-sm">
                info@sobarbazarbd.com
              </a>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="text-center">
              <div
                className="w-48 h-48 rounded-circle flex-center mx-auto mb-12"
                style={{ background: "rgba(41, 158, 96, 0.1)" }}
              >
                <i className="ph ph-map-pin" style={{ fontSize: "22px", color: "var(--main-600)" }} />
              </div>
              <span className="text-gray-500 text-sm d-block mb-4">Location</span>
              <span className="fw-semibold text-heading text-sm">Uttara, Dhaka</span>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="text-center">
              <div
                className="w-48 h-48 rounded-circle flex-center mx-auto mb-12"
                style={{ background: "rgba(41, 158, 96, 0.1)" }}
              >
                <i className="ph ph-at" style={{ fontSize: "22px", color: "var(--main-600)" }} />
              </div>
              <span className="text-gray-500 text-sm d-block mb-4">Social</span>
              <span className="fw-semibold text-heading text-sm">@sobarbazarbd</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────── */
const BecomeSeller = () => {
  return (
    <>
      <SellerHero />
      <WhySellSection />
      <WhoCanSellSection />
      <StepsNewSection />
      <BenefitsSection />
      <WhyChooseSection />
      <FinalCTA />
      <ContactSection />
    </>
  );
};

export default BecomeSeller;
