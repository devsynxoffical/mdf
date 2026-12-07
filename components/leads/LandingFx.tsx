"use client";

import { useEffect } from "react";

/**
 * Progressive effects for landing pages: scroll reveal for [data-rv] blocks
 * and a cursor glow on dark bands. Content stays visible without JavaScript.
 */
export default function LandingFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".rl2");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-rv]"));
    let io: IntersectionObserver | null = null;
    if (!reduce && "IntersectionObserver" in window) {
      root.classList.add("rv-on");
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io?.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      els.forEach((el) => io?.observe(el));
    }
    const onMove = (ev: PointerEvent) => {
      const band = (ev.target as HTMLElement | null)?.closest<HTMLElement>(".ind-band-d, .lt-hero");
      if (!band) return;
      const r = band.getBoundingClientRect();
      band.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      band.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    if (!reduce) root.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io?.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.classList.remove("rv-on");
    };
  }, []);
  return null;
}
