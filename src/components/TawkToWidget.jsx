"use client";
import { useEffect } from 'react';

const TAWK_PROPERTY_ID = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
const TAWK_WIDGET_ID = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID;

const TawkToWidget = () => {
  useEffect(() => {
    const isConfigured =
      Boolean(TAWK_PROPERTY_ID) &&
      Boolean(TAWK_WIDGET_ID) &&
      !String(TAWK_PROPERTY_ID).includes('YOUR_') &&
      !String(TAWK_WIDGET_ID).includes('YOUR_');

    // Skip loading third-party widget when credentials are not configured.
    if (!isConfigured) return;

    const timer = window.setTimeout(() => {
      if (document.getElementById('tawk-script')) return;

      const script = document.createElement('script');
      script.id = 'tawk-script';
      script.async = true;
      script.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;
      script.charset = 'UTF-8';
      script.setAttribute('crossorigin', '*');

      const firstScript = document.getElementsByTagName('script')[0];
      if (firstScript && firstScript.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      }
    }, 4000);

    // Cleanup
    return () => {
      window.clearTimeout(timer);

      const tawkScript = document.getElementById('tawk-script');
      if (tawkScript) {
        tawkScript.remove();
      }

      const tawkWidget = document.getElementById('tawkId');
      if (tawkWidget) {
        tawkWidget.remove();
      }
    };
  }, []);

  return null;
};

export default TawkToWidget;
