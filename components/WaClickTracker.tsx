"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";
import { SITE } from "@/lib/site";
import { whatsappText } from "@/components/WhatsAppButton";

/**
 * Counts every click on a WhatsApp link (any wa.me URL) on every page.
 * Each click is sent to /api/wa-click.php (stored on the server, works without
 * GA4) and also sent to GA4 as "whatsapp_click" when GA4 is loaded.
 */
export default function WaClickTracker() {
  useEffect(() => {
    // Visitors whose device is set to India time get the India number on every button.
    let india = false;
    try {
      india = /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
    } catch {
      /* keep the US number */
    }
    const us = SITE.phone.replace("+", "");
    const inNum = SITE.phoneIndia.replace("+", "");
    const swap = () => {
      document.querySelectorAll<HTMLAnchorElement>(`a[href*="wa.me/${us}"], a[href^="tel:${SITE.phone}"]`).forEach((a) => {
        if (a.closest("[data-keep-number]")) return;
        a.href = a.href.replace(`wa.me/${us}`, `wa.me/${inNum}`).replace(`tel:${SITE.phone}`, `tel:${SITE.phoneIndia}`);
        const l = a.getAttribute("aria-label");
        if (l) {
          a.setAttribute("aria-label", l.replace(SITE.phoneDisplay, SITE.phoneIndiaDisplay));
          a.title = a.getAttribute("aria-label") || a.title;
        }
      });
    };
    let mo: MutationObserver | null = null;
    if (india) {
      swap();
      mo = new MutationObserver(swap);
      mo.observe(document.body, { childList: true, subtree: true });
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const a = t?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null;
      if (!a) return;
      // Floating button and any bare wa.me link: greet with the page the visitor is on.
      try {
        const u = new URL(a.href);
        if (a.getAttribute("data-wa") === "floating" || !u.searchParams.get("text")) {
          const name = (document.title.split("|")[0] || "").trim();
          const ctx = window.location.pathname === "/" || !name ? undefined : name;
          a.href = `${u.origin}${u.pathname}?text=${encodeURIComponent(whatsappText(ctx))}`;
        }
      } catch {
        /* keep the link as it is */
      }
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
      mo?.disconnect();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);
  return null;
}
