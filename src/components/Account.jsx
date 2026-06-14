"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaGoogle, FaFacebookF, FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";

// Keep wrapper components outside the main component so inputs don't remount on each keystroke.
const Field = ({ label, required, error, children, className = "" }) => (
  <div className={`mb-20 ${className}`}>
    <label className="d-block fw-medium text-neutral-900 mb-8" style={{ fontSize: "14px" }}>
      {label}
      {required && <span className="text-danger ms-4">*</span>}
    </label>
    {children}
    {error && (
      <span className="d-block mt-4 text-danger" style={{ fontSize: "12px" }}>
        <i className="ph ph-warning-circle me-4" />
        {error}
      </span>
    )}
  </div>
);

const SectionHead = ({ step, icon, title, subtitle }) => (
  <div className="d-flex align-items-center gap-16 mb-24 mt-8">
    <div
      className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-12"
      style={{
        width: "44px",
        height: "44px",
        background: "rgba(41, 158, 96, 0.1)",
      }}
    >
      <i className={icon} style={{ fontSize: "20px", color: "var(--main-600)" }} />
    </div>
    <div>
      <span className="text-gray-400 fw-medium d-block" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
        Step {step}
      </span>
      <h6 className="mb-0 fw-semibold" style={{ fontSize: "16px" }}>{title}</h6>
      {subtitle && <span className="text-gray-500" style={{ fontSize: "12px" }}>{subtitle}</span>}
    </div>
  </div>
);

