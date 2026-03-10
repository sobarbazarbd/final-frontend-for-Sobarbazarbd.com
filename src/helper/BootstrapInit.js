"use client";
import { useEffect } from "react";
import dynamic from "next/dynamic";

// Lazy-load ScrollToTop — it's not critical for initial render
const ScrollToTop = dynamic(() => import("react-scroll-to-top"), { ssr: false });

export default function BootstrapInit() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Defer heavy JS loading until after initial paint
      const timer = setTimeout(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
        require("select2/dist/js/select2.min.js");
      }, 200);
      return () => clearTimeout(timer);
    }
  }, []);

  return <ScrollToTop smooth color="#B94BF0" />;
}
