"use client";

import { COUNTRIES } from "@/lib/locations";
import Link from "next/link";
import { SITE, SOCIALS, PARENT } from "@/lib/site";
import SocialIcon from "@/components/SocialIcon";
import { ROUTES } from "@/lib/routes";
import { NAV_INDUSTRIES } from "@/lib/nav";
import PreferredSourceButton from "@/components/seo/PreferredSource";
import FooterNewsletter, { BackToTop } from "@/components/uf/FooterNewsletter";

/** Big rows in the main column. */
const mainLinks = (proofCount: number) => [
  { label: "Services", href: "/services" },
  { label: "Case studies", href: ROUTES.cases },
  { label: "Work proof", href: ROUTES.workProof, note: `${proofCount} receipts` },
  { label: "Funnels", href: ROUTES.funnels },
  { label: "Guides", href: "/blog" },
  { label: "Book a call", href: ROUTES.book },
];

/** Service pages, linked from every page so crawlers find them. */
const SERVICE_LINKS = [
  { label: "Sales Funnel Agency", href: "/sales-funnel-agency" },
  { label: "Done-For-You Sales Funnels", href: "/services/done-for-you-sales-funnels" },
  { label: "VSL Funnels", href: "/services/vsl-funnels" },
  { label: "Webinar Funnels", href: "/services/webinar-funnels" },
  { label: "Application Funnels", href: "/services/application-funnels" },
  { label: "Sales Funnels for Coaches", href: "/services/sales-funnels-for-coaches" },
  { label: "Landing Page Design", href: "/services/landing-page-design" },
  { label: "Marketing Automation", href: "/services/marketing-automation-agency" },
  { label: "GoHighLevel Setup", href: "/services/gohighlevel-agency" },
  { label: "Missed Call Text Back", href: "/services/missed-call-text-back" },
  { label: "SMS Marketing", href: "/sms-marketing" },
  { label: "Follow-Up Automation", href: "/follow-up-automation" },
  { label: "ClickFunnels Alternative", href: "/clickfunnels-alternative" },
  { label: "Lead Generation Funnels", href: "/lead-generation" },
];

const COMPANY_LINKS = [
  { label: "About us", href: ROUTES.about },
  { label: "Vaishali Kapoor", href: ROUTES.about },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: ROUTES.faq },
  { label: "Book a call", href: ROUTES.book },
];

const LEGAL_LINKS = [
  { label: "Terms", href: ROUTES.terms },
  { label: "Privacy", href: ROUTES.privacy },
  { label: "Income disclosure", href: "/income-disclosure" },
  { label: "DMCA", href: "/dmca" },
];

export type FooterGuide = { slug: string; title: string };

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className={className}>
      <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const colHead = "font-sans text-[20px] font-extrabold tracking-tight text-[#5B8CFF] lg:text-[22px]";