const Account = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact_email: "",
    phone_number: "",
    address: "",
    city: "",
    username: "",
    password: "",
    confirm_password: "",
    store_type: "Enterprise",
    founder: "",
    description: "",
    website_url: "",
    facebook_url: "",
    twitter_url: "",
    linkedin_url: "",
    latitude: "",
    longitude: "",
    tax_id: "",
    return_policy: "",
    business_type: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");
  const [showOptional, setShowOptional] = useState(false);

  // Terms & Privacy modal
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");

  const handleTermsScroll = (e) => {
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
      setHasScrolledToBottom(true);
    }
  };

  const openTermsModal = (e) => {
    e.preventDefault();
    setHasScrolledToBottom(false);
    setShowTermsModal(true);
  };

  const handleTermsAccept = () => {
    setAgreedToTerms(true);
    setShowTermsModal(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Store name is required";
    if (!formData.contact_email.trim()) {
      newErrors.contact_email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.contact_email)) {
      newErrors.contact_email = "Email is invalid";
    }
    if (!formData.phone_number.trim())
      newErrors.phone_number = "Phone number is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = "Passwords do not match";
    }
    if (!selectedPlan) {
      newErrors.payment_plan = "Please select a payment plan";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    if (!validateForm()) return;
    setLoading(true);
    try {
      const payload = { ...formData, payment_plan: selectedPlan };
      delete payload.confirm_password;
      Object.keys(payload).forEach((key) => {
        if (payload[key] === "") delete payload[key];
      });
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com"}/api/v1.0/stores/register/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setSuccess(true);
        toast.success("Store registered successfully!");
        setFormData({
          name: "", contact_email: "", phone_number: "", address: "", city: "",
          username: "", password: "", confirm_password: "", store_type: "Enterprise",
          founder: "", description: "", website_url: "", facebook_url: "",
          twitter_url: "", linkedin_url: "", latitude: "", longitude: "",
          tax_id: "", return_policy: "", business_type: "",
        });
      } else {
        const fieldErrors =
          data.message && typeof data.message === "object" ? data.message : {};
        const normalizedErrors = Object.fromEntries(
          Object.entries(fieldErrors).map(([field, messages]) => [
            field,
            Array.isArray(messages) ? messages[0] : String(messages),
          ])
        );
        const errorMessage =
          Object.values(normalizedErrors)[0] ||
          (typeof data.message === "string" ? data.message : "") ||
          data.error ||
          "Registration failed. Please try again.";

        setErrors((prev) => ({ ...prev, ...normalizedErrors }));
        setApiError(errorMessage);
        toast.error(errorMessage);
      }
    } catch {
      setApiError("Network error. Please check your connection and try again.");
      toast.error("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `common-input rounded-8 ${errors[field] ? "border-danger" : ""}`;

  return (
    <section className="py-60" style={{ background: "#f5f7f6" }}>
      <div className="container container-lg">
        <div className="row g-4">
          {/* ──── Left Info Panel ──── */}
          <div className="col-lg-4 d-none d-lg-block">
            <div
              className="rounded-20 p-32 h-100 position-relative overflow-hidden"
              style={{
                background: "#eefff7",
                minHeight: "600px",
              }}
            >
              {/* Decorative */}
              <div
                className="position-absolute rounded-circle"
                style={{
                  width: "200px", height: "200px",
                  background: "rgba(41, 158, 96, 0.08)",
                  top: "-50px", right: "-50px",
                }}
              />
              <div
                className="position-absolute rounded-circle"
                style={{
                  width: "150px", height: "150px",
                  background: "rgba(41, 158, 96, 0.06)",
                  bottom: "-40px", left: "-40px",
                }}
              />

              <div className="position-relative z-1">
                <div
                  className="w-48 h-48 rounded-12 flex-center mb-24"
                  style={{ background: "rgba(41, 158, 96, 0.2)" }}
                >
                  <i className="ph ph-storefront" style={{ fontSize: "24px", color: "var(--main-600)" }} />
                </div>
                <h4 className="fw-bold mb-12" style={{ lineHeight: 1.3, color: "#1a1a2e" }}>
                  Start Selling on{" "}
                  <span style={{ color: "var(--main-600)" }}>SobarbazarBD</span>
                </h4>
                <p style={{ color: "#5a6e64", fontSize: "14px", lineHeight: 1.7 }}>
                  Create your store and reach thousands of customers. Free registration,
                  easy management, and full support.
                </p>

                {/* Benefits list */}
                <div className="mt-32 d-flex flex-column gap-16">
                  {[
                    { icon: "ph ph-check-circle", text: "Free registration — no hidden fees" },
                    { icon: "ph ph-check-circle", text: "Your own branded online shop" },
                    { icon: "ph ph-check-circle", text: "Easy order & stock management" },
                    { icon: "ph ph-check-circle", text: "Delivery & payment support" },
                    { icon: "ph ph-check-circle", text: "Marketing & promotion help" },
                  ].map((item, i) => (
                    <div key={i} className="d-flex align-items-center gap-12">
                      <i className={item.icon} style={{ fontSize: "18px", color: "var(--main-600)" }} />
                      <span style={{ color: "#3d5248", fontSize: "13px" }}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div
                  className="mt-40 p-20 rounded-12"
                  style={{ background: "rgba(41,158,96,0.06)", border: "1px solid rgba(41,158,96,0.12)" }}
                >
                  <div className="d-flex justify-content-between text-center">
                    <div>
                      <h5 className="fw-bold mb-2" style={{ color: "var(--main-600)" }}>185+</h5>
                      <span style={{ color: "#8fa89b", fontSize: "11px" }}>Stores</span>
                    </div>
                    <div style={{ width: "1px", background: "rgba(41,158,96,0.15)" }} />
                    <div>
                      <h5 className="fw-bold mb-2" style={{ color: "var(--main-600)" }}>15K+</h5>
                      <span style={{ color: "#8fa89b", fontSize: "11px" }}>Customers</span>
                    </div>
                    <div style={{ width: "1px", background: "rgba(41,158,96,0.15)" }} />
                    <div>
                      <h5 className="fw-bold mb-2" style={{ color: "var(--main-600)" }}>152K</h5>
                      <span style={{ color: "#8fa89b", fontSize: "11px" }}>Products Sold</span>
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <p
                  className="mt-32 fst-italic"
                  style={{
                    color: "#8fa89b",
                    fontSize: "13px",
                    borderLeft: "3px solid var(--main-600)",
                    paddingLeft: "12px",
                  }}
                >
                  "Your products, our platform — unlimited opportunities."
                </p>
              </div>
            </div>
          </div>

          {/* ──── Right Form Panel ──── */}
          <div className="col-lg-8">
            <div
              className="bg-white rounded-20 p-32 p-md-40"
              style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}
            >
              {/* Form Header */}
              <div className="text-center mb-32">
                <h4 className="fw-bold mb-8">Create Your Store</h4>
                <p className="text-gray-500 mb-0" style={{ fontSize: "14px" }}>
                  Fill in the details below to register your store on SobarbazarBD
                </p>
              </div>

              {/* Alerts */}
              {success && (
                <div
                  className="d-flex align-items-center gap-12 p-16 rounded-12 mb-24"
                  style={{ background: "rgba(41, 158, 96, 0.08)", border: "1px solid rgba(41, 158, 96, 0.2)" }}
                >
                  <i className="ph-fill ph-check-circle" style={{ fontSize: "22px", color: "var(--main-600)" }} />
                  <div>
                    <span className="fw-semibold d-block" style={{ color: "var(--main-600)", fontSize: "14px" }}>
                      Registration Successful!
                    </span>
                    <span className="text-gray-600" style={{ fontSize: "13px" }}>
                      Your store has been submitted for review. You will be notified once approved.
                    </span>
                  </div>
                  <button className="ms-auto border-0 bg-transparent" onClick={() => setSuccess(false)}>
                    <i className="ph ph-x text-gray-400" />
                  </button>
                </div>
              )}
              {apiError && (
                <div
                  className="d-flex align-items-center gap-12 p-16 rounded-12 mb-24"
                  style={{ background: "rgba(220, 53, 69, 0.06)", border: "1px solid rgba(220, 53, 69, 0.2)" }}
                >
                  <i className="ph-fill ph-warning-circle" style={{ fontSize: "22px", color: "#dc3545" }} />
                  <span className="text-danger" style={{ fontSize: "13px" }}>{apiError}</span>
                  <button className="ms-auto border-0 bg-transparent" onClick={() => setApiError("")}>
                    <i className="ph ph-x text-gray-400" />
                  </button>
                </div>
              )}

              {/* Social Signup */}
              <div className="row g-3 mb-24">
                <div className="col-6">
                  <button
                    type="button"
                    onClick={() => toast.success("Google signup coming soon!")}
                    className="w-100 d-flex align-items-center justify-content-center gap-8 bg-white border border-gray-200 rounded-8 py-12 fw-medium hover-border-main-600 transition-2"
                    style={{ fontSize: "14px", cursor: "pointer" }}
                  >
                    <FaGoogle className="text-danger" />
                    <span className="text-gray-700">Google</span>
                  </button>
                </div>
                <div className="col-6">
                  <button
                    type="button"
                    onClick={() => toast.success("Facebook signup coming soon!")}
                    className="w-100 d-flex align-items-center justify-content-center gap-8 bg-white border border-gray-200 rounded-8 py-12 fw-medium hover-border-main-600 transition-2"
                    style={{ fontSize: "14px", cursor: "pointer" }}
                  >
                    <FaFacebookF style={{ color: "#1877f2" }} />
                    <span className="text-gray-700">Facebook</span>
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="d-flex align-items-center gap-16 mb-28">
                <div className="flex-grow-1" style={{ height: "1px", background: "#e5e7eb" }} />
                <span className="text-gray-400 fw-medium" style={{ fontSize: "12px" }}>OR FILL THE FORM</span>
                <div className="flex-grow-1" style={{ height: "1px", background: "#e5e7eb" }} />
              </div>

              <form onSubmit={handleSubmit}>
                {/* ── Section 1: Store Info ── */}
                <SectionHead step="1" icon="ph ph-storefront" title="Store Information" subtitle="Tell us about your business" />
                <div
                  className="p-24 rounded-16 mb-32"
                  style={{ background: "#fafbfc", border: "1px solid #f0f0f0" }}
                >
                  <div className="row">
                    <div className="col-md-8">
                      <Field label="Store Name" required error={errors.name}>
                        <input
                          type="text"
                          className={inputClass("name")}
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. My Awesome Store"
                        />
                      </Field>
                    </div>
                    <div className="col-md-4">
                      <Field label="Store Type">
                        <select className="common-input rounded-8" name="store_type" value={formData.store_type} onChange={handleChange}>
                          <option value="Enterprise">Enterprise</option>
                          <option value="Company">Company</option>
                        </select>
                      </Field>
                    </div>
                  </div>
                  <Field label="Business Type" required>
                    <select className="common-input rounded-8" name="business_type" value={formData.business_type} onChange={handleChange}>
                      <option value="">Select your business type</option>
                      <option value="Retail">Retail</option>
                      <option value="Wholesale">Wholesale</option>
                      <option value="Both">Both (Retail & Wholesale)</option>
                    </select>
                  </Field>
                  <div className="row">
                    <div className="col-md-6">
                      <Field label="Email Address" required error={errors.contact_email}>
                        <input
                          type="email"
                          className={inputClass("contact_email")}
                          name="contact_email"
                          value={formData.contact_email}
                          onChange={handleChange}
                          placeholder="store@example.com"
                        />
                      </Field>
                    </div>
                    <div className="col-md-6">
                      <Field label="Phone Number" required error={errors.phone_number}>
                        <input
                          type="text"
                          className={inputClass("phone_number")}
                          name="phone_number"
                          value={formData.phone_number}
                          onChange={handleChange}
                          placeholder="01XXXXXXXXX"
                        />
                      </Field>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-8">
                      <Field label="Address">
                        <input
                          type="text"
                          className="common-input rounded-8"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="Enter store address"
                        />
                      </Field>
                    </div>
                    <div className="col-md-4">
                      <Field label="City" required error={errors.city}>
                        <input
                          type="text"
                          className={inputClass("city")}
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="e.g. Dhaka"
                        />
                      </Field>
                    </div>
                  </div>
                </div>

                {/* ── Section 2: Credentials ── */}
                <SectionHead step="2" icon="ph ph-lock" title="Account Credentials" subtitle="Secure your seller account" />
                <div
                  className="p-24 rounded-16 mb-32"
                  style={{ background: "#fafbfc", border: "1px solid #f0f0f0" }}
                >
                  <Field label="Username" required error={errors.username}>
                    <input
                      type="text"
                      className={inputClass("username")}
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Choose a unique username"
                    />
                  </Field>
                  <div className="row">
                    <div className="col-md-6">
                      <Field label="Password" required error={errors.password}>
                        <div className="position-relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            className={inputClass("password")}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Min 6 characters"
                          />
                          <span
                            className="position-absolute top-50 translate-middle-y cursor-pointer text-gray-500"
                            style={{ right: "14px", cursor: "pointer" }}
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <FaEye /> : <FaEyeSlash />}
                          </span>
                        </div>
                      </Field>
                    </div>
                    <div className="col-md-6">
                      <Field label="Confirm Password" required error={errors.confirm_password}>
                        <div className="position-relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            className={inputClass("confirm_password")}
                            name="confirm_password"
                            value={formData.confirm_password}
                            onChange={handleChange}
                            placeholder="Re-enter password"
                          />
                          <span
                            className="position-absolute top-50 translate-middle-y cursor-pointer text-gray-500"
                            style={{ right: "14px", cursor: "pointer" }}
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
                          </span>
                        </div>
                      </Field>
                    </div>
                  </div>
                </div>

                {/* ── Section 3: Optional (collapsible) ── */}
                <button
                  type="button"
                  onClick={() => setShowOptional(!showOptional)}
                  className="d-flex align-items-center gap-12 w-100 border-0 bg-transparent mb-16 py-8"
                  style={{ cursor: "pointer" }}
                >
                  <div
                    className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-12"
                    style={{ width: "44px", height: "44px", background: "rgba(41, 158, 96, 0.1)" }}
                  >
                    <i className="ph ph-plus-circle" style={{ fontSize: "20px", color: "var(--main-600)" }} />
                  </div>
                  <div className="text-start">
                    <span className="text-gray-400 fw-medium d-block" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      Step 3 (Optional)
                    </span>
                    <span className="fw-semibold" style={{ fontSize: "16px" }}>
                      Additional Information
                    </span>
                  </div>
                  <i
                    className={`ph ph-caret-${showOptional ? "up" : "down"} ms-auto text-gray-400`}
                    style={{ fontSize: "18px" }}
                  />
                </button>

                {showOptional && (
                  <div
                    className="p-24 rounded-16 mb-32"
                    style={{ background: "#fafbfc", border: "1px solid #f0f0f0" }}
                  >
                    <div className="row">
                      <div className="col-md-6">
                        <Field label="Founder Name">
                          <input type="text" className="common-input rounded-8" name="founder" value={formData.founder} onChange={handleChange} placeholder="e.g. John Doe" />
                        </Field>
                      </div>
                      <div className="col-md-6">
                        <Field label="Tax ID">
                          <input type="text" className="common-input rounded-8" name="tax_id" value={formData.tax_id} onChange={handleChange} placeholder="Enter tax ID" />
                        </Field>
                      </div>
                    </div>
                    <Field label="Store Description">
                      <textarea className="common-input rounded-8" name="description" rows="2" value={formData.description} onChange={handleChange} placeholder="Briefly describe your store and products" />
                    </Field>
                    <div className="row">
                      <div className="col-md-6">
                        <Field label="Website URL">
                          <input type="url" className="common-input rounded-8" name="website_url" value={formData.website_url} onChange={handleChange} placeholder="https://yoursite.com" />
                        </Field>
                      </div>
                      <div className="col-md-6">
                        <Field label="Facebook URL">
                          <input type="url" className="common-input rounded-8" name="facebook_url" value={formData.facebook_url} onChange={handleChange} placeholder="https://facebook.com/yourpage" />
                        </Field>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <Field label="Twitter URL">
                          <input type="url" className="common-input rounded-8" name="twitter_url" value={formData.twitter_url} onChange={handleChange} placeholder="https://twitter.com/yourhandle" />
                        </Field>
                      </div>
                      <div className="col-md-6">
                        <Field label="LinkedIn URL">
                          <input type="url" className="common-input rounded-8" name="linkedin_url" value={formData.linkedin_url} onChange={handleChange} placeholder="https://linkedin.com/in/you" />
                        </Field>
                      </div>
                    </div>
                    <Field label="Return Policy">
                      <textarea className="common-input rounded-8" name="return_policy" rows="2" value={formData.return_policy} onChange={handleChange} placeholder="Describe your return/refund policy" />
                    </Field>
                  </div>
                )}

                {/* ── Payment Plan Selection ── */}
                <div className="mb-28">
                  <div className="d-flex align-items-center gap-12 mb-16">
                    <div
                      className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-12"
                      style={{ width: "44px", height: "44px", background: "rgba(41, 158, 96, 0.1)" }}
                    >
                      <i className="ph ph-currency-circle-dollar" style={{ fontSize: "20px", color: "var(--main-600)" }} />
                    </div>
                    <div>
                      <span className="text-gray-400 fw-medium d-block" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                        মূল্য পরিকল্পনা
                      </span>
                      <h6 className="mb-0 fw-semibold" style={{ fontSize: "16px" }}>আপনার পছন্দের প্ল্যান বেছে নিন</h6>
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-12">
                    {/* Plan 1 */}
                    <div
                      onClick={() => setSelectedPlan("annual")}
                      className="d-flex align-items-start gap-14 p-20 rounded-16"
                      style={{
                        background: selectedPlan === "annual" ? "rgba(41, 158, 96, 0.07)" : "#fafbfc",
                        border: selectedPlan === "annual" ? "2px solid var(--main-600)" : "2px solid #e8eceb",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div
                        className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle mt-2"
                        style={{
                          width: "22px", height: "22px",
                          border: selectedPlan === "annual" ? "2px solid var(--main-600)" : "2px solid #c5cfc9",
                          background: selectedPlan === "annual" ? "var(--main-600)" : "transparent",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {selectedPlan === "annual" && (
                          <i className="ph-fill ph-check" style={{ fontSize: "12px", color: "#fff" }} />
                        )}
                      </div>
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center gap-8 mb-6 flex-wrap">
                          <span
                            className="fw-bold"
                            style={{ fontSize: "14px", color: selectedPlan === "annual" ? "var(--main-600)" : "#1a1a2e" }}
                          >
                            বার্ষিক নিবন্ধন প্ল্যান
                          </span>
                          <span
                            className="px-8 py-2 rounded-8 fw-semibold"
                            style={{ fontSize: "11px", background: "#fff3cd", color: "#856404" }}
                          >
                            🎉 এপ্রিল অফার — ৫০% ছাড়
                          </span>
                        </div>
                        <p className="mb-0 text-gray-600" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                          এপ্রিল মাস জুড়ে বববর্ষ উপলক্ষে রেজিস্ট্রেশন ফি বাবদ ৫০% ছাড়। এখন বাৎসরিক এককালীন মাত্র{" "}
                          <strong style={{ color: "var(--main-600)" }}>৫,০০০ টাকায়</strong> আপনি সবার বাজার প্ল্যাটফর্মের সকল সুবিধা উপভোগ করতে পারবেন।
                        </p>
                      </div>
                    </div>

                    {/* Plan 2 */}
                    <div
                      onClick={() => setSelectedPlan("commission")}
                      className="d-flex align-items-start gap-14 p-20 rounded-16"
                      style={{
                        background: selectedPlan === "commission" ? "rgba(41, 158, 96, 0.07)" : "#fafbfc",
                        border: selectedPlan === "commission" ? "2px solid var(--main-600)" : "2px solid #e8eceb",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div
                        className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle mt-2"
                        style={{
                          width: "22px", height: "22px",
                          border: selectedPlan === "commission" ? "2px solid var(--main-600)" : "2px solid #c5cfc9",
                          background: selectedPlan === "commission" ? "var(--main-600)" : "transparent",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {selectedPlan === "commission" && (
                          <i className="ph-fill ph-check" style={{ fontSize: "12px", color: "#fff" }} />
                        )}
                      </div>
                      <div className="flex-grow-1">
                        <span
                          className="fw-bold d-block mb-6"
                          style={{ fontSize: "14px", color: selectedPlan === "commission" ? "var(--main-600)" : "#1a1a2e" }}
                        >
                          কমিশন-ভিত্তিক প্ল্যান
                        </span>
                        <p className="mb-0 text-gray-600" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                          এককালীন রেজিস্ট্রেশন ফি না দিতে চাইলে, সর্বমোট বিক্রির উপর{" "}
                          <strong style={{ color: "var(--main-600)" }}>৫% কমিশন + ডেলিভারি চার্জ</strong> নেওয়া হবে।
                          সেই ক্ষেত্রে প্রোডাক্ট বিক্রির টাকা আমরা গ্রহণ করবো এবং প্রতি{" "}
                          <strong style={{ color: "var(--main-600)" }}>৩/৭ দিন</strong> অন্তর অন্তর সেলারের অ্যাকাউন্টে টাকা ট্রান্সফার করা হবে।
                        </p>
                      </div>
                    </div>
                  </div>
                  {errors.payment_plan && (
                    <span className="d-block mt-8 text-danger" style={{ fontSize: "12px" }}>
                      <i className="ph ph-warning-circle me-4" />
                      {errors.payment_plan}
                    </span>
                  )}
                </div>

                {/* Terms */}
                <div
                  className="d-flex align-items-start gap-12 p-16 rounded-12 mb-24"
                  style={{ background: "rgba(41, 158, 96, 0.04)", border: "1px solid rgba(41, 158, 96, 0.12)" }}
                >
                  <input
                    className="form-check-input mt-4 flex-shrink-0"
                    type="checkbox"
                    id="terms"
                    required
                    checked={agreedToTerms}
                    onChange={() => {}}
                    onClick={(e) => {
                      if (!agreedToTerms) {
                        e.preventDefault();
                        openTermsModal(e);
                      } else {
                        setAgreedToTerms(false);
                      }
                    }}
                    style={{ width: "18px", height: "18px", accentColor: "var(--main-600)", cursor: "pointer" }}
                  />
                  <label
                    htmlFor="terms"
                    style={{ fontSize: "13px", lineHeight: 1.6, color: "#555", cursor: "pointer" }}
                  >
                    I agree to the{" "}
                    <button
                      type="button"
                      onClick={openTermsModal}
                      className="border-0 bg-transparent p-0 text-main-600 fw-medium"
                      style={{ fontSize: "13px", textDecoration: "underline", cursor: "pointer" }}
                    >
                      Terms &amp; Conditions
                    </button>{" "}
                    and{" "}
                    <button
                      type="button"
                      onClick={openTermsModal}
                      className="border-0 bg-transparent p-0 text-main-600 fw-medium"
                      style={{ fontSize: "13px", textDecoration: "underline", cursor: "pointer" }}
                    >
                      Privacy Policy
                    </button>{" "}
                    of SobarbazarBD. I confirm that all information provided is accurate.
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-100 d-flex align-items-center justify-content-center gap-8 rounded-12 py-16 fw-semibold border-0"
                  disabled={loading}
                  style={{
                    background: loading ? "#8bc4a3" : "var(--main-600)",
                    color: "#fff",
                    fontSize: "16px",
                    boxShadow: "0 4px 16px rgba(41, 158, 96, 0.3)",
                    cursor: loading ? "not-allowed" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" />
                      Registering your store...
                    </>
                  ) : (
                    <>
                      <i className="ph ph-storefront" style={{ fontSize: "20px" }} />
                      Register My Store
                    </>
                  )}
                </button>

                {/* Security note */}
                <div className="d-flex align-items-center justify-content-center gap-8 mt-16">
                  <i className="ph ph-lock-simple" style={{ fontSize: "14px", color: "var(--main-600)" }} />
                  <span className="text-gray-400" style={{ fontSize: "12px" }}>
                    Your information is secure and encrypted
                  </span>
                </div>
              </form>

              {/* Login link */}
              <div
                className="text-center mt-28 pt-24"
                style={{ borderTop: "1px solid #f0f0f0" }}
              >
                <p className="text-gray-500 mb-0" style={{ fontSize: "14px" }}>
                  Already have a seller account?{" "}
                  <Link
                    href="https://vendor.sobarbazarbd.com/"
                    className="fw-semibold"
                    style={{ color: "var(--main-600)" }}
                  >
                    Login to Seller Dashboard
                    <i className="ph ph-arrow-right ms-4" />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ──── Terms & Privacy Modal ──── */}
      {showTermsModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: "rgba(0,0,0,0.55)", zIndex: 9999 }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowTermsModal(false); }}
        >
          <div
            className="bg-white rounded-20 d-flex flex-column"
            style={{ width: "min(680px, 95vw)", maxHeight: "90vh", boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}
          >
            {/* Modal Header */}
            <div
              className="d-flex align-items-center justify-content-between px-28 py-20 flex-shrink-0"
              style={{ borderBottom: "1px solid #e5e7eb" }}
            >
              <div className="d-flex align-items-center gap-12">
                <div
                  className="d-flex align-items-center justify-content-center rounded-12 flex-shrink-0"
                  style={{ width: "40px", height: "40px", background: "rgba(41,158,96,0.1)" }}
                >
                  <i className="ph ph-file-text" style={{ fontSize: "20px", color: "var(--main-600)" }} />
                </div>
                <div>
                  <h6 className="mb-0 fw-bold" style={{ fontSize: "16px" }}>Terms &amp; Conditions — Privacy Policy</h6>
                  <span className="text-gray-400" style={{ fontSize: "11px" }}>SobarbazarBD Vendor Agreement</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="border-0 bg-transparent d-flex align-items-center justify-content-center rounded-8"
                style={{ width: "32px", height: "32px", cursor: "pointer", background: "#f3f4f6" }}
              >
                <i className="ph ph-x" style={{ fontSize: "16px", color: "#666" }} />
              </button>
            </div>

            {/* Scroll notice */}
            <div
              className="px-28 py-10 flex-shrink-0 d-flex align-items-center gap-8"
              style={{ background: hasScrolledToBottom ? "rgba(41,158,96,0.06)" : "rgba(255,193,7,0.08)", borderBottom: "1px solid #e5e7eb" }}
            >
              <i
                className={hasScrolledToBottom ? "ph-fill ph-check-circle" : "ph ph-arrow-circle-down"}
                style={{ fontSize: "16px", color: hasScrolledToBottom ? "var(--main-600)" : "#f59e0b" }}
              />
              <span style={{ fontSize: "12px", color: hasScrolledToBottom ? "var(--main-600)" : "#92400e", fontWeight: 500 }}>
                {hasScrolledToBottom
                  ? "You have read the full document. You may now accept."
                  : "Please scroll to the bottom to read the full document before accepting."}
              </span>
            </div>

            {/* Scrollable Content */}
            <div
              className="overflow-auto flex-grow-1 px-28 py-24"
              style={{ overscrollBehavior: "contain" }}
              onScroll={handleTermsScroll}
            >
              {/* ── TERMS & CONDITIONS ── */}
              <div className="mb-36">
                <div className="d-flex align-items-center gap-10 mb-20">
                  <span
                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                    style={{ width: "36px", height: "36px", background: "var(--main-600)", color: "#fff", fontSize: "14px", fontWeight: 700 }}
                  >T</span>
                  <h5 className="mb-0 fw-bold" style={{ fontSize: "18px" }}>Terms &amp; Conditions</h5>
                </div>
                <p className="text-gray-500 mb-20" style={{ fontSize: "12px" }}>Last updated: January 2025 · Applies to all registered vendors on SobarbazarBD</p>

                <p className="text-gray-700 mb-16" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                  Welcome to SobarbazarBD. By registering as a vendor and using our platform, you agree to comply with and be bound by the following Terms &amp; Conditions. Please read them carefully.
                </p>

                {[
                  {
                    num: "1", title: "Acceptance of Terms",
                    body: "By completing the vendor registration process, you confirm that you are at least 18 years old, legally authorized to conduct business, and that you accept these terms in full. Your continued use of the platform constitutes acceptance of any future changes we may make to these terms, which will be communicated via email or platform notification."
                  },
                  {
                    num: "2", title: "Vendor Registration & Account",
                    body: "You are responsible for providing accurate, complete, and up-to-date information during registration. Each vendor may maintain only one active store account. You must keep your login credentials secure and notify us immediately of any unauthorized access. SobarbazarBD reserves the right to suspend or terminate accounts that violate these terms."
                  },
                  {
                    num: "3", title: "Product Listings & Quality",
                    body: "Vendors are solely responsible for the accuracy of their product listings, including descriptions, images, pricing, and stock availability. All products must comply with Bangladeshi law and must not be counterfeit, hazardous, illegal, or otherwise prohibited. SobarbazarBD reserves the right to remove any listing that violates these guidelines without prior notice."
                  },
                  {
                    num: "4", title: "Orders, Payments & Commission",
                    body: "When a customer places an order, vendors are obligated to fulfill it within the specified timeframe. Payment for orders (minus platform commission and applicable fees) will be disbursed to vendors according to the current payout schedule. Commission rates are communicated separately and may be updated with 30 days notice. SobarbazarBD acts only as an intermediary and is not liable for vendor–customer disputes."
                  },
                  {
                    num: "5", title: "Shipping & Delivery",
                    body: "Vendors must ensure timely dispatch of orders and accurate shipping information. Failure to fulfill orders promptly may result in penalties, negative ratings, or account suspension. Vendors are responsible for properly packaging products to prevent damage in transit. SobarbazarBD may offer integrated logistics partners but does not guarantee delivery timelines."
                  },
                  {
                    num: "6", title: "Returns & Refunds",
                    body: "Vendors must honor SobarbazarBD's return and refund policy. Customers may request returns within the platform-specified return window for eligible products. Vendors are required to accept valid return requests and process refunds within 5 business days. Disputes regarding returns will be resolved by SobarbazarBD's support team, whose decision shall be final."
                  },
                  {
                    num: "7", title: "Prohibited Activities",
                    body: "Vendors may not engage in fraudulent transactions, price manipulation, fake reviews, or any deceptive practices. Vendors may not list counterfeit or infringing products, solicit customers to transact outside the platform, or attempt to circumvent the platform's payment system. Violation of these prohibitions will result in immediate account termination and potential legal action."
                  },
                  {
                    num: "8", title: "Intellectual Property",
                    body: "Vendors must own or have the rights to all content they upload, including product images, descriptions, and brand logos. By uploading content, you grant SobarbazarBD a non-exclusive, royalty-free license to display and promote that content on the platform and in marketing materials. SobarbazarBD respects intellectual property rights and will act on valid infringement notices."
                  },
                  {
                    num: "9", title: "Limitation of Liability",
                    body: "SobarbazarBD is not liable for indirect, incidental, or consequential damages arising from your use of the platform. Our total liability to any vendor shall not exceed the amount of fees paid by that vendor in the three months preceding the claim. We do not guarantee uninterrupted service and reserve the right to modify or discontinue features at any time."
                  },
                  {
                    num: "10", title: "Governing Law",
                    body: "These Terms & Conditions are governed by the laws of the People's Republic of Bangladesh. Any disputes shall be settled in the courts of Dhaka, Bangladesh. If any provision of these terms is found to be unenforceable, the remaining provisions shall continue in full effect."
                  },
                ].map((section) => (
                  <div key={section.num} className="mb-24">
                    <div className="d-flex align-items-center gap-10 mb-10">
                      <span
                        className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                        style={{ width: "26px", height: "26px", background: "var(--main-600)", color: "#fff", fontSize: "12px", fontWeight: 700 }}
                      >{section.num}</span>
                      <h6 className="mb-0 fw-semibold" style={{ fontSize: "14px" }}>{section.title}</h6>
                    </div>
                    <p className="text-gray-700 mb-0" style={{ fontSize: "13px", lineHeight: 1.8, paddingLeft: "36px" }}>
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div
                className="d-flex align-items-center gap-16 mb-36"
              >
                <div className="flex-grow-1" style={{ height: "2px", background: "linear-gradient(to right, transparent, #e5e7eb, transparent)" }} />
                <i className="ph ph-shield-check" style={{ fontSize: "20px", color: "var(--main-600)" }} />
                <div className="flex-grow-1" style={{ height: "2px", background: "linear-gradient(to right, transparent, #e5e7eb, transparent)" }} />
              </div>

              {/* ── PRIVACY POLICY ── */}
              <div className="mb-20">
                <div className="d-flex align-items-center gap-10 mb-20">
                  <span
                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                    style={{ width: "36px", height: "36px", background: "#3b82f6", color: "#fff", fontSize: "14px", fontWeight: 700 }}
                  >P</span>
                  <h5 className="mb-0 fw-bold" style={{ fontSize: "18px" }}>Privacy Policy</h5>
                </div>
                <p className="text-gray-500 mb-20" style={{ fontSize: "12px" }}>Last updated: January 2025 · Governs all vendor data collected by SobarbazarBD</p>

                <p className="text-gray-700 mb-16" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                  SobarbazarBD is committed to protecting your personal and business information. This Privacy Policy explains how we collect, use, store, and share data when you register and operate as a vendor on our platform.
                </p>

                {[
                  {
                    num: "1", title: "Information We Collect",
                    body: "We collect information you provide during registration (store name, owner name, email, phone, address, tax ID), transaction data, product listings, communication logs, and technical data such as IP address, browser type, and device information. We may also collect usage patterns on the platform to improve our services."
                  },
                  {
                    num: "2", title: "How We Use Your Information",
                    body: "Your information is used to operate and maintain your vendor account, process orders and payments, communicate platform updates and promotional offers, provide customer support, comply with legal obligations, and improve our platform. We do not sell your personal information to third parties."
                  },
                  {
                    num: "3", title: "Data Sharing",
                    body: "We may share your information with: (a) customers, limited to what is necessary for order fulfillment; (b) trusted service providers who assist in operating our platform under strict confidentiality agreements; (c) payment processors for transaction handling; (d) legal authorities when required by law. We require all third parties to respect your privacy."
                  },
                  {
                    num: "4", title: "Data Security",
                    body: "We implement industry-standard security measures including SSL encryption, secure password hashing, and access controls to protect your data. However, no method of transmission over the internet is 100% secure. You are responsible for keeping your account credentials confidential and for any activity under your account."
                  },
                  {
                    num: "5", title: "Cookies & Tracking",
                    body: "SobarbazarBD uses cookies and similar tracking technologies to enhance your experience, analyze platform usage, and deliver relevant content. You may control cookie settings through your browser, but disabling cookies may affect platform functionality."
                  },
                  {
                    num: "6", title: "Data Retention",
                    body: "We retain your vendor account data for as long as your account is active and for a reasonable period thereafter to comply with legal obligations. Transaction records are retained for a minimum of 5 years as required by Bangladeshi business law. You may request deletion of your personal data subject to legal retention requirements."
                  },
                  {
                    num: "7", title: "Your Rights",
                    body: "You have the right to access, correct, or request deletion of your personal data held by SobarbazarBD. You may also object to certain processing activities. To exercise these rights, contact us at privacy@sobarbazarbd.com. We will respond to your request within 30 days."
                  },
                  {
                    num: "8", title: "Changes to This Policy",
                    body: "We may update this Privacy Policy from time to time. We will notify you of significant changes via email or a prominent notice on the platform. Your continued use of the platform after the effective date of changes constitutes your acceptance of the updated policy."
                  },
                  {
                    num: "9", title: "Contact Us",
                    body: "If you have any questions about this Privacy Policy or how we handle your data, please contact us at: SobarbazarBD, Dhaka, Bangladesh. Email: support@sobarbazarbd.com | Phone: +880-1XXXXXXXXX"
                  },
                ].map((section) => (
                  <div key={section.num} className="mb-24">
                    <div className="d-flex align-items-center gap-10 mb-10">
                      <span
                        className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                        style={{ width: "26px", height: "26px", background: "#3b82f6", color: "#fff", fontSize: "12px", fontWeight: 700 }}
                      >{section.num}</span>
                      <h6 className="mb-0 fw-semibold" style={{ fontSize: "14px" }}>{section.title}</h6>
                    </div>
                    <p className="text-gray-700 mb-0" style={{ fontSize: "13px", lineHeight: 1.8, paddingLeft: "36px" }}>
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div
              className="px-28 py-20 flex-shrink-0 d-flex align-items-center justify-content-between gap-16"
              style={{ borderTop: "1px solid #e5e7eb", background: "#fafbfc" }}
            >
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="border rounded-10 px-20 py-10 fw-medium bg-white"
                style={{ fontSize: "13px", color: "#555", cursor: "pointer", borderColor: "#d1d5db" }}
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleTermsAccept}
                disabled={!hasScrolledToBottom}
                className="d-flex align-items-center gap-8 rounded-10 px-24 py-10 fw-semibold border-0"
                style={{
                  background: hasScrolledToBottom ? "var(--main-600)" : "#d1d5db",
                  color: hasScrolledToBottom ? "#fff" : "#9ca3af",
                  cursor: hasScrolledToBottom ? "pointer" : "not-allowed",
                  fontSize: "13px",
                  transition: "all 0.2s ease",
                }}
              >
                <i className="ph ph-check-circle" style={{ fontSize: "16px" }} />
                {hasScrolledToBottom ? "I Accept & Agree" : "Scroll to read first"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Account;
