"use client";
import React, { useState, useEffect } from "react";

const WhatsappFloat = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const phoneNumber = "8801713332003"; // WhatsApp format (no + or spaces)
  const message = "Hello! I have a question about your products.";

  useEffect(() => {
    // Show button after a short delay
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div
        className={`whatsapp-float ${isVisible ? "whatsapp-float--visible" : ""}`}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={handleWhatsAppClick}
        role="button"
        tabIndex={0}
        aria-label="Chat on WhatsApp"
      >
        <div className="whatsapp-float__icon">
          <svg
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            width="28"
            height="28"
          >
            <path d="M16.002 0h-.004C7.165 0 0 7.165 0 16c0 3.498 1.126 6.73 3.036 9.362L1.05 30.95l5.766-1.932C9.271 30.87 12.523 32 16.002 32 24.836 32 32 24.837 32 16S24.836 0 16.002 0zm9.38 22.775c-.393 1.104-1.943 2.025-3.18 2.292-.84.178-1.937.32-5.628-1.21-4.714-1.952-7.762-6.733-7.996-7.047-.226-.314-1.895-2.52-1.895-4.805s1.2-3.41 1.625-3.877c.354-.388.772-.485 1.03-.485.257 0 .515.002.74.013.237.012.556-.09.87.663.32.77 1.094 2.67 1.19 2.864.096.193.16.42.032.678-.128.257-.193.418-.385.644-.193.225-.405.503-.578.676-.193.193-.394.402-.17.787.226.385.998 1.646 2.143 2.666 1.473 1.313 2.715 1.722 3.1 1.914.385.193.61.16.835-.096.226-.257.966-1.125 1.223-1.51.257-.386.514-.322.867-.193.354.128 2.24 1.057 2.625 1.25.385.192.642.29.74.45.096.16.096.932-.297 2.036z" />
          </svg>
        </div>

        {showTooltip && (
          <div className="whatsapp-float__tooltip">
            <span>Chat with us on WhatsApp</span>
          </div>
        )}

        <div className="whatsapp-float__pulse"></div>
      </div>

      <style jsx>{`
        .whatsapp-float {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9999;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #25d366 0%, #128c7e 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4),
                      0 2px 6px rgba(0, 0, 0, 0.15);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          transform: scale(0.8) translateY(20px);
        }

        .whatsapp-float--visible {
          opacity: 1;
          transform: scale(1) translateY(0);
        }

        .whatsapp-float:hover {
          transform: scale(1.1) translateY(-4px);
          box-shadow: 0 8px 20px rgba(37, 211, 102, 0.5),
                      0 4px 10px rgba(0, 0, 0, 0.2);
        }

        .whatsapp-float:active {
          transform: scale(1.05) translateY(-2px);
        }

        .whatsapp-float__icon {
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
        }

        .whatsapp-float__pulse {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #25d366;
          opacity: 0.6;
          animation: whatsapp-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .whatsapp-float__tooltip {
          position: absolute;
          right: 70px;
          top: 50%;
          transform: translateY(-50%);
          background: #fff;
          color: #333;
          padding: 10px 16px;
          border-radius: 8px;
          white-space: nowrap;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          font-size: 14px;
          font-weight: 500;
          animation: tooltip-fade-in 0.2s ease;
        }

        .whatsapp-float__tooltip::after {
          content: '';
          position: absolute;
          right: -8px;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 0;
          border-left: 8px solid #fff;
          border-top: 6px solid transparent;
          border-bottom: 6px solid transparent;
        }

        @keyframes whatsapp-pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.3);
            opacity: 0;
          }
        }

        @keyframes tooltip-fade-in {
          from {
            opacity: 0;
            transform: translateY(-50%) translateX(10px);
          }
          to {
            opacity: 1;
            transform: translateY(-50%) translateX(0);
          }
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .whatsapp-float {
            bottom: 20px;
            right: 20px;
            width: 56px;
            height: 56px;
          }

          .whatsapp-float__icon svg {
            width: 26px;
            height: 26px;
          }

          .whatsapp-float__tooltip {
            display: none;
          }
        }

        /* Ensure button is above other elements */
        @media (min-width: 1200px) {
          .whatsapp-float {
            right: 30px;
          }
        }
      `}</style>
    </>
  );
};

export default WhatsappFloat;