/** Footer markup. Rendered as a client component so its HTML is not repeated in the page payload. */
export default function UFFooterView({ guides, proofCount }: { guides: FooterGuide[]; proofCount: number }) {
  const MAIN_LINKS = mainLinks(proofCount);
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="relative z-20 isolate overflow-hidden bg-[#0A0D17] text-white">
      {/* 1. Call to action across the full width */}
      <Link
        href={ROUTES.book}
        className="group relative block overflow-hidden border-b border-white/10 px-5 pb-10 pt-16 sm:px-8 md:px-12 md:pb-14 md:pt-24"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1254EC]/25 blur-[120px] transition-opacity duration-500 group-hover:opacity-100 md:opacity-70"
        />
        <span className="relative mx-auto flex max-w-[1600px] items-end justify-between gap-6">
          <span className="block">
            <span className="block font-sans text-[13px] font-bold uppercase tracking-[0.12em] text-[#5B8CFF]">
              A 15 to 20 minute strategy call
            </span>
            <span className="mt-3 block font-sans text-[clamp(46px,10.4vw,176px)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-white transition-colors duration-300 group-hover:text-[#C9D8FF]">
              Book a call
            </span>
          </span>
          <Arrow className="mb-2 h-[clamp(44px,8vw,132px)] w-[clamp(44px,8vw,132px)] shrink-0 text-white transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:text-[#5B8CFF]" />
        </span>
        <span className="relative mx-auto mt-6 block max-w-[1600px]">
          <span className="block max-w-[62ch] font-sans text-[16px] leading-relaxed text-slate-400 md:text-[18px]">
            We review your offer, your funnel and your follow-up, and show you where the revenue is leaking.
          </span>
        </span>
      </Link>

      {/* 2. Main grid */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1.12fr_1fr_0.95fr_1.15fr]">
        {/* Brand block */}
        <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#1254EC] p-7 md:p-9 xl:min-h-[640px] xl:p-7 2xl:p-9">
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border-[40px] border-white/[0.07]"
          />
          <div>
            <div className="flex items-start gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/mdf-logo-white-168.webp" width={59} height={84} alt="" className="h-[64px] w-auto 2xl:h-[80px]" loading="lazy" />
              <span className="font-sans text-[clamp(52px,4.4vw,88px)] font-extrabold leading-[0.85] tracking-[-0.05em] text-white">
                MDF<sup className="ml-1 align-super text-[0.28em] font-bold tracking-normal">™</sup>
              </span>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Funnels", "Follow-up", "CRM", "Ads"].map((t) => (
                <li key={t} className="rounded-full border border-white/30 px-3 py-1 font-sans text-[12.5px] font-semibold text-white/90">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <p className="font-sans text-[clamp(24px,2.2vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              Sales funnels, follow-up and CRM, built to book high-ticket calls.
            </p>
            <p className="mt-6 font-sans text-[13px] text-white/75">
              © {year} {SITE.brand}. All rights reserved.
            </p>
            <p className="mt-2 font-sans text-[13px] text-white/75">
              A {PARENT.name} ({PARENT.shortName}) company, {PARENT.locality}, {PARENT.city}.{" "}
              <a href={PARENT.googleProfile} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-white">
                View on Google
              </a>
            </p>
          </div>
        </div>

        {/* Big navigation rows */}
        <nav aria-label="Footer" className="border-white/10 md:border-l xl:border-l-0">
          <ul>
            {MAIN_LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between gap-4 border-b border-white/10 px-7 py-6 transition-colors hover:bg-white/[0.03] md:px-9 xl:px-7 xl:py-[30px]"
                >
                  <span className="whitespace-nowrap font-sans text-[clamp(24px,1.95vw,34px)] font-bold tracking-[-0.02em] text-white transition-transform duration-300 group-hover:translate-x-1.5">
                    {l.label}
                    {l.note && <span className="ml-3 align-middle font-sans text-[12px] font-semibold tracking-normal text-slate-500">{l.note}</span>}
                  </span>
                  <Arrow className="h-6 w-6 text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#5B8CFF]" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Guides and industries */}
        <div className="border-white/10 px-7 py-10 md:px-9 xl:border-l xl:px-7">
          <p className={colHead}>Latest guides</p>
          <ul className="mt-6 space-y-5">
            {guides.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block font-sans text-[15px] font-semibold leading-snug text-slate-200 transition-colors hover:text-white">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className={`${colHead} mt-12`}>Industries</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {NAV_INDUSTRIES.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-sans text-[14px] text-slate-400 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={`${colHead} mt-12`}>Locations</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {COUNTRIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/locations/${c.slug}`} className="font-sans text-[14px] text-slate-400 transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/locations" className="font-sans text-[14px] text-slate-400 transition-colors hover:text-white">
                All locations
              </Link>
            </li>
          </ul>
        </div>

        {/* Company and services */}
        <div className="border-white/10 px-7 py-10 md:border-l md:px-9 xl:px-7">
          <p className={colHead}>Company</p>
          <ul className="mt-6 space-y-3">
            {COMPANY_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="whitespace-nowrap font-sans text-[clamp(20px,1.55vw,27px)] font-bold tracking-[-0.02em] text-white transition-colors hover:text-[#5B8CFF]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={`${colHead} mt-12`}>Services</p>
          <ul className="mt-5 space-y-2.5">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-sans text-[14px] text-slate-400 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="relative flex flex-col justify-between overflow-hidden border-white/10 md:col-span-2 xl:col-span-1 xl:border-l">
          <div aria-hidden className="pointer-events-none select-none px-7 pt-8 md:px-9">
            <span className="block font-sans text-[clamp(72px,7.5vw,132px)] font-extrabold uppercase leading-[0.85] tracking-[-0.05em] text-white/[0.05]">
              Stay
              <br />
              sharp
            </span>
          </div>
          <div aria-hidden className="pointer-events-none absolute right-6 top-10 md:right-9">
            <span className="flex h-24 w-24 rotate-[-8deg] items-center justify-center rounded-3xl bg-gradient-to-br from-[#5B8CFF] to-[#1254EC] shadow-[0_24px_60px_rgba(18,84,236,0.45)] lg:h-28 lg:w-28">
              <svg viewBox="0 0 24 24" className="h-11 w-11 text-white" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <div className="mt-10">
            <div className="px-7 pb-8 md:px-9">
              <p className={colHead}>Newsletter</p>
              <p className="mt-3 max-w-[38ch] font-sans text-[16px] leading-relaxed text-slate-300">
                Funnel teardowns, follow-up scripts and new case studies, sent to your inbox.
              </p>
            </div>
            <FooterNewsletter />
          </div>
        </div>
      </div>

      {/* 3. Direct reach: the email, big and clickable */}
      <div className="relative overflow-hidden border-t border-white/10">
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-0 h-[360px] w-[760px] rounded-full bg-[#1254EC]/20 blur-[120px]"
        />
        <div className="relative mx-auto flex max-w-[1600px] flex-col gap-8 px-7 py-12 md:px-9 md:py-16 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <p className={colHead}>Direct reach</p>
            <a
              href={`mailto:${SITE.email}`}
              className="group mt-4 inline-block max-w-full whitespace-nowrap font-sans text-[clamp(20px,5.3vw,104px)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#5B8CFF] transition-colors hover:text-white"
            >
              {SITE.email}
              <span className="mt-2 block h-[3px] w-0 bg-white transition-all duration-500 group-hover:w-full" aria-hidden />
            </a>
          </div>
          <div className="shrink-0 xl:text-right">
            <p className="font-sans text-[14px] text-slate-400">Follow Million Dollar Media</p>
            <ul className="mb-6 mt-3 flex gap-2 xl:justify-end">
              {SOCIALS.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[#5B8CFF] hover:bg-[#1254EC] hover:text-white"
                  >
                    <SocialIcon name={s.key} />
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-sans text-[14px] text-slate-400">Prefer to talk it through?</p>
            <Link href={ROUTES.book} className="mt-1 inline-flex items-center gap-2 font-sans text-[16px] font-bold text-white hover:text-[#5B8CFF]">
              Book a strategy call <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4. Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-7 py-7 md:px-9 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-sans text-[13px] text-slate-400 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <PreferredSourceButton label="Add us as a preferred source on Google" />
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
