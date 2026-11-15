import Breadcrumb from "@/components/Breadcrumb";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy - SobarbazarBD",
  description:
    "Read SobarbazarBD privacy policy. Learn how we collect, use, and protect your personal information.",
};

const page = () => {
  return (
    <>
      <ColorInit color={true} />
      <ScrollToTopInit color="#299E60" />
      <Breadcrumb title="Privacy Policy" />

      <section className="py-80">
        <div className="container container-lg">
          <div className="row gy-4">
            {/* Sidebar */}
            <div className="col-lg-3">
              <div className="border border-gray-100 rounded-16 p-24 position-sticky" style={{ top: "100px" }}>
                <h6 className="mb-16 text-lg">Quick Links</h6>
                <ul className="d-flex flex-column gap-12">
                  {[
                    { label: "Information We Collect", id: "collect" },
                    { label: "How We Use Information", id: "use" },
                    { label: "Information Sharing", id: "sharing" },
                    { label: "Data Security", id: "security" },
                    { label: "Cookies", id: "cookies" },
                    { label: "Your Rights", id: "rights" },
                    { label: "Contact Us", id: "contact" },
                  ].map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-gray-600 hover-text-main-600 text-sm d-flex align-items-center gap-8"
                      >
                        <i className="ph ph-caret-right text-xs" />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-lg-9">
              <div className="border border-gray-100 rounded-24 p-32">
                {/* Header */}
                <div className="mb-40 pb-32 border-bottom border-gray-100">
                  <div className="flex-align gap-16 mb-16">
                    <span className="w-56 h-56 flex-center bg-main-50 text-main-600 rounded-circle text-2xl">
                      <i className="ph-fill ph-shield-check" />
                    </span>
                    <div>
                      <h3 className="mb-4">Privacy Policy</h3>
                      <span className="text-gray-500 text-sm">
                        Last updated: January 2025
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    At SobarbazarBD, we value your privacy and are committed to
                    protecting your personal information. This Privacy Policy
                    explains how we collect, use, disclose, and safeguard your
                    information when you visit our website or use our services.
                  </p>
                </div>

                {/* Section 1 */}
                <div id="collect" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      1
                    </span>
                    <h5 className="mb-0">Information We Collect</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      We collect information that you provide directly to us
                      and information automatically collected when you use our
                      services:
                    </p>
                    <h6 className="text-sm mb-12">Personal Information</h6>
                    <ul className="d-flex flex-column gap-12 mb-24">
                      {[
                        "Full name, email address, and phone number",
                        "Shipping and billing address",
                        "Payment information (processed securely through payment gateways)",
                        "Account login credentials",
                        "Order history and preferences",
                      ].map((text, i) => (
                        <li key={i} className="flex-align gap-8">
                          <span className="w-24 h-24 flex-center bg-main-50 text-main-600 rounded-circle text-xs flex-shrink-0">
                            <i className="ph-fill ph-check" />
                          </span>
                          <span className="text-gray-700 text-sm">{text}</span>
                        </li>
                      ))}
                    </ul>
                    <h6 className="text-sm mb-12">Automatically Collected Information</h6>
                    <ul className="d-flex flex-column gap-12 mb-0">
                      {[
                        "IP address and browser type",
                        "Device information and operating system",
                        "Pages visited and time spent on our website",
                        "Referring website addresses",
                      ].map((text, i) => (
                        <li key={i} className="flex-align gap-8">
                          <span className="w-24 h-24 flex-center bg-main-50 text-main-600 rounded-circle text-xs flex-shrink-0">
                            <i className="ph-fill ph-check" />
                          </span>
                          <span className="text-gray-700 text-sm">{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Section 2 */}
                <div id="use" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      2
                    </span>
                    <h5 className="mb-0">How We Use Your Information</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      We use the information we collect for the following
                      purposes:
                    </p>
                    <div className="row g-3">
                      {[
                        {
                          title: "Order Processing",
                          desc: "To process and fulfill your orders, manage payments, and deliver products to your address.",
                          icon: "ph-fill ph-shopping-cart",
                        },
                        {
                          title: "Customer Support",
                          desc: "To respond to your inquiries, resolve issues, and provide customer service assistance.",
                          icon: "ph-fill ph-headset",
                        },
                        {
                          title: "Personalization",
                          desc: "To personalize your shopping experience and recommend products based on your preferences.",
                          icon: "ph-fill ph-user-focus",
                        },
                        {
                          title: "Communication",
                          desc: "To send order updates, promotional offers, and important service notifications via email or SMS.",
                          icon: "ph-fill ph-chat-circle-dots",
                        },
                      ].map((item, idx) => (
                        <div className="col-sm-6" key={idx}>
                          <div className="bg-gray-50 rounded-16 p-24 h-100">
                            <span className="text-main-600 text-2xl d-block mb-12">
                              <i className={item.icon} />
                            </span>
                            <h6 className="text-sm mb-8">{item.title}</h6>
                            <p className="text-gray-600 text-xs mb-0">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 3 */}
                <div id="sharing" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      3
                    </span>
                    <h5 className="mb-0">Information Sharing & Disclosure</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      We do not sell, trade, or rent your personal information
                      to third parties. We may share your information only in
                      the following circumstances:
                    </p>
                    <ul className="d-flex flex-column gap-12 mb-0">
                      {[
                        "With delivery partners to fulfill your orders.",
                        "With payment processors to complete transactions securely.",
                        "With vendors on our platform who fulfill your product orders.",
                        "When required by law or to comply with legal processes.",
                        "To protect the rights, property, or safety of SobarbazarBD and our users.",
                      ].map((text, i) => (
                        <li key={i} className="flex-align gap-8">
                          <span className="w-24 h-24 flex-center bg-main-50 text-main-600 rounded-circle text-xs flex-shrink-0">
                            <i className="ph-fill ph-check" />
                          </span>
                          <span className="text-gray-700 text-sm">{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Section 4 */}
                <div id="security" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      4
                    </span>
                    <h5 className="mb-0">Data Security</h5>
                  </div>
                  <div className="ps-44">
                    <div className="bg-main-50 rounded-16 p-24">
                      <p className="text-gray-700 mb-12">
                        We implement a variety of security measures to
                        maintain the safety of your personal information:
                      </p>
                      <ul className="d-flex flex-column gap-8 mb-0">
                        {[
                          "SSL encryption for all data transmissions.",
                          "Secure payment processing through trusted payment gateways.",
                          "Regular security audits and vulnerability assessments.",
                          "Access controls to limit employee access to personal data.",
                          "Secure data storage with industry-standard protection.",
                        ].map((text, i) => (
                          <li key={i} className="flex-align gap-8">
                            <span className="w-24 h-24 flex-center bg-white text-main-600 rounded-circle text-xs flex-shrink-0">
                              <i className="ph-fill ph-lock" />
                            </span>
                            <span className="text-gray-700 text-sm">{text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Section 5 */}
                <div id="cookies" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      5
                    </span>
                    <h5 className="mb-0">Cookies & Tracking Technologies</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      We use cookies and similar tracking technologies to
                      enhance your browsing experience. Cookies help us:
                    </p>
                    <div className="border border-gray-100 rounded-16 overflow-hidden">
                      <table className="w-100" style={{ borderCollapse: "collapse" }}>
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="px-24 py-16 text-sm fw-semibold text-gray-900 text-start border-bottom border-gray-100">
                              Cookie Type
                            </th>
                            <th className="px-24 py-16 text-sm fw-semibold text-gray-900 text-start border-bottom border-gray-100">
                              Purpose
                            </th>
                            <th className="px-24 py-16 text-sm fw-semibold text-gray-900 text-start border-bottom border-gray-100">
                              Duration
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["Essential", "Required for website functionality", "Session"],
                            ["Analytics", "Help us understand how visitors use our site", "1 year"],
                            ["Preferences", "Remember your settings and preferences", "1 year"],
                            ["Marketing", "Deliver relevant advertisements", "6 months"],
                          ].map(([type, purpose, duration], idx) => (
                            <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                              <td className="px-24 py-12 text-sm text-gray-700 border-bottom border-gray-100">
                                {type}
                              </td>
                              <td className="px-24 py-12 text-sm text-gray-700 border-bottom border-gray-100">
                                {purpose}
                              </td>
                              <td className="px-24 py-12 text-sm text-gray-700 border-bottom border-gray-100">
                                {duration}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-gray-600 text-sm mt-16 mb-0">
                      You can control cookies through your browser settings.
                      Disabling certain cookies may affect the functionality of
                      our website.
                    </p>
                  </div>
                </div>

                {/* Section 6 */}
                <div id="rights" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      6
                    </span>
                    <h5 className="mb-0">Your Rights</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      You have the following rights regarding your personal
                      data:
                    </p>
                    <div className="row g-3">
                      {[
                        "Access and view your personal information at any time.",
                        "Request correction of inaccurate or incomplete data.",
                        "Request deletion of your account and personal data.",
                        "Opt out of marketing communications at any time.",
                        "Request a copy of the data we hold about you.",
                        "Withdraw consent for data processing.",
                      ].map((text, i) => (
                        <div className="col-sm-6" key={i}>
                          <div className="flex-align gap-8">
                            <span className="w-24 h-24 flex-center bg-main-50 text-main-600 rounded-circle text-xs flex-shrink-0">
                              <i className="ph-fill ph-check" />
                            </span>
                            <span className="text-gray-700 text-sm">{text}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 7 - Contact */}
                <div id="contact">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      7
                    </span>
                    <h5 className="mb-0">Contact Us</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      If you have any questions about this Privacy Policy or
                      our data practices, please contact us:
                    </p>
                    <div className="d-flex flex-wrap gap-16">
                      <a
                        href="/contact"
                        className="btn btn-main rounded-pill py-12 px-24 text-sm fw-medium"
                      >
                        <i className="ph-fill ph-chats-teardrop me-8" />
                        Contact Support
                      </a>
                      <a
                        href="mailto:support24@Sobarbazarbd.com"
                        className="btn border border-main-600 text-main-600 rounded-pill py-12 px-24 text-sm fw-medium hover-bg-main-600 hover-text-white"
                      >
                        <i className="ph-fill ph-envelope me-8" />
                        Email Us
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
