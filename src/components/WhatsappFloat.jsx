"use client";
import React, { useState, useEffect } from "react";

const WhatsappFloat = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showAppPromo, setShowAppPromo] = useState(false);
  const phoneNumber = "8801348080750";
  const message = "Hello! I have a question about your products.";
  const appDownloadUrl = process.env.NEXT_PUBLIC_MOBILE_APP_URL || "#";

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {showAppPromo && (
        <aside className="app-promo-panel" aria-label="মোবাইল অ্যাপের বিশেষ ছাড়">
          <button
            type="button"
            className="app-promo-panel__close"
            onClick={() => setShowAppPromo(false)}
            aria-label="অ্যাপ অফার বন্ধ করুন"
          >
            ×
          </button>
          <span className="app-promo-panel__eyebrow">অ্যাপ ব্যবহারকারীদের জন্য</span>
          <strong className="app-promo-panel__title">অ্যাপেই ৫% ছাড়</strong>
          <p className="app-promo-panel__copy">
            মোবাইল অ্যাপটি ডাউনলোড করুন। সকল পণ্যে ৫% ছাড় পান।
          </p>
          <a
            className={`app-promo-panel__download ${appDownloadUrl === "#" ? "app-promo-panel__download--pending" : ""}`}
            href={appDownloadUrl}
            target={appDownloadUrl === "#" ? undefined : "_blank"}
            rel={appDownloadUrl === "#" ? undefined : "noopener noreferrer"}
            onClick={(event) => appDownloadUrl === "#" && event.preventDefault()}
            aria-disabled={appDownloadUrl === "#"}
          >
            অ্যাপ ডাউনলোড করুন
            <span aria-hidden="true">→</span>
          </a>
        </aside>
      )}

      <button
        type="button"
        className={`app-discount-float ${isVisible ? "app-discount-float--visible" : ""}`}
        onClick={() => setShowAppPromo((current) => !current)}
        aria-label="মোবাইল অ্যাপ ডাউনলোড করে সকল পণ্যে ৫% ছাড় পান"
        aria-expanded={showAppPromo}
        title="মোবাইল অ্যাপ ডাউনলোড করে সকল পণ্যে ৫% ছাড় পান"
      >
        <span className="app-discount-float__value">5%</span>
        <span className="app-discount-float__label">OFF</span>
      </button>

      <div
        className={`whatsapp-float ${isVisible ? "whatsapp-float--visible" : ""}`}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={handleWhatsAppClick}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleWhatsAppClick();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Chat on WhatsApp"
      >
        <div className="whatsapp-float__icon">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="28" height="28">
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
        .app-promo-panel {
          position: fixed;
          right: 24px;
          bottom: 174px;
          z-index: 9998;
          width: 270px;
          padding: 17px;
          border: 1px solid rgba(41, 158, 96, 0.22);
          border-radius: 14px;
          background: #fff;
          color: #17251d;
          box-shadow: 0 14px 34px rgba(17, 65, 39, 0.18), 0 3px 9px rgba(0, 0, 0, 0.08);
          animation: app-promo-open 0.2s ease-out;
        }

        .app-promo-panel::after {
          content: '';
          position: absolute;
          right: 20px;
          bottom: -8px;
          width: 15px;
          height: 15px;
          background: #fff;
          border-right: 1px solid rgba(41, 158, 96, 0.22);
          border-bottom: 1px solid rgba(41, 158, 96, 0.22);
          transform: rotate(45deg);
        }

        .app-promo-panel__close {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 30px;
          height: 30px;
          padding: 0;
          border: 0;
          border-radius: 50%;
          background: #eef7f2;
          color: #476052;
          font-size: 20px;
          line-height: 1;
          cursor: pointer;
        }

        .app-promo-panel__eyebrow {
          display: block;
          margin: 0 34px 5px 0;
          color: #1c8c50;
          font-size: 11px;
          font-weight: 800;
          line-height: 1.3;
        }

        .app-promo-panel__title {
          display: block;
          margin-bottom: 5px;
          font-size: 18px;
          font-weight: 850;
          line-height: 1.3;
        }

        .app-promo-panel__copy {
          margin: 0 0 12px;
          color: #59685f;
          font-size: 13px;
          line-height: 1.55;
        }

        .app-promo-panel__download {
          min-height: 42px;
          padding: 9px 12px;
          border-radius: 9px;
          background: #299e60;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          transition: background 0.18s ease, transform 0.18s ease;
        }

        .app-promo-panel__download:hover {
          background: #207f4e;
          color: #fff;
          transform: translateY(-1px);
        }

        .app-promo-panel__download--pending {
          background: #789486;
          cursor: default;
        }

        @keyframes app-promo-open {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .app-discount-float {
          position: fixed;
          right: 24px;
          bottom: 100px;
          z-index: 9998;
          width: 60px;
          height: 60px;
          padding: 0;
          border: 3px solid #fff;
          border-radius: 50%;
          background: linear-gradient(145deg, #ffb703 0%, #f57c00 100%);
          color: #fff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          cursor: pointer;
          box-shadow: 0 5px 16px rgba(245, 124, 0, 0.34), 0 2px 6px rgba(0, 0, 0, 0.16);
          opacity: 0;
          transform: scale(0.8) translateY(16px);
          transition: opacity 0.25s ease, transform 0.25s ease, box-shadow 0.2s ease;
        }

        .app-discount-float--visible {
          opacity: 1;
          transform: scale(1) translateY(0);
        }

        .app-discount-float:hover {
          color: #fff;
          transform: scale(1.08) translateY(-2px);
          box-shadow: 0 8px 20px rgba(245, 124, 0, 0.42), 0 3px 8px rgba(0, 0, 0, 0.18);
        }

        .app-discount-float:focus-visible,
        .app-promo-panel__close:focus-visible,
        .app-promo-panel__download:focus-visible,
        .whatsapp-float:focus-visible {
          outline: 3px solid rgba(41, 158, 96, 0.38);
          outline-offset: 3px;
        }

        .app-discount-float__value {
          font-size: 18px;
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.4px;
        }

        .app-discount-float__label {
          margin-top: 3px;
          font-size: 10px;
          font-weight: 900;
          line-height: 1;
          letter-spacing: 0.9px;
        }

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
          box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4), 0 2px 6px rgba(0, 0, 0, 0.15);
          transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
          opacity: 0;
          transform: scale(0.8) translateY(20px);
        }

        .whatsapp-float--visible {
          opacity: 1;
          transform: scale(1) translateY(0);
        }

        .whatsapp-float:hover {
          transform: scale(1.1) translateY(-4px);
          box-shadow: 0 8px 20px rgba(37, 211, 102, 0.5), 0 4px 10px rgba(0, 0, 0, 0.2);
        }

        .whatsapp-float:active { transform: scale(1.05) translateY(-2px); }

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
          inset: 0;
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
          border-left: 8px solid #fff;
          border-top: 6px solid transparent;
          border-bottom: 6px solid transparent;
        }

        @keyframes whatsapp-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.3); opacity: 0; }
        }

        @keyframes tooltip-fade-in {
          from { opacity: 0; transform: translateY(-50%) translateX(10px); }
          to { opacity: 1; transform: translateY(-50%) translateX(0); }
        }

        @media (max-width: 768px) {
          .app-promo-panel {
            right: 16px;
            bottom: 226px;
            width: min(270px, calc(100vw - 32px));
          }

          .app-promo-panel::after { right: 23px; }

          .app-discount-float {
            right: 20px;
            bottom: 158px;
            width: 56px;
            height: 56px;
          }
          .app-discount-float__value { font-size: 17px; }
          .whatsapp-float {
            bottom: 90px;
            right: 20px;
            width: 56px;
            height: 56px;
          }
          .whatsapp-float__icon svg { width: 26px; height: 26px; }
          .whatsapp-float__tooltip { display: none; }
        }

        @media (min-width: 1200px) {
          .app-promo-panel,
          .app-discount-float,
          .whatsapp-float { right: 30px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .app-promo-panel,
          .app-discount-float,
          .whatsapp-float { transition: none; }
          .whatsapp-float__pulse { animation: none; }
        }
      `}</style>
    </>
  );
};

export default WhatsappFloat;
