"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import ContourBG from "@/components/uf/ContourBG";
import Reveal from "@/components/uf/Reveal";
import Magnetic from "@/components/uf/Magnetic";
import { playTick } from "@/components/audio/SoundToggle";
import { SITE_FAQ } from "@/lib/site";
import { ROUTES } from "@/lib/routes";

interface FAQItem {
  id: string;
  category: "Fit & Target Clients" | "Funnel Scope & Tech" | "Ads & Conversions" | "Timeline & Guarantee";
  q: string;
  a: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    category: "Fit & Target Clients",
    q: "Who do you help with the Million Dollar Funnel™ System?",
    a: "High-ticket service providers, coaches, consultants, and agencies already generating revenue who need a predictable acquisition system, not just referrals and word of mouth. Best fit: teams ready to sell a low-ticket offer or VSL consistently so high-ticket can scale on a real foundation.",
  },
  {
    id: "faq-2",
    category: "Funnel Scope & Tech",
    q: "What’s included in your Million Dollar Funnel™ System?",
    a: "Everything needed for end-to-end client acquisition: custom landing architecture, offer & path mapping, A2P compliance, AI automations, SMS & email nurture sequences, voicemail drops, CRM setup, tracking pixels, and launch support, engineered and managed so you never touch the tech.",
  },
  {
    id: "faq-3",
    category: "Funnel Scope & Tech",
    q: "Do you handle the entire technical side of the funnel?",
    a: "Yes, 100% of it. Integrations, pixels, UTM attribution, A2P deliverability, CRM pipelines, and follow-up logic. You review the strategic messaging and creative direction; our team builds and operates the engine.",
  },
  {
    id: "faq-4",
    category: "Ads & Conversions",
    q: "Can you help me get more qualified bookings with paid ad funnels?",
    a: "Yes, that’s our primary core competency. Paid ads feed the funnel; the funnel qualifies and books appointments automatically. We engineer both sides so your ad creative, landing page, and CRM backend work together seamlessly.",
  },
  {
    id: "faq-5",
    category: "Funnel Scope & Tech",
    q: "Do you build custom funnels or customize existing platforms?",
    a: "Both. We audit your existing stack, preserve whatever converts, rebuild the leaky steps, and integrate full tracking so you can scale without guessing where revenue drops off.",
  },
  {
    id: "faq-6",
    category: "Timeline & Guarantee",
    q: "How fast does a full funnel install go live?",
    a: "Most custom installs are live on real traffic within 3 to 4 weeks. After launch, we monitor and optimize the numbers week after week until unit economics and booking rates compound.",
  },
  {
    id: "faq-7",
    category: "Fit & Target Clients",
    q: "Do I need a low-ticket offer first before doing high-ticket?",
    a: "If you're experiencing inconsistent sales or high customer acquisition costs, introducing a low-ticket front end pays for your ad spend while qualifying buyers for your high-ticket backend. We map out whichever structure fits your business best.",
  },
  {
    id: "faq-8",
    category: "Timeline & Guarantee",
    q: "What does the 1-on-1 strategy call actually cover?",
    a: "A focused 15 to 20 minute live diagnostic: we review your offer, audit your current funnel and tracking, pinpoint where leads are dropping off, and show you exactly how the Million Dollar Funnel™ architecture would run in your niche.",
  },
  {
    id: "faq-9",
    category: "Timeline & Guarantee",
    q: "Is the system performance-backed and risk-free?",
    a: "All engagements are clearly scoped in writing. We stand firmly behind our system architecture, execution speed, and conversion standards. We provide specific milestones and performance checkpoints for every client build.",
  },
  {
    id: "faq-10",
    category: "Fit & Target Clients",
    q: "Who is this NOT for?",
    a: "Complete beginners without a validated offer or business, businesses unwilling to invest in paid traffic or follow-up infrastructure, or anyone looking for a generic passive course rather than a professionally engineered client acquisition install.",
  },
];

const CATEGORIES = [
  "All FAQs",
  "Fit & Target Clients",
  "Funnel Scope & Tech",
  "Ads & Conversions",
  "Timeline & Guarantee",
] as const;

