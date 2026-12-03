"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContourBG from "./ContourBG";
import ResultsLogos from "./ResultsLogos";
import { playTypingClick } from "@/components/audio/SoundToggle";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STATEMENT_TOKENS = [
  { text: "Over", type: "word" },
  { text: "13", type: "word" },
  { text: "years,", type: "word" },
  { text: "we've", type: "word" },
  { text: "refined", type: "word" },
  { text: "our", type: "word" },
  { text: "Design", type: "word" },
  { text: "&", type: "word" },
  { text: "Development", type: "word" },
  { text: "expertise", type: "word" },
  { text: "and", type: "word" },
  { text: "combined", type: "word" },
  { text: "it", type: "word" },
  { text: "with", type: "word" },
  { text: "🔄 AI-workflows", type: "pill" },
  { text: "and", type: "word" },
  { text: "our", type: "word" },
  { text: "own", type: "word" },
  { text: "📑 AI-products", type: "pill" },
  { text: "to", type: "word" },
  { text: "help", type: "word" },
  { text: "ambitious", type: "word" },
  { text: "teams", type: "word" },
  { text: "move", type: "word" },
  { text: "faster,", type: "word" },
  { text: "build", type: "word" },
  { text: "smarter,", type: "word" },
  { text: "and", type: "word" },
  { text: "raise", type: "word" },
  { text: "the", type: "word" },
  { text: "bar.", type: "word" },
];

const STATS = [
  {
    label: "Service businesses scaled with the system",
    value: "500+",
  },
  {
    label: "Typical time from kickoff to live traffic",
    value: "3 to 4wk",
  },
  {
    label: "Facebook ad spend managed across 11 years",
    value: "$50M+",
  },
  {
    label: "Founders mentored on offer & funnel",
    value: "100+",
  },
];

/**
 * Halo Lab Signature Showreel & Statement Section:
 * Features scroll-driven typewriter writing animation with mechanical typing sound effects!
 */
