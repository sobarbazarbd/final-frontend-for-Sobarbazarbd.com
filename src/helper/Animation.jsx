"use client";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Animation = () => {
  useEffect(() => {
    Aos.init({
      offset: 80,
      easing: "ease-out",
      once: true,
      duration: 700,
      delay: 0,
    });

    // Refresh AOS after images/content load
    const handleLoad = () => Aos.refresh();
    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return null;
};

export default Animation;