export default function FaqPage() {
  const [openIds, setOpenIds] = useState<string[]>(["faq-1", "faq-2"]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All FAQs");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFAQ = (id: string) => {
    playTick();
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    playTick();
    setOpenIds(FAQ_DATA.map((f) => f.id));
  };

  const collapseAll = () => {
    playTick();
    setOpenIds([]);
  };

  const filteredFAQs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (selectedCategory === "All FAQs") return true;
      return item.category === selectedCategory;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-white text-[#070B1E]">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="inv inv-hero relative overflow-hidden border-b border-slate-200 bg-[#F4F7FC] pt-32 pb-20 md:pt-40 md:pb-28">
        <ContourBG tone="light" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(18,84,236,0.07),transparent_65%)]" />

        <div className="relative mx-auto max-w-[1040px] px-4 sm:px-6 md:px-10">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1254EC]/15 bg-[#EEF4FF] px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1254EC] opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1254EC]" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cobalt">
              Direct Answers · System Clearance
            </span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <h1 className="font-sans text-[clamp(40px,5.8vw,68px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#070B1E]">
                <Reveal as="span">
                  <span className="block">Sales Funnel Agency FAQ:</span>
                </Reveal>
                <Reveal as="span" delay={90}>
                  <span className="block bg-gradient-to-r from-[#1254EC] to-[#0EA5E9] bg-clip-text text-transparent">
                    What to Know Before Booking.
                  </span>
                </Reveal>
              </h1>
              <p className="mt-6 max-w-[50ch] font-sans text-[16.5px] leading-[1.75] text-slate-600 sm:text-[18px]">
                Transparent, unfiltered answers on client fit, funnel deliverables, tech integrations, ad management, and launch timelines.
              </p>
            </div>

            {/* Quick Metrics Glass Pods */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)] sm:p-6">
              <div className="text-center sm:text-left">
                <p className="font-sans text-[clamp(30px,3.8vw,40px)] font-black leading-none text-cobalt">
                  10 Core
                </p>
                <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Topics Covered
                </p>
              </div>
              <div className="border-l border-slate-200 pl-3 text-center sm:text-left">
                <p className="font-sans text-[clamp(30px,3.8vw,40px)] font-black leading-none text-[#070B1E]">
                  3 to 4 Wks
                </p>
                <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Go-Live Speed
                </p>
              </div>
            </div>
          </div>

          {/* ─── Search & Category Filters Bar ─── */}
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-t border-slate-200 pt-8">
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
                    className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? "border border-[#1254EC] bg-[#1254EC] text-white shadow-[0_6px_16px_rgba(18,84,236,0.25)]"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-[#1254EC40] hover:text-[#1254EC]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[220px] sm:w-[260px]">
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-1.5 pl-8 font-sans text-[13px] text-[#070B1E] placeholder-slate-500 outline-none transition focus:border-[#1254EC] focus:ring-2 focus:ring-[#1254EC]/15"
              />
              <span className="absolute left-3 top-2 text-slate-400 text-xs">
                🔍
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1.5 font-mono text-[11px] text-slate-500 hover:text-[#070B1E]"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Expand / Collapse Controls */}
          <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Showing {filteredFAQs.length} questions</span>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={expandAll}
                className="hover:text-cobalt transition cursor-pointer"
              >
                Expand All
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={collapseAll}
                className="hover:text-cobalt transition cursor-pointer"
              >
                Collapse All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. FAQ ACCORDION LIST ─── */}
      <section className="relative bg-white py-16 sm:py-20">
        <div className="relative mx-auto max-w-[1040px] px-4 sm:px-6 md:px-10">
          {filteredFAQs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-12 text-center">
              <p className="font-sans text-[18px] text-slate-600">
                No questions match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All FAQs");
                }}
                className="mt-4 text-cobalt hover:underline font-mono text-xs uppercase font-bold"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((item, index) => {
                const isOpen = openIds.includes(item.id);
                const num = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "border-[#1254EC40] bg-white shadow-[0_2px_4px_rgba(15,23,42,.05),0_16px_36px_rgba(15,23,42,.08)]"
                        : "border-slate-200 bg-[#F8FAFC] hover:border-[#1254EC40] hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(item.id)}
                      className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                        <span className="font-mono text-[12px] font-bold text-cobalt mt-0.5 shrink-0">
                          {num}
                        </span>
                        <div>
                          <div className="mb-1.5 flex items-center gap-2">
                            <span className="rounded-full bg-[#EEF4FF] px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-cobalt">
                              {item.category}
                            </span>
                          </div>
                          <h2
                            className={`font-sans text-[16.5px] sm:text-[18px] font-bold leading-snug transition-colors ${
                              isOpen ? "text-[#070B1E]" : "text-[#1E293B]"
                            }`}
                          >
                            {item.q}
                          </h2>
                        </div>
                      </div>

                      {/* Animated Toggle Icon */}
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-[#1254EC] bg-[#1254EC] text-white rotate-45"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                        aria-hidden
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>

                    {/* Accordion Content */}
                    <div
                      className="grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-slate-200 px-5 pt-4 pb-6 sm:px-6 sm:pt-4 sm:pb-6 pl-11 sm:pl-14">
                          <p className="font-sans text-[15px] sm:text-[16px] leading-[1.7] text-slate-600">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ─── 3. STILL HAVE A QUESTION CTA CARD ─── */}
          <div className="mt-16 rounded-3xl border border-slate-200 bg-[#F4F7FC] p-8 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-cobalt">
                Custom Question?
              </span>
              <h3 className="mt-2 font-sans text-[clamp(22px,3vw,32px)] font-extrabold text-[#070B1E]">
                Have a unique offer or custom funnel question?
              </h3>
              <p className="mt-2 max-w-[46ch] font-sans text-[15px] text-slate-600">
                Book a 15 to 20 minute strategy call, we’ll analyze your exact setup live.
              </p>
            </div>
            <Magnetic strength={0.2}>
              <Link
                href={ROUTES.book}
                onClick={() => playTick()}
                className="btn-gold shrink-0 self-start whitespace-nowrap md:self-auto"
              >
                Book a Strategy Call →
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
