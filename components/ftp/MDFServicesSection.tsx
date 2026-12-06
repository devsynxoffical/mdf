"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { SERVICE_SCENES } from "./ServiceScenes";
import ClientOnly from "@/components/ClientOnly";

export const SERVICES: { id: number; title: string; desc: string; category: "build" | "system"; badge: string }[] = [
  {
    id: 0,
    title: "AC Funnels",
    desc: "Move prospects from initial interest to application and booked call.",
    category: "build",
    badge: "01",
  },
  {
    id: 1,
    title: "Landing Pages",
    desc: "Focused pages built around one offer and one conversion objective.",
    category: "build",
    badge: "02",
  },
  {
    id: 2,
    title: "VSL Funnels",
    desc: "Use video-led selling to educate prospects and move them toward action.",
    category: "build",
    badge: "03",
  },
  {
    id: 3,
    title: "Low-Ticket Funnels",
    desc: "Convert cold traffic into buyers with strategically structured offers, checkout flows, upsells and downsells.",
    category: "build",
    badge: "04",
  },
  {
    id: 4,
    title: "Bridge Funnels",
    desc: "Warm and pre-frame cold traffic before sending prospects to your primary offer.",
    category: "build",
    badge: "05",
  },
  {
    id: 5,
    title: "Application Funnels",
    desc: "Collect the information your sales team needs while filtering for better-fit prospects.",
    category: "build",
    badge: "06",
  },
  {
    id: 6,
    title: "Email & SMS Workflows",
    desc: "Automated sequences for new leads, nurturing, reminders, follow-ups and reactivation.",
    category: "system",
    badge: "07",
  },
  {
    id: 7,
    title: "CRM Automation",
    desc: "Move leads through your pipeline automatically based on their actions.",
    category: "system",
    badge: "08",
  },
  {
    id: 8,
    title: "Appointment Workflows",
    desc: "Confirmation, reminders, rescheduling and no-show follow-up.",
    category: "system",
    badge: "09",
  },
  {
    id: 9,
    title: "AI Calling Agent",
    desc: "Automatically engage new leads, ask qualifying questions, answer common questions and help move qualified prospects toward an appointment.",
    category: "system",
    badge: "10",
  },
];

const LOOK: Record<number, { href: string; tint: string; span: string; size: "small" | "wide" | "big" }> = {
  0: { href: "/services/client-acquisition-system", tint: "mist", span: "", size: "small" },
  1: { href: "/services/landing-page-design", tint: "ice", span: "md:col-span-2 lg:row-span-2", size: "big" },
  2: { href: "/services/vsl-funnels", tint: "mist", span: "", size: "small" },
  3: { href: "/services/low-ticket-funnels", tint: "ice", span: "md:col-span-2", size: "wide" },
  4: { href: "/services/done-for-you-sales-funnels", tint: "mist", span: "md:col-span-2", size: "wide" },
  5: { href: "/services/application-funnels", tint: "ice", span: "md:col-span-2", size: "wide" },
  6: { href: "/services/marketing-automation-agency", tint: "ice", span: "md:col-span-2", size: "wide" },
  7: { href: "/services/gohighlevel-agency", tint: "mist", span: "", size: "small" },
  8: { href: "/services/missed-call-text-back", tint: "mist", span: "", size: "small" },
  9: { href: "/services/ai-appointment-setter", tint: "navy", span: "md:col-span-2", size: "wide" },
};
/** Stage backgrounds: brand blues only, with a faint dot grid and a cobalt glow. */
const DOTS = "radial-gradient(rgba(18,84,236,0.13) 1px, transparent 1.4px)";
const STAGE: Record<string, React.CSSProperties> = {
  ice: { backgroundImage: `radial-gradient(90% 80% at 100% 0%, rgba(18,84,236,0.16), transparent 62%), ${DOTS}, linear-gradient(160deg, #F1F5FF 0%, #E3ECFF 100%)`, backgroundSize: "auto, 18px 18px, auto" },
  mist: { backgroundImage: `radial-gradient(90% 80% at 0% 100%, rgba(91,140,255,0.16), transparent 62%), ${DOTS}, linear-gradient(160deg, #FAFBFF 0%, #EEF3FF 100%)`, backgroundSize: "auto, 18px 18px, auto" },
  navy: { backgroundImage: `radial-gradient(90% 90% at 100% 0%, rgba(18,84,236,0.55), transparent 60%), radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1.4px), linear-gradient(160deg, #0B1D4D 0%, #070B1E 100%)`, backgroundSize: "auto, 18px 18px, auto" },
};
const BUILD_ORDER = [1, 0, 2, 3, 4, 5];
const AUTO_ORDER = [6, 7, 8, 9];

