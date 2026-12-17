import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Analytics() {
  const location = useLocation();
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  // Initialize privacy-safe aggregate telemetry once on load
  // DPDP Act 2023 Sec. 9(3): disable ad personalization, signals & minor behavioural retargeting
  useEffect(() => {
    let initialized = false;

    const initAnalytics = () => {
      if (initialized) return;
      initialized = true;

      // 1. Privacy-preserving Google Analytics Initialization (no ad signals or behavioral retargeting)
      if (gaId && !window.gtag) {
        const script = document.createElement('script');
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
        script.defer = true;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        function gtag() {
          window.dataLayer.push(arguments);
        }
        window.gtag = gtag;
        gtag('js', new Date());

        window.gtag('config', gaId, {
          page_path: window.location.pathname + window.location.search,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          restricted_data_processing: true
        });
      }
    };

    // Delay analytics to prioritize main thread for LCP/FCP
    const timer = setTimeout(initAnalytics, 3500);

    // Or load on interaction
    const events = ['scroll', 'mousemove', 'touchstart', 'click', 'keydown'];
    const handleInteraction = () => {
      initAnalytics();
      events.forEach(e => window.removeEventListener(e, handleInteraction));
    };

    events.forEach(e => window.addEventListener(e, handleInteraction, { once: true, passive: true }));

    return () => {
      clearTimeout(timer);
      events.forEach(e => window.removeEventListener(e, handleInteraction));
    };
  }, [gaId]);

  // Track page views on route change (only if initialized)
  useEffect(() => {
    if (gaId && window.gtag) {
      window.gtag('config', gaId, {
        page_path: location.pathname + location.search,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        restricted_data_processing: true
      });
    }
  }, [location, gaId]);

  return null;
}