export default function UFStatement() {
  const statementRef = useRef<HTMLParagraphElement>(null);
  const wordElsRef = useRef<(HTMLElement | null)[]>([]);
  const lastIndexRef = useRef(-1);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    } else {
      setIsMuted((prev) => !prev);
    }
  };

  // Pause the showreel while it is off screen so it isn't decoding the whole time
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // Scroll-driven Typewriter Writing Effect with Crick-Crick Sound
  useEffect(() => {
    const el = statementRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wordElsRef.current.forEach((w) => {
        if (w) w.style.opacity = "1";
      });
      return;
    }

    const totalWords = STATEMENT_TOKENS.length;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 78%",
      end: "bottom 38%",
      scrub: 0.25,
      onUpdate: (self) => {
        // Map scroll progress to current word index
        const currentIndex = Math.floor(self.progress * (totalWords + 1));

        if (currentIndex !== lastIndexRef.current) {
          // Trigger the mechanical typewriter typing sound on each word reveal
          if (currentIndex > lastIndexRef.current) {
            playTypingClick(0.8);
          }
          lastIndexRef.current = currentIndex;

          // Animate words from dimmed to illuminated
          wordElsRef.current.forEach((wordEl, i) => {
            if (!wordEl) return;
            if (i < currentIndex) {
              wordEl.style.opacity = "1";
              wordEl.style.filter = "blur(0px)";
              wordEl.style.transform = "translateY(0px)";
            } else {
              wordEl.style.opacity = "0.22";
              wordEl.style.filter = "blur(0.4px)";
              wordEl.style.transform = "translateY(1px)";
            }
          });
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-24 text-[#070B1E]">
      <ContourBG tone="light" />
      {/* Soft fade into the ice background of the crystal section below */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-white to-[#EBF2FC]" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 md:px-12">
        {/* 1. SHOWREEL / VIDEO SECTION */}
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="relative rounded-[28px] border border-[#E2E8F0] bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_60px_rgba(15,23,42,0.10)] sm:rounded-[36px] sm:p-5 md:p-7">
            <div className="group relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-[#020926] sm:rounded-[26px]">
              <video
                ref={videoRef}
                src="/video/testimonials/million_dollar_funnels_brand_demo_45s.mp4"
                loop
                muted={isMuted}
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />

              {/* Volume Toggle Icon Button */}
              <button
                type="button"
                onClick={toggleSound}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className="group/vol absolute bottom-3 right-3 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/80 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 sm:bottom-5 sm:right-5 sm:px-4 sm:py-2 sm:text-sm shadow-[0_4px_20px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <svg
                      className="h-4 w-4 sm:h-5 sm:w-5 text-white/85 transition-transform group-hover/vol:scale-110"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l4-4m0 0l-4-4m4 4l-4 4" />
                      <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
                    </svg>
                    <span className="font-sans font-medium text-white/90">Unmute</span>
                  </>
                ) : (
                  <>
                    <svg
                      className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-300 transition-transform group-hover/vol:scale-110 animate-pulse"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                      />
                    </svg>
                    <span className="font-sans font-medium text-cyan-300">Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. TRUSTED LOGOS, edge-to-edge marquee (outside padded container) */}
      <ResultsLogos tone="light" className="uf-statement-logos mt-20" logosOnly fullWidthMarquee />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 md:px-12">
        {/* 3. EXPERTISE STATEMENT & SEAL BADGE WITH SCROLL-DRIVEN TYPEWRITER REVEAL & SOUND */}
        <div className="mx-auto mt-24 grid max-w-[1180px] grid-cols-1 items-center gap-10 lg:grid-cols-[240px_1fr]">
          {/* Left Seal Stamp */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative flex h-20 w-20 items-center justify-center text-[#1254EC]">
              <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
                <circle cx="32" cy="32" r="28" stroke="rgba(18,84,236,0.35)" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="32" cy="32" r="22" stroke="#1254EC" strokeWidth="2" />
                <path d="M22 32l7 7 13-13" stroke="#1254EC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="mt-3 font-sans text-[12px] font-semibold leading-tight text-slate-500">
              Crafted by Humans.<br />
              Accelerated by AI.
            </p>
          </div>

          {/* Right Main Statement: Typewriter Writing Reveal */}
          <p
            ref={statementRef}
            className="font-sans text-[clamp(24px,3.2vw,44px)] font-semibold leading-[1.3] text-[#070B1E] select-none"
          >
            {STATEMENT_TOKENS.map((token, i) => {
              if (token.type === "pill") {
                return (
                  <span
                    key={i}
                    ref={(el) => {
                      wordElsRef.current[i] = el;
                    }}
                    className="inline-flex items-center gap-1.5 align-middle rounded-lg bg-[#EEF4FF] px-2.5 py-1 text-[0.8em] font-medium text-[#1254EC] mx-1 opacity-25 transition-[opacity,filter,transform] duration-150 ease-out will-change-[opacity,transform]"
                  >
                    {token.text}
                  </span>
                );
              }

              return (
                <span
                  key={i}
                  ref={(el) => {
                    wordElsRef.current[i] = el;
                  }}
                  className="inline-block mr-[0.28em] opacity-25 transition-[opacity,filter,transform] duration-150 ease-out will-change-[opacity,transform]"
                >
                  {token.text}
                </span>
              );
            })}
          </p>
        </div>

        {/* 4. 2X2 STAT CARDS GRID */}
        <div className="mx-auto mt-16 grid max-w-[1180px] grid-cols-1 gap-5 sm:grid-cols-2">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-5 text-[#070B1E] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-[#1254EC40] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_14px_36px_rgba(15,23,42,0.09)] sm:px-8 sm:py-7"
            >
              <p className="max-w-[18ch] font-sans text-[12px] font-medium leading-snug text-slate-500 sm:max-w-[22ch] sm:text-[13px]">
                {s.label}
              </p>
              <span className="shrink-0 font-serif font-extrabold text-[34px] tracking-tight text-[#070B1E] sm:text-[50px]">
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