function tilt(e: React.PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 14).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 18).toFixed(2)}deg`);
}
function untilt(e: React.PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function ServiceCard({ id }: { id: number }) {
  const svc = SERVICES[id];
  const look = LOOK[id];
  const Scene = SERVICE_SCENES[id];
  const dark = id === 9;
  return (
    <Link
      href={look.href}
      className={`pc-card group flex flex-col rounded-[28px] border p-2 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 ${
        dark
          ? "border-[#070B1E] bg-[#070B1E] text-white hover:shadow-[0_24px_60px_-20px_rgba(18,84,236,0.55)]"
          : "border-slate-200 bg-white text-[#070B1E] hover:border-[#1254EC]/30 hover:shadow-[0_24px_60px_-24px_rgba(7,11,30,0.28)]"
      } ${look.span}`}
    >
      <div
        className={`pc-stage relative overflow-hidden rounded-[22px] ring-1 ring-inset ${dark ? "ring-white/10" : "ring-[#1254EC]/10"} ${look.size === "big" ? "min-h-[300px] flex-1" : "h-[200px] sm:h-[220px]"}`}
        style={STAGE[look.tint]}
        onPointerMove={tilt}
        onPointerLeave={untilt}
      >
        <div className="pc-tilt absolute inset-3">
          <ClientOnly>
            <Scene />
          </ClientOnly>
        </div>
      </div>
      <div className="flex flex-col px-4 pb-5 pt-4">
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
              dark ? "bg-white/10 text-[#9DB7FF]" : "bg-[#EEF3FF] text-cobalt"
            }`}
          >
            {svc.badge}
          </span>
          <span
            aria-hidden
            className={`flex h-10 w-10 items-center justify-center rounded-full border text-[16px] transition-all duration-300 group-hover:rotate-45 ${
              dark
                ? "border-white/20 text-white group-hover:border-[#5B8CFF] group-hover:bg-[#5B8CFF]"
                : "border-slate-200 text-[#070B1E] group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white"
            }`}
          >
            &#8599;
          </span>
        </div>
        <h3 className={`mt-3 font-sans font-extrabold leading-tight tracking-tight ${look.size === "big" ? "text-[clamp(26px,2.4vw,36px)]" : "text-[21px]"}`}>
          {svc.title.replace(" & ", " and ")}
        </h3>
        <p className={`mt-2 max-w-[58ch] font-sans text-[14.5px] leading-[1.55] ${dark ? "text-slate-300" : "text-slate-600"}`}>{svc.desc}</p>
      </div>
    </Link>
  );
}

function GroupHead({ chip, title, count }: { chip: string; title: string; count: string }) {
  return (
    <div className="mb-5 mt-14 flex items-center gap-4 first:mt-0">
      <span className="rounded-full bg-[#1254EC] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white">{chip}</span>
      <h3 className="font-sans text-[clamp(20px,2vw,28px)] font-extrabold tracking-tight text-[#070B1E]">{title}</h3>
      <span className="hidden h-px flex-1 bg-slate-200 sm:block" />
      <span className="ml-auto whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 max-sm:hidden">{count}</span>
    </div>
  );
}

