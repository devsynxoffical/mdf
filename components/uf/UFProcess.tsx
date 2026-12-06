"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/lib/site";
import { SCENES } from "./ProcessScenes";
import ClientOnly from "@/components/ClientOnly";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const META = [
  { plain: "Map The", accent: "Offer", tag: "Offer to conversion", tab: "Offer", tint: "#F4F7FC", deep: "#E8EFFE" },
  { plain: "Architect The", accent: "Path", tag: "Funnel blueprint", tab: "Path", tint: "#EEF3FF", deep: "#DFE8FF" },
  { plain: "Build The", accent: "Pages", tag: "Landing, VSL, application", tab: "Pages", tint: "#E8EFFE", deep: "#D6E2FF" },
  { plain: "Wire The", accent: "Follow-Up", tag: "SMS, email, CRM", tab: "Follow-up", tint: "#E1EAFF", deep: "#CCDBFF" },
  { plain: "Launch &", accent: "Compound", tag: "Traffic to booked calls", tab: "Launch", tint: "#DAE5FF", deep: "#C2D4FF" },
] as const;

const STEPS = META.map((m, i) => ({ ...m, num: PROCESS_STEPS[i].num, body: PROCESS_STEPS[i].body, details: PROCESS_STEPS[i].details }));
const TOTAL = String(STEPS.length).padStart(2, "0");

/**
 * (06) The process: five steps as tinted cards, each with a live animated scene
 * that tilts in 3D with the pointer and with the horizontal scroll.
 */
