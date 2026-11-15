import Breadcrumb from "@/components/Breadcrumb";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  alternates: { canonical: "/terms-conditions" },
  title: "Terms & Conditions - SobarbazarBD",
  description:
    "Read SobarbazarBD terms and conditions. Understand the rules and regulations for using our website and services.",
};

const page = () => {
  return (
    <>
      <ColorInit color={true} />
      <ScrollToTopInit color="#299E60" />
      <Breadcrumb title="Terms & Conditions" />

      <section className="py-80">
        <div className="container container-lg">
          <div className="row gy-4">
            {/* Sidebar */}
            <div className="col-lg-3">
              <div className="border border-gray-100 rounded-16 p-24 position-sticky" style={{ top: "100px" }}>
                <h6 className="mb-16 text-lg">Quick Links</h6>
                <ul className="d-flex flex-column gap-12">
                  {[
                    { label: "Acceptance of Terms", id: "acceptance" },
                    { label: "User Accounts", id: "accounts" },
                    { label: "Orders & Payments", id: "orders" },
                    { label: "Shipping & Delivery", id: "shipping" },
                    { label: "Prohibited Activities", id: "prohibited" },
                    { label: "Intellectual Property", id: "intellectual" },
                    { label: "Limitation of Liability", id: "liability" },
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
                      <i className="ph-fill ph-file-text" />
                    </span>
                    <div>
                      <h3 className="mb-4">Terms & Conditions</h3>
                      <span className="text-gray-500 text-sm">
                        Last updated: January 2025
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    Welcome to SobarbazarBD. By accessing or using our website
                    and services, you agree to be bound by these Terms and
                    Conditions. Please read them carefully before using our
                    platform.
                  </p>
                </div>

                {/* Section 1 */}
                <div id="acceptance" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      1
                    </span>
                    <h5 className="mb-0">Acceptance of Terms</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      By using SobarbazarBD, you confirm that:
                    </p>
                    <ul className="d-flex flex-column gap-12 mb-0">
                      {[
                        "You are at least 18 years old or have parental/guardian consent.",
                        "You agree to comply with all applicable laws and regulations.",
                        "You accept these Terms & Conditions in full.",
                        "You understand that we may modify these terms at any time with notice.",
                        "Your continued use of the platform constitutes acceptance of any changes.",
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
                <div id="accounts" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      2
                    </span>
                    <h5 className="mb-0">User Accounts</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      When creating an account on SobarbazarBD, you agree to
                      the following:
                    </p>
                    <div className="row g-3">
                      {[
                        {
                          title: "Accurate Information",
                          desc: "You must provide true, accurate, and complete information during registration and keep it updated.",
                          icon: "ph-fill ph-identification-card",
                        },
                        {
                          title: "Account Security",
                          desc: "You are responsible for maintaining the confidentiality of your account credentials and all activities under your account.",
                          icon: "ph-fill ph-lock-key",
                        },
                        {
                          title: "One Account Per Person",
                          desc: "Each user is allowed only one account. Duplicate accounts may be suspended or terminated.",
                          icon: "ph-fill ph-user",
                        },
                        {
                          title: "Account Termination",
                          desc: "We reserve the right to suspend or terminate accounts that violate our terms or engage in fraudulent activity.",
                          icon: "ph-fill ph-warning",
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
                <div id="orders" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      3
                    </span>
                    <h5 className="mb-0">Orders & Payments</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      By placing an order on SobarbazarBD, you agree to the
                      following:
                    </p>
                    <ul className="d-flex flex-column gap-12 mb-0">
                      {[
                        "All prices are listed in Bangladeshi Taka (BDT) and include applicable taxes unless stated otherwise.",
                        "We reserve the right to refuse or cancel any order for any reason, including pricing errors.",
                        "Payment must be made through the available payment methods on our platform (bKash, Nagad, bank transfer, card, or cash on delivery).",
                        "Once an order is confirmed, it cannot be modified. You may request cancellation before the order is shipped.",
                        "We are not responsible for delays caused by incorrect shipping information provided by the customer.",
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
                <div id="shipping" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      4
                    </span>
                    <h5 className="mb-0">Shipping & Delivery</h5>
                  </div>
                  <div className="ps-44">
                    <div className="border border-gray-100 rounded-16 overflow-hidden">
                      <table className="w-100" style={{ borderCollapse: "collapse" }}>
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="px-24 py-16 text-sm fw-semibold text-gray-900 text-start border-bottom border-gray-100">
                              Delivery Area
                            </th>
                            <th className="px-24 py-16 text-sm fw-semibold text-gray-900 text-start border-bottom border-gray-100">
                              Estimated Time
                            </th>
                            <th className="px-24 py-16 text-sm fw-semibold text-gray-900 text-start border-bottom border-gray-100">
                              Shipping Cost
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["Inside Dhaka", "1-2 business days", "As per checkout"],
                            ["Outside Dhaka", "3-5 business days", "As per checkout"],
                            ["Remote Areas", "5-7 business days", "As per checkout"],
                          ].map(([area, time, cost], idx) => (
                            <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                              <td className="px-24 py-12 text-sm text-gray-700 border-bottom border-gray-100">
                                {area}
                              </td>
                              <td className="px-24 py-12 text-sm text-gray-700 border-bottom border-gray-100">
                                {time}
                              </td>
                              <td className="px-24 py-12 text-sm text-gray-700 border-bottom border-gray-100">
                                {cost}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-gray-600 text-sm mt-16 mb-0">
                      Delivery times are estimates and may vary due to
                      unforeseen circumstances. We will notify you of any
                      significant delays.
                    </p>
                  </div>
                </div>

                {/* Section 5 */}
                <div id="prohibited" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-danger-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      5
                    </span>
                    <h5 className="mb-0">Prohibited Activities</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      You agree not to engage in any of the following
                      activities while using our platform:
                    </p>
                    <div className="row g-3">
                      {[
                        "Using the platform for any unlawful or fraudulent purpose.",
                        "Attempting to gain unauthorized access to other accounts or systems.",
                        "Posting false reviews, ratings, or misleading content.",
                        "Distributing malware, viruses, or harmful software.",
                        "Scraping or collecting data from the website without permission.",
                        "Impersonating another person or misrepresenting your identity.",
                      ].map((text, i) => (
                        <div className="col-sm-6" key={i}>
                          <div className="flex-align gap-8">
                            <span className="w-24 h-24 flex-center bg-danger-50 text-danger-600 rounded-circle text-xs flex-shrink-0">
                              <i className="ph-fill ph-x" />
                            </span>
                            <span className="text-gray-700 text-sm">{text}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 6 */}
                <div id="intellectual" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      6
                    </span>
                    <h5 className="mb-0">Intellectual Property</h5>
                  </div>
                  <div className="ps-44">
                    <div className="bg-main-50 rounded-16 p-24">
                      <p className="text-gray-700 mb-0">
                        All content on SobarbazarBD, including but not limited
                        to text, graphics, logos, images, product descriptions,
                        and software, is the property of SobarbazarBD or its
                        content suppliers and is protected by intellectual
                        property laws. You may not reproduce, distribute,
                        modify, or create derivative works from any content on
                        our platform without prior written consent.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Section 7 */}
                <div id="liability" className="mb-40">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      7
                    </span>
                    <h5 className="mb-0">Limitation of Liability</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-0">
                      SobarbazarBD shall not be liable for any indirect,
                      incidental, special, or consequential damages arising
                      from your use of our platform. Our total liability to
                      you for any claims arising from your use of the service
                      shall not exceed the amount you paid for the specific
                      product or service giving rise to the claim. We do not
                      guarantee that our services will be uninterrupted,
                      error-free, or completely secure at all times.
                    </p>
                  </div>
                </div>

                {/* Section 8 - Contact */}
                <div id="contact">
                  <div className="flex-align gap-12 mb-16">
                    <span className="w-32 h-32 flex-center bg-main-600 text-white rounded-circle text-sm fw-bold flex-shrink-0">
                      8
                    </span>
                    <h5 className="mb-0">Contact Us</h5>
                  </div>
                  <div className="ps-44">
                    <p className="text-gray-700 mb-16">
                      If you have any questions about these Terms & Conditions,
                      please contact us:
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