/** Traffic in on the left, customers out on the right, the MDF system in between. */
function JourneyBand() {
  const INK = "#070B1E";
  const COBALT = "#1254EC";
  const inPaths = [40, 75, 110, 145, 180].map((y) => `M0 ${y} C150 ${y} 200 110 330 110`);
  const stages = [
    { x: 455, t: "Funnel" },
    { x: 625, t: "Qualify" },
    { x: 795, t: "Follow-up" },
  ];
  return (
    <div className="pc-card relative mt-12 aspect-[1200/220] overflow-hidden rounded-[28px] max-md:aspect-auto max-md:h-[120px] border border-[#1254EC]/10 bg-gradient-to-r from-[#F1F5FF] via-white to-[#E3ECFF]">
      <ClientOnly>
      <svg viewBox="0 0 1200 220" className="pc-layer pc-pan block h-auto w-full min-w-[720px] md:min-w-0" aria-label="Traffic flows through the funnel, qualification and follow-up and comes out as booked customers">
        {inPaths.map((p, i) => (
          <path key={i} id={`jb-in-${i}`} d={p} fill="none" stroke={INK} strokeOpacity={0.08} strokeWidth={2} />
        ))}
        {inPaths.map((_, i) =>
          [0, 1].map((k) => (
            <circle key={`${i}-${k}`} r={5} fill={i % 2 ? COBALT : "#94A3B8"}>
              <animateMotion dur="2.6s" begin={`${(i * 0.37 + k * 1.3).toFixed(2)}s`} repeatCount="indefinite">
                <mpath href={`#jb-in-${i}`} />
              </animateMotion>
            </circle>
          )),
        )}
        <path id="jb-main" d="M330 110 H990" fill="none" stroke={INK} strokeOpacity={0.1} strokeWidth={10} strokeLinecap="round" />
        <path d="M330 110 H990" pathLength={1} fill="none" stroke={COBALT} strokeWidth={4} strokeLinecap="round" className="pc-draw" />
        {[0, 1.1, 2.2].map((b) => (
          <circle key={b} r={8} fill={COBALT} stroke="#fff" strokeWidth={3}>
            <animateMotion dur="3.3s" begin={`${b}s`} repeatCount="indefinite">
              <mpath href="#jb-main" />
            </animateMotion>
          </circle>
        ))}
        <path d="M300 60 L360 92 V128 L300 160 Z" fill={INK} />
        <text x={24} y={26} fontSize={13} fontWeight={800} fill="#64748B" letterSpacing="0.14em">
          TRAFFIC IN
        </text>
        {stages.map((s, i) => (
          <g key={s.t}>
            <rect x={s.x - 62} y={88} width={124} height={44} rx={22} fill="#fff" stroke="#E2E8F0" />
            <circle cx={s.x - 40} cy={110} r={5} fill={COBALT} className="pc-ping" style={{ animationDelay: `${i * 0.6}s`, transformOrigin: `${s.x - 40}px 110px` }} />
            <circle cx={s.x - 40} cy={110} r={5} fill={COBALT} />
            <text x={s.x - 28} y={115} fontSize={14.5} fontWeight={700} fill={INK}>
              {s.t}
            </text>
          </g>
        ))}
        <text x={1176} y={26} fontSize={13} fontWeight={800} fill={COBALT} letterSpacing="0.14em" textAnchor="end">
          CUSTOMERS OUT
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i} className="pc-pop" style={{ animationDelay: `${0.8 + i * 0.7}s`, transformOrigin: `${1030 + i * 44}px 110px` }}>
            <circle cx={1030 + i * 44} cy={110} r={24} fill={i === 1 ? INK : COBALT} stroke="#fff" strokeWidth={4} />
            <circle cx={1030 + i * 44} cy={103} r={7} fill="#fff" />
            <path d={`M${1016 + i * 44} 124 a14 11 0 0 1 28 0`} fill="#fff" />
          </g>
        ))}
        <g className="pc-float">
          <rect x={1000} y={152} width={148} height={34} rx={17} fill={INK} />
          <circle cx={1020} cy={169} r={5} fill="#3DDC84" />
          <text x={1032} y={174} fontSize={13} fontWeight={700} fill="#fff">
            Booked calls
          </text>
        </g>
      </svg>
      </ClientOnly>
      <p className="sr-only">Traffic flows in, through the funnel, qualification and follow-up, and comes out as booked customers.</p>
    </div>
  );
}

