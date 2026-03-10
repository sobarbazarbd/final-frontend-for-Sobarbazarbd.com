'use client'
import { useEffect } from "react";

// Phosphor icon CSS weights to load
const WEIGHTS = ["regular", "bold", "fill"];

export default function PhosphorIconInit() {
  useEffect(() => {
    const head = document.head;
    if (!head) return;

    // Delay loading icon CSS until after main content is interactive
    const timer = setTimeout(() => {
      for (const weight of WEIGHTS) {
        const id = `phosphor-${weight}-css`;
        if (document.getElementById(id)) continue;

        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.type = "text/css";
        // Load from local node_modules via Next.js bundling instead of unpkg CDN
        link.href = `https://unpkg.com/@phosphor-icons/web@2.1.1/src/${weight}/style.css`;
        link.media = "print"; // Load non-blocking
        link.onload = function () { this.media = "all"; }; // Swap when ready
        head.appendChild(link);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
