"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide progressive effects: scroll reveal and a cursor glow on dark
 * sections. Content stays fully visible without JavaScript.
 */
export default function LandingFx() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname === "/") return; // the homepage runs its own animations
    const root = document.body;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    const tagged: HTMLElement[] = [];
    if (!reduce && "IntersectionObserver" in window) {
      // Reveal the content wrapper of each section that has not been tagged by hand.
      document.querySelectorAll<HTMLElement>("section").forEach((sec) => {
        if (sec.closest(".uf-footer, footer, .marquee-row, [data-nofx]") || sec.querySelector("[data-rv]")) return;
        const first = sec.firstElementChild as HTMLElement | null;
        const target = sec.children.length === 1 && first ? first : null;
        if (target && !target.hasAttribute("data-rv")) {
          target.setAttribute("data-rv", "");
          tagged.push(target);
        }
      });
      const vh = window.innerHeight;
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io?.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0 },
      );
      document.querySelectorAll<HTMLElement>("[data-rv]").forEach((el) => {
        // Anything already on screen at load stays as it is, so there is no flash.
        if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add("in");
        else io?.observe(el);
      });
      root.classList.add("rv-on");
    }
    const onMove = (ev: PointerEvent) => {
      const band = (ev.target as HTMLElement | null)?.closest<HTMLElement>(".ind-band-d, .lt-hero, .inv");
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
      tagged.forEach((el) => {
        el.removeAttribute("data-rv");
        el.classList.remove("in");
      });
    };
  }, [pathname]);
  return null;
}
