"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import ContourBG from "@/components/uf/ContourBG";
import Reveal from "@/components/uf/Reveal";
import Magnetic from "@/components/uf/Magnetic";
import { playTick } from "@/components/audio/SoundToggle";
import FunnelDetailCard from "@/components/funnels/FunnelDetailCard";
import { FUNNEL_DESIGNS } from "@/lib/funnels";
import { ROUTES } from "@/lib/routes";

const CATEGORIES = [
  "All Builds",
  "Mortgage & Finance",
  "High-Ticket Security",
  "Coaching & Info",
  "Insurance CRM",
  "B2B & Agencies",
] as const;

export default function FunnelsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Builds");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFunnels = useMemo(() => {
    return FUNNEL_DESIGNS.filter((funnel) => {
      const matchesSearch =
        searchQuery === "" ||
        funnel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        funnel.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        funnel.body.toLowerCase().includes(searchQuery.toLowerCase()) ||
        funnel.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        funnel.stack.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      if (selectedCategory === "All Builds") return true;
      if (selectedCategory === "Mortgage & Finance") {
        return funnel.category.toLowerCase().includes("mortgage") || funnel.id.includes("mortgage");
      }
      if (selectedCategory === "High-Ticket Security") {
        return funnel.category.toLowerCase().includes("security") || funnel.id.includes("rowan");
      }
      if (selectedCategory === "Coaching & Info") {
        return (
          funnel.category.toLowerCase().includes("summit") ||
          funnel.category.toLowerCase().includes("invention") ||
          funnel.id.includes("summit") ||
          funnel.id.includes("invention")
        );
      }
      if (selectedCategory === "Insurance CRM") {
        return funnel.category.toLowerCase().includes("insurance") || funnel.category.toLowerCase().includes("policy");
      }
      if (selectedCategory === "B2B & Agencies") {
        return (
          funnel.category.toLowerCase().includes("b2b") ||
          funnel.category.toLowerCase().includes("lead gen") ||
          funnel.category.toLowerCase().includes("standard") ||
          funnel.id.includes("scale") ||
          funnel.id.includes("mdf")
        );
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-white text-[#070B1E]">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white pt-24 pb-20 md:pt-28 md:pb-28">
        <ContourBG tone="light" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(18,84,236,0.07),transparent_65%)]" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 md:px-10 lg:px-14">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1254EC]/15 bg-[#EEF4FF] px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1254EC] opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1254EC]" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#1254EC]">
              Architecture Directory · Bespoke Funnel Installs
            </span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <h1 className="font-sans text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#070B1E]">
                <Reveal as="span">
                  <span className="block">Custom Funnel Systems.</span>
                </Reveal>
                <Reveal as="span" delay={90}>
                  <span className="block bg-gradient-to-r from-[#1254EC] to-[#0EA5E9] bg-clip-text pb-1 text-transparent">
                    Engineered to Convert.
                  </span>
                </Reveal>
              </h1>
              <p className="mt-6 max-w-[56ch] font-sans text-[16.5px] leading-[1.75] text-slate-600 sm:text-[18px]">
                Every funnel here is an end-to-end client acquisition machinery, from qualifying VSLs and high-intent landing architecture to automated CRM pipelines and booked calendar slots.
              </p>
              <p className="mt-4 max-w-[60ch] font-sans text-[15px] leading-[1.75] text-slate-500">
                These {FUNNEL_DESIGNS.length} sales funnel examples are live client builds across mortgage, insurance,
                security, invention, B2B and event offers. See how we build each type:{" "}
                <Link href="/services/vsl-funnels" className="font-semibold text-[#1254EC] underline decoration-[#1254EC]/35 underline-offset-2 hover:text-[#0B3BB3]">VSL funnels</Link>,{" "}
                <Link href="/services/webinar-funnels" className="font-semibold text-[#1254EC] underline decoration-[#1254EC]/35 underline-offset-2 hover:text-[#0B3BB3]">webinar funnels</Link>,{" "}
                <Link href="/services/low-ticket-funnels" className="font-semibold text-[#1254EC] underline decoration-[#1254EC]/35 underline-offset-2 hover:text-[#0B3BB3]">low-ticket funnels</Link>{" "}
                and <Link href="/services" className="font-semibold text-[#1254EC] underline decoration-[#1254EC]/35 underline-offset-2 hover:text-[#0B3BB3]">all services</Link>.
              </p>
            </div>

            {/* Quick Metrics Glass Pods */}
            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)]">
              <div className="text-center sm:text-left">
                <p className="font-sans text-[clamp(26px,2.7vw,40px)] font-black leading-none tracking-[-0.02em] text-[#070B1E]">
                  {FUNNEL_DESIGNS.length}
                </p>
                <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1254EC]">
                  Flagship Builds
                </p>
              </div>
              <div className="border-x border-slate-200 px-3 text-center sm:text-left">
                <p className="font-sans text-[clamp(26px,2.7vw,40px)] font-black leading-none tracking-[-0.02em] text-amber-600">
                  100%
                </p>
                <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-amber-700">
                  Custom Code
                </p>
              </div>
              <div className="text-center sm:text-left pl-1">
                <p className="font-sans text-[clamp(26px,2.7vw,40px)] font-black leading-none tracking-[-0.02em] text-emerald-600">
                  Zero
                </p>
                <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                  Templates
                </p>
              </div>
            </div>
          </div>

          {/* ─── Search & Category Filters Bar ─── */}
          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-t border-slate-200 pt-8">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playTick();
                      setSelectedCategory(cat);
                    }}
                    className={`rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? "border border-[#1254EC] bg-[#1254EC] text-white shadow-[0_6px_16px_rgba(18,84,236,0.25)]"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-[#1254EC]/40 hover:text-[#1254EC]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[240px] sm:w-[280px]">
              <input
                type="text"
                placeholder="Search niche or tech stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 pl-9 font-sans text-[13px] text-[#070B1E] placeholder-slate-400 outline-none transition focus:border-[#1254EC] focus:shadow-[0_0_0_3px_rgba(18,84,236,0.14)]"
              />
              <span className="absolute left-3 top-2.5 text-slate-400 text-xs">
                🔍
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-2 font-mono text-[11px] text-slate-500 hover:text-[#070B1E]"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. FUNNEL SHOWCASE GRID ─── */}
      <section className="relative bg-[#F4F7FC] py-16 sm:py-24">
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 md:px-10 lg:px-14">
          {filteredFunnels.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-sans text-[18px] text-slate-600">
                No funnels match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Builds");
                }}
                className="mt-4 text-[#1254EC] hover:underline font-mono text-xs uppercase font-bold"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 lg:gap-10 items-stretch">
              {filteredFunnels.map((funnel, i) => (
                <FunnelDetailCard key={funnel.id} funnel={funnel} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── 3. STRATEGY CALL CTA ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1254EC] to-[#0B3BB3] py-20 sm:py-28">
        <div className="relative mx-auto max-w-[720px] px-4 text-center sm:px-6">
          <p className="uf-eyebrow justify-center text-[#BFDBFE]">Next Step</p>
          <h2 className="mt-4 font-sans text-[clamp(30px,4.5vw,48px)] font-extrabold tracking-[-0.03em] text-white leading-tight">
            Want a Custom Funnel Built Like These for Your Business?
          </h2>
          <p className="mt-4 font-sans text-[16px] sm:text-[17.5px] leading-relaxed text-white/85">
            Book a 1-on-1 strategy call with our team. We’ll review your offer, map your conversion flow, and engineer your acquisition architecture.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.2}>
              <Link
                href={ROUTES.book}
                onClick={() => playTick()}
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-sans text-[14.5px] font-bold text-[#0B3BB3] shadow-[0_10px_24px_rgba(7,11,30,0.2)] transition hover:bg-[#EEF4FF]"
              >
                Book a Strategy Call →
              </Link>
            </Magnetic>
            <Link
              href={ROUTES.home}
              className="rounded-full border border-white/40 px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-white/10"
            >
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
