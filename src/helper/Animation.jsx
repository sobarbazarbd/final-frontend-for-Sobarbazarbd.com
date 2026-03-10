"use client";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect, useRef } from "react";

const Animation = () => {
  const initializedRef = useRef(false);

  useEffect(() => {
    // In dev, AOS can mutate className before all nodes hydrate, causing mismatch warnings.
    // Keep it enabled only in production.
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    let timeoutId = null;
    let idleId = null;

    const initAos = () => {
      if (initializedRef.current) {
        return;
      }
      initializedRef.current = true;

      Aos.init({
        offset: 80,
        easing: "ease-out",
        once: true,
        duration: 700,
        delay: 0,
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          Aos.refreshHard();
        });
      });
    };

    const scheduleInit = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(initAos, { timeout: 1500 });
      } else {
        timeoutId = window.setTimeout(initAos, 450);
      }
    };

    if (document.readyState === "complete") {
      scheduleInit();
    } else {
      window.addEventListener("load", scheduleInit, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleInit);
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
    };
  }, []);

  return null;
};

export default Animation;