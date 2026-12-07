"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Magnetic from "@/components/uf/Magnetic";
import { NAV_CASES, NAV_GUIDES, NAV_INDUSTRIES, NAV_PROOF, NAV_SERVICES } from "@/lib/nav";

type MenuId = "cases" | "services" | "industries" | "guides";

const TOP: ({ id: MenuId; label: string; href: string } | { id?: undefined; label: string; href: string })[] = [
  { id: "cases", label: "Case Studies", href: "/cases" },
  { id: "services", label: "Services", href: "/services" },
  { id: "industries", label: "Industries", href: "/lead-generation" },
  { label: "Funnels", href: "/funnels" },
  { id: "guides", label: "Guides", href: "/blog" },
  { label: "Work Proof", href: "/work-proof" },
  { label: "FAQ", href: "/faq" },
];

const linkBase = "whitespace-nowrap font-sans text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-2.5 w-2.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path d="M2.5 4.5L6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Panel content shared by the desktop mega menu and the mobile accordion. */
function PanelContent({ id, compact = false }: { id: MenuId; compact?: boolean }) {
  if (id === "cases")
    return (
      <div className={compact ? "grid gap-3" : "grid gap-5 lg:grid-cols-[1fr_1fr_0.9fr]"}>
        {NAV_CASES.map((c) => (
          <a
            key={c.href}
            href={c.href}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5 transition-all hover:border-[#1254EC]/40 hover:bg-white hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
          >
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1254EC]">Case study</span>
            <span className="mt-3 flex items-baseline gap-2">
              <span className="font-sans text-[30px] font-extrabold leading-none tracking-tight text-[#070B1E]">{c.figure}</span>
              <span className="font-sans text-[12.5px] text-slate-500">{c.figureLabel}</span>
            </span>
            <span className="mt-3 block font-sans text-[15px] font-bold text-[#070B1E]">{c.label}</span>
            <span className="mt-1 block font-sans text-[13px] leading-snug text-slate-500">{c.desc}</span>
            <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold text-[#1254EC] group-hover:text-[#0B3BB3]">
              Read the case study <Arrow />
            </span>
          </a>
        ))}
        <ul className="flex flex-col gap-1">
          {NAV_PROOF.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F4F7FC]">
                <span className="block font-sans text-[14px] font-semibold text-[#070B1E]">{l.label}</span>
                <span className="block font-sans text-[12.5px] text-slate-500">{l.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  if (id === "services")
    return (
      <div className={compact ? "grid gap-4" : "grid gap-6 lg:grid-cols-[1.5fr_1fr]"}>
        {NAV_SERVICES.map((g) => (
          <div key={g.title}>
            <p className="px-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1254EC]">{g.title}</p>
            <ul className={`mt-2 grid gap-0.5 ${!compact && g.links.length > 6 ? "sm:grid-cols-2" : ""}`}>
              {g.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="block rounded-xl px-3 py-2 transition-colors hover:bg-[#F4F7FC]">
                    <span className="block font-sans text-[14px] font-semibold text-[#070B1E]">{l.label}</span>
                    {!compact && <span className="block font-sans text-[12px] text-slate-500">{l.desc}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  if (id === "industries")
    return (
      <div className={compact ? "grid gap-3" : "grid gap-6 lg:grid-cols-[1fr_0.42fr]"}>
        <ul className={`grid gap-0.5 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"}`}>
          {NAV_INDUSTRIES.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block rounded-xl px-3 py-2 font-sans text-[14px] font-semibold text-[#070B1E] transition-colors hover:bg-[#F4F7FC]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/lead-generation"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5 transition-all hover:border-[#1254EC]/40 hover:bg-white hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
        >
          <span>
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1254EC]">Lead generation funnels</span>
            <span className="mt-3 flex items-baseline gap-2">
              <span className="font-sans text-[30px] font-extrabold leading-none tracking-tight text-[#070B1E]">10,172</span>
              <span className="font-sans text-[12.5px] text-slate-500">leads in a month</span>
            </span>
            <span className="mt-2 block font-sans text-[13px] leading-snug text-slate-500">One mortgage funnel at $8.06 per lead. Exclusive leads, in your own accounts.</span>
          </span>
          <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold text-[#1254EC] group-hover:text-[#0B3BB3]">
            All industries <Arrow />
          </span>
        </a>
      </div>
    );
  return (
    <div className={compact ? "grid gap-1" : "grid gap-6 lg:grid-cols-[1fr_0.42fr]"}>
      <ul className={`grid gap-0.5 ${compact ? "" : "sm:grid-cols-2"}`}>
        {NAV_GUIDES.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="block rounded-xl px-3 py-2 transition-colors hover:bg-[#F4F7FC]">
              <span className="block font-sans text-[14px] font-semibold text-[#070B1E]">{l.label}</span>
              {!compact && <span className="block font-sans text-[12px] text-slate-500">{l.desc}</span>}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="/blog"
        className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5 transition-all hover:border-[#1254EC]/40 hover:bg-white hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
      >
        <span>
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1254EC]">Guides</span>
          <span className="mt-3 block font-sans text-[15px] font-bold text-[#070B1E]">Funnels, lead generation and follow-up</span>
          <span className="mt-1 block font-sans text-[13px] leading-snug text-slate-500">Straight answers backed by real client results.</span>
        </span>
        <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold text-[#1254EC] group-hover:text-[#0B3BB3]">
          All guides <Arrow />
        </span>
      </a>
    </div>
  );
}

export default function MinimalNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState<MenuId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const openMenu = useCallback((id: MenuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(id);
  }, []);
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  }, []);

  const pathname = usePathname();

  // The header takes the theme of whatever section sits behind it.
  useEffect(() => {
    const colourOf = (el: Element): [number, number, number] | null => {
      const cs = getComputedStyle(el);
      const pick = (str: string) => {
        const m = str.match(/rgba?\(([^)]+)\)/g);
        if (!m) return null;
        for (const c of m) {
          const v = c.replace(/rgba?\(|\)/g, "").split(/[,\s/]+/).filter(Boolean).map(Number);
          if ((v[3] ?? 1) >= 0.6) return [v[0], v[1], v[2]] as [number, number, number];
        }
        return null;
      };
      return pick(cs.backgroundColor) ?? (cs.backgroundImage !== "none" ? pick(cs.backgroundImage) : null);
    };
    let raf = 0;
    const measure = () => {
      raf = 0;
      setScrolled(window.scrollY > 12);
      const h = headerRef.current;
      if (!h) return;
      const y = Math.min(window.innerHeight - 1, h.querySelector("div")!.getBoundingClientRect().bottom + 6);
      let isDark = false;
      for (const el of document.elementsFromPoint(window.innerWidth / 2, y)) {
        if (h.contains(el)) continue;
        const c = colourOf(el);
        if (c) {
          isDark = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255 < 0.4;
          break;
        }
      }
      setDark(isDark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    const t = setTimeout(measure, 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Escape and outside clicks close the desktop menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  /** Dark header over dark sections, white over light ones. The homepage starts on its dark 3D hero. */
  const light = !(dark || (pathname === "/" && !scrolled));
  const linkCls = `${linkBase} ${light ? "text-slate-700 hover:text-[#1254EC]" : "text-slate-200 hover:text-white"}`;

  return (
    <header
      ref={headerRef}
      data-theme={light ? "light" : "dark"}
      className={`mnav fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        light
          ? "border-slate-200 bg-white/95 shadow-[0_1px_12px_rgba(15,23,42,0.06)] backdrop-blur-xl"
          : "border-white/[0.08] bg-[#050816]/80 shadow-[0_1px_20px_rgba(0,0,0,0.35)] backdrop-blur-xl"
      }`}
      onMouseLeave={scheduleClose}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6 md:px-10 md:py-3.5">
        <a
          href="/"
          className="flex items-center gap-2 transition-transform duration-200 hover:scale-105"
          onClick={() => setMenuOpen(false)}
          aria-label="Million Dollar Funnel™ Home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={light ? "/images/mdf-logo-ink-168.webp" : "/images/mdf-logo-white-168.webp"}
            width={39}
            height={56}
            alt="Million Dollar Funnel™"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul
            className={`flex items-center gap-1 rounded-full border px-2 py-1 ${
              light ? "border-slate-200 bg-[#F4F7FC]" : "border-white/[0.08] bg-white/[0.03]"
            }`}
          >
            {TOP.map((t) =>
              t.id ? (
                <li key={t.label} onMouseEnter={() => openMenu(t.id!)}>
                  <button
                    type="button"
                    className={`${linkCls} inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 xl:px-4 ${
                      open === t.id ? (light ? "bg-white text-[#1254EC] shadow-sm" : "bg-white/[0.08] text-white") : ""
                    }`}
                    aria-expanded={open === t.id}
                    aria-controls={`menu-${t.id}`}
                    onClick={() => setOpen((o) => (o === t.id ? null : t.id!))}
                    onFocus={() => openMenu(t.id!)}
                  >
                    {t.label}
                    <Chevron open={open === t.id} />
                  </button>
                </li>
              ) : (
                <li key={t.label} onMouseEnter={scheduleClose}>
                  <a href={t.href} className={`${linkCls} block rounded-full px-3.5 py-2 xl:px-4`}>
                    {t.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Magnetic strength={0.2}>
            <a
              href="/book"
              className={`group inline-flex items-center gap-2 rounded-full border py-1.5 pl-3 pr-1.5 transition-all duration-300 sm:gap-2.5 sm:pl-4 ${
                light
                  ? "border-[#1254EC] bg-[#1254EC] text-white hover:border-[#0B3BB3] hover:bg-[#0B3BB3]"
                  : "border-white/20 bg-white/[0.06] text-white backdrop-blur-md hover:border-white/50 hover:bg-white hover:text-[#070B1E]"
              }`}
            >
              <span className="hidden font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] sm:inline">Book a Call</span>
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] sm:hidden">Book</span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-200 group-hover:scale-95 ${
                  light ? "text-[#1254EC]" : "text-[#070B1E] group-hover:bg-[#070B1E] group-hover:text-white"
                }`}
              >
                <Arrow />
              </span>
            </a>
          </Magnetic>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              light ? "border-slate-200 bg-white text-[#070B1E]" : "border-white/15 bg-white/[0.06] text-white"
            }`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-4">
              <span className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-200 ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-full bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-200 ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Desktop mega menu panels: always in the HTML (crawlable links), shown on hover, focus or click */}
      {(["cases", "services", "industries", "guides"] as MenuId[]).map((id) => (
        <div
          key={id}
          id={`menu-${id}`}
          onMouseEnter={() => openMenu(id)}
          className={`mnav-panel absolute inset-x-0 top-full hidden border-b border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] transition-[opacity,transform,visibility] duration-200 lg:block ${
            open === id ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-[1200px] px-10 py-7">
            <PanelContent id={id} />
          </div>
        </div>
      ))}

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`mnav-panel overflow-y-auto border-t border-slate-200 bg-white transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          menuOpen ? "max-h-[calc(100vh-72px)] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
          {TOP.map((t) =>
            t.id ? (
              <div key={t.label} className="rounded-2xl">
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 font-sans text-[14px] font-semibold uppercase tracking-[0.12em] text-[#070B1E] transition-colors hover:bg-[#F4F7FC]"
                  aria-expanded={mobileOpen === t.id}
                  onClick={() => setMobileOpen((o) => (o === t.id ? null : t.id!))}
                >
                  {t.label}
                  <Chevron open={mobileOpen === t.id} />
                </button>
                <div className={`overflow-hidden px-1 transition-all duration-300 ${mobileOpen === t.id ? "max-h-[1400px] pb-3 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div onClick={() => setMenuOpen(false)}>
                    <PanelContent id={t.id} compact />
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={t.label}
                href={t.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3.5 font-sans text-[14px] font-semibold uppercase tracking-[0.12em] text-[#070B1E] transition-colors hover:bg-[#F4F7FC]"
              >
                {t.label}
              </a>
            )
          )}
          <a
            href="/book"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#1254EC] px-5 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-white"
          >
            Book a Call
          </a>
        </nav>
      </div>
    </header>
  );
}
