"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useCart } from "@/context/CartContext";

const FloatingCart = () => {
  const { cartCount, openSidebar } = useCart();
  const [isBouncing, setIsBouncing] = useState(false);
  const [flyingItems, setFlyingItems] = useState([]);
  const [prevCount, setPrevCount] = useState(cartCount);
  const bagRef = useRef(null);
  const idCounter = useRef(0);

  // Badge pop animation when count changes
  const countChanged = cartCount !== prevCount;
  useEffect(() => {
    setPrevCount(cartCount);
  }, [cartCount]);

  // Listen for flyToCart events
  useEffect(() => {
    const handler = (e) => {
      const { imageUrl, startX, startY } = e.detail;
      const id = ++idCounter.current;

      // Get bag position at dispatch time
      let endX = window.innerWidth - 40;
      let endY = window.innerHeight / 2;
      if (bagRef.current) {
        const rect = bagRef.current.getBoundingClientRect();
        endX = rect.left + rect.width / 2;
        endY = rect.top + rect.height / 2;
      }

      setFlyingItems((prev) => [
        ...prev,
        { id, imageUrl, startX, startY, endX, endY },
      ]);

      // Remove flying item after animation and trigger bounce
      setTimeout(() => {
        setFlyingItems((prev) => prev.filter((item) => item.id !== id));
        setIsBouncing(true);
        setTimeout(() => setIsBouncing(false), 500);
      }, 700);
    };

    window.addEventListener("flyToCart", handler);
    return () => window.removeEventListener("flyToCart", handler);
  }, []);

  return (
    <>
      {/* Sticky floating bag */}
      <div className="floating-cart" ref={bagRef}>
        <button
          className={`floating-cart__btn${isBouncing ? " floating-cart__btn--bounce" : ""}`}
          onClick={openSidebar}
          aria-label="Open shopping cart"
          type="button"
        >
          <i className="ph ph-bag" />
          {cartCount > 0 && (
            <span
              className={`floating-cart__badge${countChanged ? " floating-cart__badge--pop" : ""}`}
              key={cartCount}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Flying thumbnail clones */}
      {typeof document !== "undefined" &&
        flyingItems.map((item) =>
          createPortal(
            <div
              key={item.id}
              className="fly-to-cart-item"
              style={{
                "--start-x": `${item.startX}px`,
                "--start-y": `${item.startY}px`,
                "--end-x": `${item.endX}px`,
                "--end-y": `${item.endY}px`,
              }}
            >
              <img
                src={item.imageUrl}
                alt=""
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/assets/images/thumbs/product-two-img1.png";
                }}
              />
            </div>,
            document.body
          )
        )}
    </>
  );
};

export default FloatingCart;
