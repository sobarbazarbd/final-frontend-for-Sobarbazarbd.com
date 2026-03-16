"use client";
import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "i18next";
import "@/context/i18nConfig";

export default function I18nProvider({ children }) {
  useEffect(() => {
    // Restore saved language on client mount
    try {
      const savedLang = localStorage.getItem("sobarbazar_language");
      if (savedLang && savedLang !== i18n.language) {
        i18n.changeLanguage(savedLang);
      }
    } catch (_) {}
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