export default function UFProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);
  const setProgress = (p: number) => {
    if (barRef.current) barRef.current.style.width = `${Math.max(4, p * 100)}%`;
  };

  const pickActive = () => {
    const mid = window.innerWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
      // scroll driven tilt: cards turn toward the centre as they arrive
      const off = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / window.innerWidth));
      el.style.setProperty("--sy", `${(-off * 14).toFixed(2)}deg`);
    });
    if (best !== activeRef.current) {
      activeRef.current = best;
      setActive(best);
    }
  };

  // desktop pinned horizontal scroll
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduced) return;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
        onUpdate: pickActive,
      });
      stRef.current = tween.scrollTrigger ?? null;
      setPinned(true);
      pickActive();
    }, section);

    const fonts = document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 300);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000);
    void fonts;
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ctx.revert();
      stRef.current = null;
      setPinned(false);
    };
  }, []);

  // mobile / reduced motion: native horizontal scroller
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onScroll = () => {
      if (stRef.current) return;
      const max = vp.scrollWidth - vp.clientWidth;
      setProgress(max > 0 ? vp.scrollLeft / max : 0);
      pickActive();
    };
    vp.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => vp.removeEventListener("scroll", onScroll);
  }, []);

  // only run scene animations while a card is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          (e.target as HTMLElement).toggleAttribute("data-live", e.isIntersecting);
        }),
      { threshold: 0.05 },
    );
    cardRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const card = cardRefs.current[i];
    if (!card) return;
    const st = stRef.current;
    if (st) {
      const target = card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2;
      const y = st.start + Math.max(0, Math.min(st.end - st.start, target));
      const lenis = (window as unknown as { lenis?: { scrollTo: (y: number, o: object) => void } }).lenis;
      if (lenis) lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      const vp = viewportRef.current;
      if (vp) vp.scrollTo({ left: card.offsetLeft - (vp.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 16).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 20).toFixed(2)}deg`);
  };
  const untilt = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <section ref={sectionRef} id="process" className="relative z-10 overflow-hidden bg-[#050816] text-white">
      <div className="flex flex-col py-16 md:h-screen md:py-0">
        {/* header */}
        <div className="flex flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-end md:justify-between md:gap-10 md:px-14 md:pt-[clamp(76px,10vh,112px)]">
          <div>
            <p className="uf-eyebrow tracking-[0.16em] text-[#5B8CFF]">The Process</p>
            <h2 className="mt-3 font-sans text-[clamp(36px,4.4vw,64px)] font-extrabold leading-[0.98] tracking-tight">
              Start To <span className="text-[#5B8CFF]">Finish.</span>
            </h2>
          </div>
          <p className="max-w-[46ch] font-sans text-[15px] leading-[1.6] text-slate-300 md:text-right">
            How we install a Million Dollar Funnel™, from offer clarity to live traffic, so the pages, follow-up,
            and CRM run as one acquisition machine.
          </p>
        </div>

        {/* cards */}
        <div
          ref={viewportRef}
          className={`mt-8 flex-1 [scrollbar-width:none] md:mt-[3vh] md:min-h-0 [&::-webkit-scrollbar]:hidden ${
            pinned ? "overflow-visible" : "snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          }`}
        >
          <div
            ref={trackRef}
            className="flex h-full w-max items-stretch gap-4 px-4 sm:gap-6 sm:px-6 md:gap-[2.5vw] md:px-14 md:will-change-transform"
          >
            {STEPS.map((s, i) => {
              const Scene = SCENES[i];
              return (
                <article
                  key={s.num}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="pc-card flex w-[86vw] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0F1A3D] to-[#0A1029] md:h-full md:w-[min(76vw,1120px)] md:flex-row"
                >
                  <div
                    className="pc-stage relative aspect-[5/4] shrink-0 md:aspect-auto md:h-full md:w-[60%]"
                    onPointerMove={tilt}
                    onPointerLeave={untilt}
                  >
                    <div className="absolute inset-3 overflow-hidden rounded-[22px] sm:inset-4" style={{ background: s.deep }}>
                      <div className="pc-tilt absolute inset-[2%]">
                        <ClientOnly>
                          <Scene />
                        </ClientOnly>
                      </div>
                      <span
                        aria-hidden
                        className="pointer-events-none absolute bottom-[-0.12em] left-4 select-none font-sans text-[clamp(52px,11vw,190px)] font-black leading-none tracking-[-0.06em] text-white/75 md:left-6"
                      >
                        {s.num}
                      </span>
                    </div>
                  </div>

                  <div className="flex min-h-0 flex-1 flex-col justify-center px-6 pb-8 pt-4 md:px-[clamp(24px,3vw,52px)] md:py-8">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                      Step {s.num} <span className="text-white/35">/ {TOTAL}</span>
                    </p>
                    <h3 className="mt-3 font-sans text-[clamp(28px,3.1vw,50px)] font-extrabold leading-[1.02] tracking-tight">
                      {s.plain} <span className="text-[#5B8CFF]">{s.accent}</span>
                    </h3>
                    <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#9DB7FF]">{s.tag}</p>
                    <p className="mt-4 max-w-[44ch] font-sans text-[15px] leading-[1.6] text-slate-300">{s.body}</p>
                    <ul className="mt-5 grid gap-2">
                      {s.details.map((dt) => (
                        <li key={dt} className="flex items-start gap-2.5 font-sans text-[13.5px] font-medium leading-snug text-slate-200">
                          <span className="mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1254EC] text-[9px] text-white">
                            ✓
                          </span>
                          {dt.replace(/ & /g, " and ").replace(/ \/ /g, ", ").replace(/ \+ /g, " and ")}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}

            <article className="flex w-[86vw] shrink-0 snap-center flex-col justify-center rounded-[28px] bg-gradient-to-br from-[#1254EC] to-[#0B3BB3] p-8 text-white md:h-full md:w-[min(44vw,620px)] md:p-[clamp(32px,4vw,64px)]">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">Next step</p>
              <h3 className="mt-3 font-sans text-[clamp(36px,4.4vw,72px)] font-extrabold leading-[0.98] tracking-tight">
                One Funnel <span className="text-[#BFD3FF]">At A Time.</span>
              </h3>
              <p className="mt-5 max-w-[40ch] font-sans text-[15px] leading-[1.65] text-white/85">
                We map your offer, path, and follow-up, then install the Million Dollar Funnel™ stack so traffic turns
                into booked calls, not leaked leads.
              </p>
              <a href="/book" className="btn-gold mt-8 self-start">
                Walk me through it
              </a>
            </article>
            <div className="w-px shrink-0 md:hidden" aria-hidden />
          </div>
        </div>

        {/* step tabs */}
        <nav aria-label="Process steps" className="mt-6 px-4 sm:px-6 md:mb-[clamp(16px,3vh,32px)] md:mt-[2.5vh] md:px-14">
          <div className="relative h-[2px] w-full rounded bg-white/15">
            <span ref={barRef} className="absolute inset-y-0 left-0 w-[4%] rounded bg-[#5B8CFF]" />
          </div>
          <ol className="mt-3 grid grid-cols-5 gap-2">
            {STEPS.map((s, i) => (
              <li key={s.num}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? "step" : undefined}
                  className={`flex w-full items-baseline gap-2 text-left font-sans transition-colors ${
                    active === i ? "text-white" : "text-white/40 hover:text-white/70"
                  }`}
                >
                  <span className={`text-[12px] font-extrabold ${active === i ? "text-[#5B8CFF]" : ""}`}>{s.num}</span>
                  <span className="hidden text-[14px] font-bold sm:inline">{s.tab}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