/**
 * ( 03 ) What we do: the ten services as a live bento grid.
 * Scenes come from ServiceScenes; motion and tilt use the shared "pc-" styles.
 */
export default function MDFServicesSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => (e.target as HTMLElement).toggleAttribute("data-live", e.isIntersecting)),
      { threshold: 0.05 },
    );
    root.querySelectorAll(".pc-card").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="services" className="relative z-10 bg-white px-4 py-24 text-[#070B1E] sm:px-6 md:px-14 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="uf-eyebrow tracking-[0.16em] text-cobalt">What we do</p>
            <h2 className="mt-4 font-sans text-[clamp(44px,5.8vw,92px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
              Traffic In.
              <br />
              <span className="whitespace-nowrap bg-gradient-to-r from-[#1254EC] to-[#5B8CFF] bg-clip-text text-transparent">Customers Out.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-[52ch] font-sans text-[16px] leading-[1.65] text-slate-600 sm:text-[17px]">
              Your funnel is more than a landing page. We build the complete conversion journey, from the first click to the
              booked appointment: strategy, funnel development, automation, qualification and follow-up.
            </p>
            <dl className="mt-8 grid max-w-[460px] grid-cols-3 divide-x divide-slate-200 rounded-[22px] border border-slate-200">
              {[
                [String(SERVICES.length), "Services"],
                ["1", "Team"],
                ["0", "Hand-offs"],
              ].map(([n, l]) => (
                <div key={l} className="px-5 py-4">
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-sans text-[36px] font-extrabold leading-none tracking-tight">{n}</dd>
                  <p className="mt-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">{l}</p>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <JourneyBand />

        <div className="mt-16">
          <GroupHead chip="Build" title="Funnel and page builds" count={`${String(BUILD_ORDER.length).padStart(2, "0")} formats`} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {BUILD_ORDER.map((id) => (
              <ServiceCard key={id} id={id} />
            ))}
          </div>

          <GroupHead chip="Automate" title="Automation and follow-up" count={`${String(AUTO_ORDER.length).padStart(2, "0")} systems`} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {AUTO_ORDER.map((id) => (
              <ServiceCard key={id} id={id} />
            ))}
            <Link
              href="/book"
              className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1254EC] to-[#0B3BB3] p-7 text-white transition-transform duration-300 hover:-translate-y-1 md:col-span-2"
            >
              <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-white/10 transition-transform duration-700 group-hover:scale-110" />
              <span aria-hidden className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">Not sure where to start?</p>
              <div>
                <h3 className="max-w-[16ch] font-sans text-[clamp(28px,3vw,44px)] font-extrabold leading-[1.02] tracking-tight">
                  We will map the right funnel with you.
                </h3>
                <span className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-sans text-[15px] font-bold text-cobalt transition-colors group-hover:bg-[#070B1E] group-hover:text-white">
                  Book a strategy call <span aria-hidden>&#8599;</span>
                </span>
              </div>
            </Link>
          </div>

          <p className="mt-10 font-sans text-[14px] leading-relaxed text-slate-500">
            Go deeper:{" "}
            {[
              ["/services/vsl-funnels", "VSL funnels"],
              ["/services/gohighlevel-agency", "GoHighLevel builds"],
              ["/services/ai-appointment-setter", "AI appointment setter"],
              ["/services/webinar-funnels", "webinar funnels"],
              ["/services/low-ticket-funnels", "low-ticket funnels"],
              ["/services", "all services"],
            ].map(([h, t], i) => (
              <span key={h}>
                {i > 0 && " · "}
                <Link href={h} className="font-semibold text-[#070B1E] underline decoration-slate-300 underline-offset-4 hover:text-cobalt hover:decoration-cobalt">
                  {t}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
