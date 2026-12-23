"use client";

import { useCallback, useState, type ReactNode } from "react";
import Reveal from "@/components/uf/Reveal";
import Magnetic from "@/components/uf/Magnetic";
import VslPlayer from "@/components/cases/VslPlayer";
import UFOpinions from "@/components/uf/UFOpinions";
import UFProof from "@/components/uf/UFProof";
import { playTick } from "@/components/audio/SoundToggle";
import type { CaseStudy } from "@/lib/cases";
import { CASE_STUDIES } from "@/lib/cases";

export default function CaseStudyView({ study, intro }: { study: CaseStudy; intro?: ReactNode }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [watched, setWatched] = useState(0);
  const showSticky = watched >= 12;

  const onProgress = useCallback((pct: number) => {
    setWatched((prev) => Math.max(prev, pct));
  }, []);

  const toggleFaq = (i: number) => {
    playTick();
    setOpenFaq((prev) => (prev === i ? null : i));
  };

  return (
    <div className={`bg-white text-[#070B1E] selection:bg-[#1254EC] selection:text-white ${showSticky ? "pb-20" : ""}`}>
      {/* ─── 1. HERO VSL ─── */}
      <section className="inv inv-hero relative overflow-hidden bg-white pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24">
        {/* Subtle blue tint */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(18,84,236,0.07),transparent_60%)]" />

        <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6 md:px-12">
          {/* Back Navigation Breadcrumb */}
          <div className="flex items-center justify-between gap-4">
            <a
              href={CASE_STUDIES.length > 1 ? "/cases" : "/"}
              onClick={() => playTick()}
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-sans text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-700 transition-all duration-300 hover:border-[#1254EC40] hover:text-[#1254EC]"
            >
              <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">←</span>{" "}
              {CASE_STUDIES.length > 1 ? "All Case Studies" : "Home"}
            </a>

            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-3.5 py-1 font-mono text-[11px] font-bold text-[#1254EC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1254EC] animate-ping" />
              Verified Case Breakdown
            </span>
          </div>

          {/* Headline & Subtitle */}
          <div className="mt-10 text-center">
            <p className="uf-eyebrow justify-center text-[#1254EC] font-mono tracking-[0.2em] text-[12px] uppercase font-semibold">
              {study.niche}
            </p>
            <h1 className="mx-auto mt-4 max-w-[20ch] font-sans text-[clamp(32px,5.2vw,64px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#070B1E]">
              <Reveal as="span">
                <span className="block">
                  {study.title}
                </span>
              </Reveal>
            </h1>
            <p className="mx-auto mt-4 max-w-[34ch] font-serif font-extrabold text-[clamp(18px,2.4vw,28px)] text-[#1254EC]">
              {study.subtitle}
            </p>
          </div>

          {/* VSL Video Player Device Container */}
          <div className="relative mt-12 -mx-4 sm:mx-0">
                        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-1.5 sm:p-2.5 shadow-[0_2px_6px_rgba(15,23,42,.06),0_24px_60px_rgba(15,23,42,.14)]">
              <VslPlayer src={study.videoUrl} onProgress={onProgress} autoPlay />
            </div>
          </div>

          {/* Key Metrics Bento Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {study.metrics.map((m, idx) => (
              <div
                key={m.label}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 text-center shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#1254EC40] hover:shadow-[0_2px_4px_rgba(15,23,42,.05),0_16px_36px_rgba(15,23,42,.1)]"
              >
                                <p className="font-serif font-extrabold text-[clamp(36px,4.5vw,52px)] leading-none tracking-tight text-[#070B1E] group-hover:text-[#1254EC] transition-colors">
                  {m.value}
                </p>
                <p className="mt-3 font-mono text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#1254EC]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* ROI Metric Badge Pill */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-2xl sm:rounded-full border border-slate-200 bg-white px-5 py-2.5 text-center font-sans text-[13.5px] sm:text-[14.5px] text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)]">
              <span>
                <strong className="text-[#070B1E] font-semibold">
                  {study.roiBadge?.spendValue || "$255,130"}
                </strong>{" "}
                {study.roiBadge?.spendLabel || "ad spend"}
              </span>
              <span className="text-[#1254EC]">→</span>
              <span>
                <strong className="text-[#1254EC] font-bold">
                  {study.roiBadge?.collectedValue || "$847,307"}
                </strong>{" "}
                {study.roiBadge?.collectedLabel || "collected"}
              </span>
              <span className="text-slate-300">|</span>
              <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                {study.roiBadge?.roasBadge || "3.32x ROAS"}
              </span>
            </div>
          </div>

          {/* Hero CTA */}
          <div className="mt-8 flex justify-center">
            <Magnetic strength={0.2}>
              <a href="/book" onClick={() => playTick()} className="btn-gold shadow-[0_10px_28px_rgba(18,84,236,0.28)]">
                Get My Million-Dollar Funnel →
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      {intro}

      {/* ─── 2. THE SITUATION (Dark Atmospheric Diagnostic Bento) ─── */}
      <section className="relative overflow-hidden border-t border-slate-200 bg-[#F4F7FC] py-20 md:py-28 text-[#070B1E]">

        <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6 md:px-12">
          <div className="max-w-[840px]">
            <p className="uf-eyebrow tracking-[0.18em] text-[#1254EC] font-mono text-[12px] uppercase font-semibold">
              The Diagnostic Breakdown
            </p>
            <h2 className="mt-4 font-sans text-[clamp(28px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#070B1E]">
              {study.problemLead}
            </h2>
          </div>

          {/* 3-Column Diagnostic Bento Grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {study.diagnostics && study.diagnostics.length > 0 ? (
              study.diagnostics.map((diag, idx) => (
                <div
                  key={diag.tag}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1254EC40] hover:shadow-[0_2px_4px_rgba(15,23,42,.05),0_16px_36px_rgba(15,23,42,.1)]"
                >
                                    <div>
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-red-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
                        {diag.tag}
                      </span>
                      <span className="font-mono text-[11.5px] font-semibold text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-sans text-[19px] sm:text-[21px] font-extrabold leading-snug text-[#070B1E] transition-colors group-hover:text-[#1254EC]">
                      {diag.title}
                    </h3>
                    <p className="mt-3.5 font-sans text-[15px] sm:text-[15.5px] leading-[1.7] text-slate-600">
                      {diag.desc}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-2 border-t border-slate-100 pt-4 font-mono text-[11px] font-medium text-[#1254EC]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1254EC]" />
                    <span>Conversion Bottleneck Identified</span>
                  </div>
                </div>
              ))
            ) : (
              study.problemBody.map((p, idx) => (
                <div
                  key={idx}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1254EC40] hover:shadow-[0_2px_4px_rgba(15,23,42,.05),0_16px_36px_rgba(15,23,42,.1)]"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-red-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
                      0{idx + 1} / BOTTLENECK
                    </span>
                  </div>
                  <p className="mt-5 font-sans text-[15.5px] leading-[1.7] text-slate-600">{p}</p>
                </div>
              ))
            )}
          </div>

          {/* The Turning Point, Luxury Hero Card */}
          <div className="relative mt-10 overflow-hidden rounded-3xl border border-[#1254EC59] bg-gradient-to-r from-[#EEF4FF] to-white p-7 sm:p-10 shadow-[0_1px_2px_rgba(15,23,42,.04),0_12px_32px_rgba(18,84,236,.1)]">

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-[760px]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#1254EC33] bg-white px-3.5 py-1.5 font-mono text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#1254EC]">
                  <span className="h-2 w-2 rounded-full bg-[#1254EC] animate-pulse" />
                  <span>The Turning Point · MDF™ Intervention</span>
                </div>
                <h3 className="mt-4 font-sans text-[clamp(21px,2.7vw,34px)] font-extrabold leading-[1.3] text-[#070B1E]">
                  {study.jumpIn}
                </h3>
              </div>
              <div className="shrink-0">
                <Magnetic strength={0.15}>
                  <a
                    href="/book"
                    onClick={() => playTick()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1254EC] px-7 py-4 font-sans text-[14px] font-bold text-white shadow-[0_10px_28px_rgba(18,84,236,0.28)] transition duration-200 hover:bg-[#0B3BB3] hover:scale-105"
                  >
                    <span>Scale Your Funnel</span>
                    <span aria-hidden>→</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </section>

      <UFProof />

      {/* ─── 3. BEFORE / AFTER (Dark Bento Comparison) ─── */}
      <section className="relative overflow-hidden border-t border-slate-200 bg-white py-20 md:py-28 text-[#070B1E]">

        <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6 md:px-12">
          {/* Section Heading */}
          <div className="text-center max-w-[680px] mx-auto mb-14">
            <p className="uf-eyebrow justify-center tracking-[0.18em] text-[#1254EC] font-mono text-[12px] uppercase font-semibold">
              Direct Transformation
            </p>
            <h2 className="mt-3 font-sans text-[clamp(30px,4vw,48px)] font-extrabold tracking-[-0.03em] text-[#070B1E]">
              Before &amp; After MDF Deployment
            </h2>
            <p className="mt-3 font-sans text-[15px] sm:text-[16px] text-slate-600 leading-relaxed">
              {study.transformationSubtitle || "How eliminating tracking friction and building a hardened backend unlocked scale."}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            {/* 🔴 BEFORE CARD */}
            <div className="relative flex flex-col justify-between rounded-3xl border border-red-200 bg-gradient-to-b from-[#FFF5F5] to-white p-7 sm:p-9 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)]">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-red-100 pb-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 font-mono text-[11px] font-bold text-red-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
                    {study.beforeCard?.tag || "Pre-MDF"}
                  </span>
                  <span className="font-mono text-xs font-semibold text-red-600 uppercase">
                    {study.beforeCard?.subtitle || "Leaking Funnel"}
                  </span>
                </div>

                <h3 className="mt-6 font-sans text-[22px] sm:text-[26px] font-extrabold text-[#070B1E]">
                  {study.beforeCard?.title || "This Is How He Came To Us"}
                </h3>

                <ul className="mt-8 space-y-4">
                  {study.cameWith.map((item, i) => (
                    <li
                      key={item}
                      className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 font-sans text-[15px] sm:text-[15.5px] leading-relaxed text-slate-600 transition-all duration-200 hover:border-red-200"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold text-xs">
                        ✕
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-red-100">
                <p className="font-mono text-[11.5px] text-red-700 font-medium">
                  {study.beforeCard?.footer || "Result: Inconsistent ad spend & lost conversions."}
                </p>
              </div>
            </div>

            {/* 🟢 AFTER CARD */}
            <div className="relative flex flex-col justify-between rounded-3xl border border-[#1254EC59] bg-gradient-to-b from-[#EEF4FF] to-white p-7 sm:p-9 shadow-[0_1px_2px_rgba(15,23,42,.04),0_12px_32px_rgba(18,84,236,.1)]">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#1254EC26] pb-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {study.afterCard?.tag || "Post-MDF"}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1254EC] uppercase">
                    {study.afterCard?.subtitle || "Verified Scale"}
                  </span>
                </div>

                <h3 className="mt-6 font-sans text-[22px] sm:text-[26px] font-extrabold text-[#070B1E]">
                  {study.afterCard?.title || "The Million Dollar Funnel™ System Did"}
                </h3>

                <ul className="mt-8 space-y-4">
                  {study.weDid.map((item, i) => (
                    <li
                      key={item}
                      className="group flex items-start gap-3.5 rounded-2xl border border-[#1254EC26] bg-white p-4 font-sans text-[15px] sm:text-[15.5px] leading-relaxed text-slate-700 transition-all duration-200 hover:border-[#1254EC59]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs">
                        ✓
                      </span>
                      <span className="font-medium text-[#070B1E]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#1254EC26]">
                <p className="font-mono text-[11.5px] text-emerald-700 font-medium">
                  {study.afterCard?.footer || "✓ Revenue Collected at Scale"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. SHARED SYSTEM ARCHITECTURE & PROOF ─── */}
      <UFOpinions />

      {/* ─── 5. FAQ (Dark Luxury Glassmorphic Accordion) ─── */}
      <section className="relative overflow-hidden border-t border-slate-200 bg-[#F4F7FC] py-20 md:py-28 text-[#070B1E]">

        <div className="relative mx-auto max-w-[1140px] px-4 sm:px-6 md:px-12">
          <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            {/* Sticky FAQ Intro */}
            <div className="md:sticky md:top-28 md:self-start">
              <p className="uf-eyebrow font-mono text-[12px] font-bold tracking-[0.18em] text-[#1254EC] uppercase">
                The Questions
              </p>
              <h2 className="mt-4 leading-tight">
                <Reveal as="span">
                  <span className="block font-sans text-[clamp(34px,4.5vw,56px)] font-extrabold tracking-[-0.035em] text-[#070B1E]">
                    Before You
                  </span>
                </Reveal>
                <Reveal as="span" delay={100}>
                  <span className="block font-sans text-[clamp(30px,3.8vw,50px)] font-bold tracking-[-0.035em] bg-gradient-to-r from-[#1254EC] to-[#0EA5E9] bg-clip-text text-transparent">
                    Book a Call.
                  </span>
                </Reveal>
              </h2>
              <p className="mt-4 font-sans text-[15px] sm:text-[16px] leading-[1.65] text-slate-600 max-w-[34ch]">
                Everything you need to know about how the Million Dollar Funnel™ operates, integrates, and scales.
              </p>

              <div className="mt-8 hidden sm:block">
                <Magnetic strength={0.15}>
                  <a
                    href="/book"
                    onClick={() => playTick()}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-sans text-[13px] font-bold text-[#070B1E] shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)] transition hover:border-[#1254EC40] hover:text-[#1254EC] hover:scale-105"
                  >
                    <span>Have other questions? Book a call</span>
                    <span aria-hidden>→</span>
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Accordion Questions List */}
            <div className="space-y-3">
              {study.faq.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "border-[#1254EC59] bg-white shadow-[0_1px_2px_rgba(15,23,42,.04),0_12px_32px_rgba(18,84,236,.1)]"
                        : "border-slate-200 bg-white hover:border-[#1254EC40]"
                    }`}
                  >
                    <button
                      type="button"
                      className="group flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(i)}
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <span className="font-mono text-[12px] font-bold text-[#1254EC] shrink-0">
                          0{i + 1}
                        </span>
                        <span
                          className={`font-sans text-[16px] sm:text-[17.5px] font-semibold tracking-tight transition-colors ${
                            isOpen ? "text-[#1254EC]" : "text-[#070B1E] group-hover:text-[#1254EC]"
                          }`}
                        >
                          {item.q}
                        </span>
                      </div>

                      <span
                        aria-hidden
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-[#1254EC] bg-[#1254EC] text-white rotate-45"
                            : "border-slate-200 bg-white text-slate-500 group-hover:border-[#1254EC59] group-hover:text-[#1254EC]"
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <div
                      className="grid transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-6 pt-1 sm:px-6 sm:pb-7 font-sans text-[15px] sm:text-[15.5px] leading-[1.7] text-slate-600 border-t border-slate-100">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. FINAL BOOKING CALLOUT ─── */}
      <section className="inv relative overflow-hidden border-t border-slate-200 bg-white py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(18,84,236,0.07),transparent_60%)]" />
        <div className="relative mx-auto flex max-w-[1140px] flex-col items-center text-center px-4 sm:px-6 md:px-12">
          <span className="rounded-full bg-[#EEF4FF] px-4 py-1.5 font-mono text-[11.5px] font-bold text-[#1254EC] uppercase tracking-widest">
            Ready To Scale Your Offer?
          </span>
          <h2 className="mt-4 max-w-[20ch] font-sans text-[clamp(32px,4.5vw,56px)] font-extrabold tracking-[-0.035em] text-[#070B1E]">
            Get Your Million-Dollar Funnel™ Stack Installed
          </h2>
          <p className="mt-4 max-w-[46ch] font-sans text-[16px] sm:text-[17px] text-slate-600 leading-relaxed">
            100% managed execution. Strategy, pages, tracking, AI automations, and CRM built for your offer.
          </p>
          <div className="mt-8">
            <Magnetic strength={0.2}>
              <a href="/book" onClick={() => playTick()} className="btn-gold shadow-[0_10px_28px_rgba(18,84,236,0.28)]">
                Book a Strategy Call →
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ─── 7. FLOATING CONVERSION DOCK (Mobile & Desktop) ─── */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 shadow-[0_-8px_24px_rgba(15,23,42,.08)] backdrop-blur-xl transition-transform duration-500 ${
          showSticky ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-4 px-4 py-3 sm:px-6 md:px-12 pr-28 sm:pr-36">
          <div className="hidden sm:flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <p className="font-sans text-[14px] font-medium text-slate-700">
              {study.stickyBarText || "Ready to duplicate this infrastructure for your offer?"}
            </p>
          </div>
          <a
            href="/book"
            onClick={() => playTick()}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#1254EC] px-6 py-3 font-sans text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(18,84,236,0.28)] transition hover:bg-[#0B3BB3] hover:scale-105"
          >
            <span>Book a Strategy Call</span>
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

