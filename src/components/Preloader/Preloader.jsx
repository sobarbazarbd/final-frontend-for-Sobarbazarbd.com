"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "./preloader.css";

const Preloader = ({ onComplete }) => {
  const router = useRouter();
  const [stage, setStage] = useState("welcome"); // welcome, popup
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Check if user has already selected shop type in this session
    const hasVisited = sessionStorage.getItem("sobarbazar_visited");
    if (hasVisited) {
      onComplete && onComplete();
      return;
    }

    // Show welcome screen immediately with fade-in animation
    const welcomeTimer = setTimeout(() => {
      setShowWelcome(true);
    }, 100);

    return () => {
      clearTimeout(welcomeTimer);
    };
  }, []);

  const handleStartShopping = () => {
    setShowPopup(true);
    setStage("popup");
  };

  const handleShopSelect = (shopType) => {
    // Store the selection
    sessionStorage.setItem("sobarbazar_visited", "true");
    sessionStorage.setItem("sobarbazar_shop_type", shopType);
    localStorage.setItem("sobarbazar_shop_type", shopType);

    // Fade out and redirect
    setFadeOut(true);
    setTimeout(() => {
      onComplete && onComplete();

      // Keep current URL for retail so deep links (e.g. product pages) are preserved
      if (shopType === "wholesale") {
        router.push("/wholesale");
      }
    }, 500);
  };

  // If already visited, don't render
  if (typeof window !== "undefined" && sessionStorage.getItem("sobarbazar_visited")) {
    return null;
  }

  return (
    <div className={`preloader-container stage-${stage} no-door ${fadeOut ? "fade-out" : ""}`}>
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
        <p className="welcome-subtitle">Your One-Stop Shopping Destination</p>

        <div className="welcome-buttons">
          <button
            className={`start-shopping-btn ${showWelcome ? "show" : ""}`}
            onClick={handleStartShopping}
          >
            <span className="btn-text">Start Shopping</span>
            <span className="btn-bangla-text">(কেনাকাটা এইখানে)</span>
          </button>
          <a
            href="/become-seller"
            className={`become-seller-btn ${showWelcome ? "show" : ""}`}
            onClick={() => {
              sessionStorage.setItem("sobarbazar_visited", "true");
            }}
          >
            <span className="btn-main-row">
              <i className="ph-fill ph-storefront"></i>
              <span className="btn-text">Become a Seller</span>
            </span>
            <span className="btn-bangla-text">(উদ্যোক্তা হন)</span>
          </a>
        </div>
      </div>

      {/* Shop Selection Popup */}
      <div className={`shop-popup-overlay ${showPopup ? "show" : ""}`}>
        <div className={`shop-popup ${showPopup ? "show" : ""}`}>
          <div className="popup-header">
            <h2>Choose Your Shopping Experience</h2>
            <p>Select the type of shop that suits your needs</p>
          </div>

          <div className="popup-options">
            {/* Retail Shop Option */}
            <button
              className="shop-option retail"
              onClick={() => handleShopSelect("retail")}
            >
              <div className="option-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </div>
              <div className="option-content">
                <h3>Retail Shop</h3>
                <p>Shop for personal use with competitive prices</p>
                <ul className="option-features">
                  <li>Individual purchases</li>
                  <li>Regular discounts</li>
                  <li>Easy returns</li>
                </ul>
              </div>
              <div className="option-arrow">
                <span className="enter-text">Enter</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </button>

            {/* Wholesale Shop Option */}
            <button
              className="shop-option wholesale"
              onClick={() => handleShopSelect("wholesale")}
            >
              <div className="option-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <div className="option-content">
                <h3>Wholesale Shop</h3>
                <p>Bulk orders at wholesale prices for businesses</p>
                <ul className="option-features">
                  <li>Bulk discounts</li>
                  <li>Business pricing</li>
                  <li>Dedicated support</li>
                </ul>
              </div>
              <div className="option-arrow">
                <span className="enter-text">Enter</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
