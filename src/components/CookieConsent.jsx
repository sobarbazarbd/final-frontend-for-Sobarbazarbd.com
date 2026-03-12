"use client";
import { useState, useEffect } from "react";
import "./CookieConsent.scss";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAccepted, setIsAccepted] = useState(true);

  useEffect(() => {
    // Check if user has already accepted cookies
    const consent = localStorage.getItem("sobarbazar_cookie_consent");
    if (!consent) {
      // Show banner after a short delay
      setTimeout(() => {
        setIsVisible(true);
        setIsAccepted(false);
      }, 1500);
    }
  }, []);

  const handleAccept = () => {
    // Store consent in localStorage
    localStorage.setItem("sobarbazar_cookie_consent", "accepted");
    localStorage.setItem("sobarbazar_cookie_consent_date", new Date().toISOString());
    
    // Enable caching preferences
    localStorage.setItem("sobarbazar_cache_enabled", "true");
    
    // Hide the banner with animation
    setIsVisible(false);
    
    // Set accepted state
    setTimeout(() => {
      setIsAccepted(true);
    }, 300);
  };

  const handleDecline = () => {
    // Store decline decision
    localStorage.setItem("sobarbazar_cookie_consent", "declined");
    localStorage.setItem("sobarbazar_cache_enabled", "false");
    
    // Hide the banner
    setIsVisible(false);
    setTimeout(() => {
      setIsAccepted(true);
    }, 300);
  };

  if (isAccepted) {
    return null;
  }

  return (
    <div className={`cookie-consent-container ${isVisible ? "show" : ""}`}>
      <div className="cookie-consent-content">
        <div className="cookie-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="1" fill="currentColor"></circle>
            <circle cx="8" cy="8" r="1" fill="currentColor"></circle>
            <circle cx="16" cy="8" r="1" fill="currentColor"></circle>
            <circle cx="8" cy="16" r="1" fill="currentColor"></circle>
            <circle cx="16" cy="16" r="1" fill="currentColor"></circle>
          </svg>
        </div>
        
        <div className="cookie-text">
          <h4>আমরা কুকিজ ব্যবহার করি</h4>
          <p>
            আপনার ব্রাউজিং অভিজ্ঞতা উন্নত করতে এবং সাইট দ্রুত লোড করতে আমরা কুকিজ এবং ক্যাশিং ব্যবহার করি।
            <span className="cookie-benefits">এটি সাইটকে আরও দ্রুত এবং কার্যকর করে তুলবে।</span>
          </p>
        </div>

        <div className="cookie-actions">
          <button 
            className="cookie-btn cookie-btn-accept" 
            onClick={handleAccept}
            aria-label="Accept cookies"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            গ্রহণ করুন
          </button>
          
          <button 
            className="cookie-btn cookie-btn-decline" 
            onClick={handleDecline}
            aria-label="Decline cookies"
          >
            প্রত্যাখ্যান
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
