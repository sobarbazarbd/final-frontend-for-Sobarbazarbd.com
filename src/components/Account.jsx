"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaGoogle, FaFacebookF, FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";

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
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = "Passwords do not match";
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
      const payload = { ...formData };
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
        if (data.username) {
          setErrors((prev) => ({ ...prev, username: data.username[0] }));
          toast.error(data.username[0]);
        }
        setApiError(data.error || "Registration failed. Please try again.");
        toast.error(data.error || "Registration failed. Please try again.");
      }
    } catch {
      setApiError("Network error. Please check your connection and try again.");
      toast.error("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // Reusable field wrapper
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

  // Section heading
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
                      <Field label="City">
                        <input
                          type="text"
                          className="common-input rounded-8"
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
                    style={{ width: "18px", height: "18px", accentColor: "var(--main-600)" }}
                  />
                  <label htmlFor="terms" style={{ fontSize: "13px", lineHeight: 1.6, color: "#555" }}>
                    I agree to the{" "}
                    <Link href="/terms" className="text-main-600 fw-medium">
                      Terms & Conditions
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-main-600 fw-medium">
                      Privacy Policy
                    </Link>{" "}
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
    </section>
  );
};

export default Account;
