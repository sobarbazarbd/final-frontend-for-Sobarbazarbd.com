"use client";

import { useEffect } from "react";
import { pushPurchase } from "@/lib/dataLayer";

export default function GTMPurchaseTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = sessionStorage.getItem("dl_purchase");
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data?.transactionId && Array.isArray(data?.items) && data.items.length) {
        pushPurchase(data);
      }
    } catch {
      /* ignore */
    } finally {
      try {
        sessionStorage.removeItem("dl_purchase");
      } catch {}
    }
  }, []);

  return null;
}
