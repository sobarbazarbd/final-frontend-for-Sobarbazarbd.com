"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import "./preloader.css";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.hetdcl.com";

const Preloader = ({ onComplete }) => {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [stage, setStage] = useState("welcome"); // welcome, popup
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [activeStores, setActiveStores] = useState([]);

  useEffect(() => {
    setMounted(true);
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

    // Rakamari exclusive store (always shown)
    const rakamariStore = {
      id: "rokomari",
      name: "RAKAMARI",
      logo: "/assets/images/thumbs/rokomari-logo.png",
      description: "Exclusive Online Store",
      isExclusive: true,
    };

    // Fetch active stores from API
    fetch(`${API_BASE_URL}/api/v1.0/stores/public/`)
      .then((res) => res.ok ? res.json() : null)
      .then((json) => {
        const stores = json?.data || (Array.isArray(json) ? json : []);
        const active = stores.filter((s) => s.is_active !== false);
        // Insert Rakamari in the middle of the list
        const mid = Math.floor(active.length / 2);
        const withRakamari = [...active.slice(0, mid), rakamariStore, ...active.slice(mid)];
        setActiveStores(withRakamari.length > 1 ? withRakamari : [rakamariStore, ...active]);
      })
      .catch(() => {
        setActiveStores([rakamariStore]);
      });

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

  // Avoid hydration mismatch — render nothing until mounted on client
  if (!mounted) return null;
  if (sessionStorage.getItem("sobarbazar_visited")) return null;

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
            <span className="btn-bangla-text">(উদ্যোক্তা হউন)</span>
          </a>
        </div>
      </div>

      {/* Shop Selection Popup - Full Width */}
      <div className={`shop-popup-overlay ${showPopup ? "show" : ""}`}>
        <div className={`shop-popup-full ${showPopup ? "show" : ""}`}>
          {/* Close / Back button */}
          <button className="popup-back-btn" onClick={() => { setShowPopup(false); setStage("welcome"); }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            পেছনে যান
          </button>

          <div className="popup-full-header">
            <h2>আপনাদের সেবা বেছে নিন</h2>
            <p>Choose Your Shopping Experience</p>
          </div>

          {/* Two Buttons Side by Side */}
          <div className="popup-shop-buttons">
            <button
              className="popup-shop-card retail"
              onClick={() => handleShopSelect("retail")}
            >
              <div className="popup-card-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </div>
              <h3>Retail Shop</h3>
              <span className="popup-card-bangla">(খুচরা বিক্রেতা)</span>
              <span className="popup-card-enter">Enter →</span>
            </button>

            <button
              className="popup-shop-card wholesale"
              onClick={() => handleShopSelect("wholesale")}
            >
              <div className="popup-card-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3>Wholesale Shop</h3>
              <span className="popup-card-bangla">(পাইকারি বিক্রেতা)</span>
              <span className="popup-card-enter">Enter →</span>
            </button>
          </div>

          {/* Active Stores Slider */}
          {activeStores.length > 0 && (
          <div className="popup-stores-section">
            <h4 className="stores-section-title">
              <span className="stores-dot"></span>
              আমাদের সক্রিয় দোকানসমূহ
            </h4>
            <div className="stores-slider-wrapper">
              <div className="stores-slider-track">
                {[...activeStores, ...activeStores].map((store, i) => (
                  <div className="store-slide-card" key={i}>
                    <div className="store-slide-img">
                      <img
                        src={store.logo || "/assets/images/logo/sobarbazarbd-logo.png"}
                        alt={store.name}
                        onError={(e) => { e.currentTarget.src = "/assets/images/logo/sobarbazarbd-logo.png"; }}
                      />
                    </div>
                    <div className="store-slide-info">
                      <h5>{store.name}</h5>
                      <span className="store-slide-cat">{store.description || store.store_type || ""}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Preloader;
