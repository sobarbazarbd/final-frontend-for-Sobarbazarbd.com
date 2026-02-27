"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaGoogle, FaFacebookF, FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(formData.username, formData.password);
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-60" style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div className="container container-lg">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-11">
            <div
              className="bg-white rounded-20 overflow-hidden d-flex flex-column flex-lg-row"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.07)", minHeight: "560px" }}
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
                {/* Decorative circles */}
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

                  <div className="mt-40">
                    <h3 className="fw-bold mb-12" style={{ lineHeight: 1.3, color: "#1a1a2e" }}>
                      Welcome Back
                    </h3>
                    <p style={{ color: "#5a6e64", fontSize: "14px", lineHeight: 1.7 }}>
                      Login to access your account, track orders, manage your wishlist, and enjoy a personalised shopping experience.
                    </p>
                  </div>
                </div>

                <div className="position-relative z-1">
                  {/* Features */}
                  <div className="d-flex flex-column gap-14 mb-32">
                    {[
                      { icon: "ph ph-shopping-bag", text: "Track your orders in real time" },
                      { icon: "ph ph-heart", text: "Save items to your wishlist" },
                      { icon: "ph ph-tag", text: "Get exclusive deals & offers" },
                    ].map((item, i) => (
                      <div key={i} className="d-flex align-items-center gap-12">
                        <div
                          className="d-flex align-items-center justify-content-center rounded-8"
                          style={{ width: "32px", height: "32px", background: "rgba(41,158,96,0.12)", flexShrink: 0 }}
                        >
                          <i className={item.icon} style={{ fontSize: "16px", color: "var(--main-600)" }} />
                        </div>
                        <span style={{ color: "#3d5248", fontSize: "13px" }}>{item.text}</span>
                      </div>
                    ))}
                  </div>

                  <p style={{ color: "#8fa89b", fontSize: "12px" }}>
                    Secure login powered by SobarbazarBD
                  </p>
                </div>
              </div>

              {/* ──── Right Form Panel ──── */}
              <div className="flex-grow-1 p-32 p-md-48 d-flex flex-column justify-content-center">
                {/* Mobile logo */}
                <div className="d-lg-none text-center mb-32">
                  <Link href="/">
                    <img
                      src="/assets/images/logo/logo.png"
                      alt="SobarbazarBD"
                      style={{ height: "40px", objectFit: "contain" }}
                    />
                  </Link>
                </div>

                <div className="mb-32">
                  <h4 className="fw-bold mb-8">Log In</h4>
                  <p className="text-gray-500 mb-0" style={{ fontSize: "14px" }}>
                    Enter your credentials to access your account
                  </p>
                </div>

                {/* Social Login */}
                <div className="row g-3 mb-24">
                  <div className="col-6">
                    <button
                      type="button"
                      onClick={() => console.log("Google login")}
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
                      onClick={() => console.log("Facebook login")}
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
                  <span className="text-gray-400 fw-medium" style={{ fontSize: "12px" }}>OR</span>
                  <div className="flex-grow-1" style={{ height: "1px", background: "#e5e7eb" }} />
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-20">
                    <label className="d-block fw-medium text-neutral-900 mb-8" style={{ fontSize: "14px" }}>
                      Username or Email <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="common-input rounded-8"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Enter your username or email"
                      required
                    />
                  </div>

                  <div className="mb-12">
                    <label className="d-block fw-medium text-neutral-900 mb-8" style={{ fontSize: "14px" }}>
                      Password <span className="text-danger">*</span>
                    </label>
                    <div className="position-relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        className="common-input rounded-8"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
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

                  {/* Remember + Forgot */}
                  <div className="d-flex align-items-center justify-content-between mb-28">
                    <div className="d-flex align-items-center gap-8">
                      <input
                        type="checkbox"
                        id="remember"
                        style={{ width: "16px", height: "16px", accentColor: "var(--main-600)" }}
                      />
                      <label htmlFor="remember" className="text-gray-600" style={{ fontSize: "13px" }}>
                        Remember me
                      </label>
                    </div>
                    <Link
                      href="/forgot-password"
                      className="fw-medium"
                      style={{ fontSize: "13px", color: "var(--main-600)" }}
                    >
                      Forgot password?
                    </Link>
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
                        Logging in...
                      </>
                    ) : (
                      <>
                        <i className="ph ph-sign-in" style={{ fontSize: "20px" }} />
                        Log In
                      </>
                    )}
                  </button>
                </form>

                {/* Sign up link */}
                <div className="text-center mt-28 pt-24" style={{ borderTop: "1px solid #f0f0f0" }}>
                  <p className="text-gray-500 mb-0" style={{ fontSize: "14px" }}>
                    Don't have an account?{" "}
                    <Link href="/signup" className="fw-semibold" style={{ color: "var(--main-600)" }}>
                      Create Account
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

export default LoginPage;
