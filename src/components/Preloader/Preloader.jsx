"use client";
import React, { useState, useEffect } from "react";
import "./preloader.css";

const Preloader = ({ onComplete }) => {
  const [mounted, setMounted] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    setMounted(true);

    // If already visited before, skip preloader immediately
    if (localStorage.getItem("sobarbazar_preloader_shown")) {
      onComplete && onComplete();
      return;
    }

    // Show welcome content with fade-in
    const showTimer = setTimeout(() => {
      setShowWelcome(true);
    }, 100);

    // Auto-dismiss after 2.5 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2500);

    const completeTimer = setTimeout(() => {
      localStorage.setItem("sobarbazar_preloader_shown", "1");
      onComplete && onComplete();
    }, 3000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className={`preloader-container no-door ${fadeOut ? "fade-out" : ""}`}>
      {/* Decorative Floating Particles */}
      <div className="floating-particles">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        <div className="particle particle-5"></div>
        <div className="particle particle-6"></div>
      </div>

      {/* Welcome Content */}
      <div className={`welcome-content ${showWelcome ? "show" : ""}`}>
        <div className="welcome-logo welcome-logo--round">
          <img
            src="/assets/images/logo/sobarbazarbd-logo.png"
            alt="SobarBazarBD"
            className="logo-img logo-img-round"
          />
        </div>
        <h1 className="welcome-title-single">Welcome to SobarBazarBD</h1>
      </div>
    </div>
  );
};

export default Preloader;
