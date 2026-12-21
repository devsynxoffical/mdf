"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * Counts every click on a WhatsApp link (any wa.me URL) on every page.
 * Each click is sent to /api/wa-click.php (stored on the server, works without
 * GA4) and also sent to GA4 as "whatsapp_click" when GA4 is loaded.
 */
export default function WaClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const a = t?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null;
      if (!a) return;
      const placement = a.getAttribute("data-wa") || a.getAttribute("data-contact") || "link";
      const page = window.location.pathname;
      const body = JSON.stringify({ page, placement, ref: document.referrer || "" });
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon("/api/wa-click.php", new Blob([body], { type: "text/plain" }));
        } else {
          fetch("/api/wa-click.php", { method: "POST", body, keepalive: true }).catch(() => {});
        }
      } catch {
        /* counting must never block the chat */
      }
      track("whatsapp_click", { placement, page_path: page });
    };
    document.addEventListener("click", onClick, true);
    // Middle-click / "open in new tab" with the mouse wheel
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);
  return null;
}
