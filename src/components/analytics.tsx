"use client";

import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export function AnalyticsProviders() {
  return (
    <>
      <Analytics />
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.tagged-events.js"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}

// Helper to track Plausible custom events
export function trackEvent(name: string, props?: Record<string, string>) {
  if (typeof window !== "undefined" && "plausible" in window) {
    const w = window as unknown as {
      plausible: (name: string, opts: { props?: Record<string, string> }) => void;
    };
    w.plausible(name, { props });
  }
}
