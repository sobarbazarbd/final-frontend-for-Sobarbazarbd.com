"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaGoogle, FaFacebookF, FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    re_password: "",
    name: "",
    phone: "",
    shipping_address: "",
    gender: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.re_password) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com"}/api/v1.0/customers/register/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: formData.username,
            password: formData.password,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            shipping_address: formData.shipping_address,
            gender: formData.gender,
          }),
        }
      );
      const data = await res.json();
      if (res.ok) {
        toast.success("Registration successful! Please login.");
        window.location.href = "/login";
      } else {
        toast.error(data.error || "Registration failed");
      }
    } catch {
      toast.error("Registration failed");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = "common-input rounded-8";

  return (
    <section className="py-60" style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div className="container container-lg">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-11">
            <div
              className="bg-white rounded-20 overflow-hidden d-flex flex-column flex-lg-row"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.07)" }}
            >
              {/* ──── Left Branded Panel ──── */}
              <div
                className="d-none d-lg-flex flex-column justify-content-between p-40 position-relative overflow-hidden"
                style={{
                  background: "#eefff7",
                  width: "420px",
                  flexShrink: 0,
                }}
              >
                {/* Decorative */}
                <div
                  className="position-absolute rounded-circle"
                  style={{ width: "250px", height: "250px", background: "rgba(41,158,96,0.08)", top: "-60px", right: "-60px" }}
                />
                <div
                  className="position-absolute rounded-circle"
                  style={{ width: "180px", height: "180px", background: "rgba(41,158,96,0.06)", bottom: "-50px", left: "-50px" }}
                />

                <div className="position-relative z-1">
                  {/* Logo */}
                  <Link href="/">
                    <img
                      src="/assets/images/logo/logo.png"
                      alt="SobarbazarBD"
                      style={{ height: "64px", objectFit: "contain" }}
                    />
                  </Link>

                  <div className="mt-48">
                    <h3 className="fw-bold mb-12" style={{ lineHeight: 1.3, color: "#1a1a2e" }}>
                      Join SobarbazarBD
                    </h3>
                    <p style={{ color: "#5a6e64", fontSize: "14px", lineHeight: 1.7 }}>
                      Create your account and start shopping from Bangladesh's trusted online marketplace. Access thousands of products at the best prices.
                    </p>
                  </div>
                </div>

                <div className="position-relative z-1">
                  {/* Benefits */}
                  <div className="d-flex flex-column gap-14 mb-32">
                    {[
                      { icon: "ph ph-truck", text: "Fast delivery across Bangladesh" },
                      { icon: "ph ph-shield-check", text: "100% genuine products guaranteed" },
                      { icon: "ph ph-credit-card", text: "Secure & easy payment options" },
                      { icon: "ph ph-tag", text: "Exclusive deals for members" },
                    ].map((item, i) => (
                      <div key={i} className="d-flex align-items-center gap-12">
                        <div
                          className="d-flex align-items-center justify-content-center rounded-8"
                          style={{ width: "32px", height: "32px", background: "rgba(41,158,96,0.15)", flexShrink: 0 }}
                        >
                          <i className={item.icon} style={{ fontSize: "16px", color: "var(--main-600)" }} />
                        </div>
                        <span style={{ color: "#3d5248", fontSize: "13px" }}>{item.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div
                    className="p-16 rounded-12"
                    style={{ background: "rgba(41,158,96,0.06)", border: "1px solid rgba(41,158,96,0.12)" }}
                  >
                    <div className="d-flex justify-content-between text-center">
                      <div>
                        <h6 className="fw-bold mb-2" style={{ color: "var(--main-600)" }}>15K+</h6>
                        <span style={{ color: "#8fa89b", fontSize: "11px" }}>Happy Customers</span>
                      </div>
                      <div style={{ width: "1px", background: "rgba(41,158,96,0.15)" }} />
                      <div>
                        <h6 className="fw-bold mb-2" style={{ color: "var(--main-600)" }}>2K+</h6>
                        <span style={{ color: "#8fa89b", fontSize: "11px" }}>Brands</span>
                      </div>
                      <div style={{ width: "1px", background: "rgba(41,158,96,0.15)" }} />
                      <div>
                        <h6 className="fw-bold mb-2" style={{ color: "var(--main-600)" }}>152K</h6>
                        <span style={{ color: "#8fa89b", fontSize: "11px" }}>Products</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ──── Right Form Panel ──── */}
              <div className="flex-grow-1 p-32 p-md-40 d-flex flex-column justify-content-center">
                {/* Mobile logo */}
                <div className="d-lg-none text-center mb-24">
                  <Link href="/">
                    <img
                      src="/assets/images/logo/logo.png"
                      alt="SobarbazarBD"
                      style={{ height: "40px", objectFit: "contain" }}
                    />
                  </Link>
                </div>

                <div className="mb-28">
                  <h4 className="fw-bold mb-8">Create Account</h4>
                  <p className="text-gray-500 mb-0" style={{ fontSize: "14px" }}>
                    Fill in your details to get started
                  </p>
                </div>

                {/* Social Signup */}
                <div className="row g-3 mb-20">
                  <div className="col-6">
                    <button
                      type="button"
                      onClick={() => console.log("Google signup")}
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
                      onClick={() => console.log("Facebook signup")}
                      className="w-100 d-flex align-items-center justify-content-center gap-8 bg-white border border-gray-200 rounded-8 py-12 fw-medium hover-border-main-600 transition-2"
                      style={{ fontSize: "14px", cursor: "pointer" }}
                    >
                      <FaFacebookF style={{ color: "#1877f2" }} />
                      <span className="text-gray-700">Facebook</span>
                    </button>
                  </div>
                </div>

                {/* Divider */}
                <div className="d-flex align-items-center gap-16 mb-24">
                  <div className="flex-grow-1" style={{ height: "1px", background: "#e5e7eb" }} />
                  <span className="text-gray-400 fw-medium" style={{ fontSize: "12px" }}>OR</span>
                  <div className="flex-grow-1" style={{ height: "1px", background: "#e5e7eb" }} />
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Row 1: Username + Full Name */}
                  <div className="row g-3 mb-16">
                    <div className="col-md-6">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Username <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={inputClass}
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Choose a username"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={inputClass}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  {/* Row 2: Email + Phone */}
                  <div className="row g-3 mb-16">
                    <div className="col-md-6">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className={inputClass}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Phone <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={inputClass}
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="01XXXXXXXXX"
                        required
                      />
                    </div>
                  </div>

                  {/* Row 3: Address + Gender */}
                  <div className="row g-3 mb-16">
                    <div className="col-md-8">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Shipping Address <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={inputClass}
                        name="shipping_address"
                        value={formData.shipping_address}
                        onChange={handleChange}
                        placeholder="Enter your shipping address"
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Gender
                      </label>
                      <select
                        className={inputClass}
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Passwords */}
                  <div className="row g-3 mb-20">
                    <div className="col-md-6">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Password <span className="text-danger">*</span>
                      </label>
                      <div className="position-relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          className={inputClass}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Min 6 characters"
                          required
                        />
                        <span
                          className="position-absolute top-50 translate-middle-y text-gray-500"
                          style={{ right: "14px", cursor: "pointer" }}
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FaEye /> : <FaEyeSlash />}
                        </span>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="d-block fw-medium text-neutral-900 mb-6" style={{ fontSize: "13px" }}>
                        Confirm Password <span className="text-danger">*</span>
                      </label>
                      <div className="position-relative">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          className={inputClass}
                          name="re_password"
                          value={formData.re_password}
                          onChange={handleChange}
                          placeholder="Re-enter password"
                          required
                        />
                        <span
                          className="position-absolute top-50 translate-middle-y text-gray-500"
                          style={{ right: "14px", cursor: "pointer" }}
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div
                    className="d-flex align-items-start gap-10 p-14 rounded-10 mb-24"
                    style={{ background: "rgba(41,158,96,0.04)", border: "1px solid rgba(41,158,96,0.12)" }}
                  >
                    <input
                      type="checkbox"
                      id="terms"
                      required
                      className="mt-4 flex-shrink-0"
                      style={{ width: "16px", height: "16px", accentColor: "var(--main-600)" }}
                    />
                    <label htmlFor="terms" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                      I agree to the{" "}
                      <Link href="/terms" className="fw-medium" style={{ color: "var(--main-600)" }}>
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="fw-medium" style={{ color: "var(--main-600)" }}>
                        Privacy Policy
                      </Link>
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
                      boxShadow: "0 4px 16px rgba(41,158,96,0.3)",
                      cursor: loading ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <i className="ph ph-user-plus" style={{ fontSize: "20px" }} />
                        Create Account
                      </>
                    )}
                  </button>

                  {/* Security note */}
                  <div className="d-flex align-items-center justify-content-center gap-8 mt-12">
                    <i className="ph ph-lock-simple" style={{ fontSize: "13px", color: "var(--main-600)" }} />
                    <span className="text-gray-400" style={{ fontSize: "11px" }}>
                      Your information is secure and encrypted
                    </span>
                  </div>
                </form>

                {/* Login link */}
                <div className="text-center mt-24 pt-20" style={{ borderTop: "1px solid #f0f0f0" }}>
                  <p className="text-gray-500 mb-0" style={{ fontSize: "14px" }}>
                    Already have an account?{" "}
                    <Link href="/login" className="fw-semibold" style={{ color: "var(--main-600)" }}>
                      Log In
                      <i className="ph ph-arrow-right ms-4" />
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignupPage;
