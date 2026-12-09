"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import { WORK_PROOF } from "@/lib/workproof";
import { ECOM_CASES } from "@/lib/caseSlugs";
import { ECOM_CHIPS } from "@/components/cases/EcomCaseLibrary";
import { playTick } from "@/components/audio/SoundToggle";
import { dims } from "@/lib/imgDims";

const LEAD_CHIPS: [string, string][] = [
  ["Roofing", "/lead-generation/roofing"],
  ["Legal / MVA", "/lead-generation/personal-injury"],
  ["Mortgage", "/lead-generation/mortgage"],
  ["Chiropractic", "/lead-generation/chiropractic"],
  ["Home Services", "/lead-generation/home-improvement"],
  ["Coaching", "/cases/coaching-lto"],
  ["B2B & Agencies", "/work-proof"],
];

/** Three real proof screenshots, fanned. */
const LEAD_FAN = WORK_PROOF.slice(0, 3).map((w) => ({ src: w.src, alt: `${w.niche}, ${w.metric} ${w.metricLabel}`, pos: "50% 0%" }));
const ECOM_FAN = [
  { src: "/img/cs2/DPI2h3TARq_.webp", alt: "eCommerce sales breakdown", pos: "88% 50%" },
  { src: "/img/cs2/C-FI5E4SYBZ.webp", alt: "eCommerce store orders", pos: "50% 92%" },
  { src: "/img/cs2/C-4VFNmBfUA.webp", alt: "eCommerce revenue dashboard", pos: "50% 30%" },
];

function HubCard({
  tone,
  href,
  tag,
  title,
  count,
  countLabel,
  desc,
  chips,
  cta,
  fan,
}: {
  tone: "navy" | "blue";
  href: string;
  tag: string;
  title: React.ReactNode;
  count: number;
  countLabel: string;
  desc: string;
  chips: [string, string][];
  cta: string;
  fan: { src: string; alt: string; pos: string }[];
}) {
  const router = useRouter();
  /** The whole card opens its library; links inside the card keep their own target. */
  const open = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (e.metaKey || e.ctrlKey) window.open(href, "_blank");
    else router.push(href);
  };
  // order: left, right, then the centre card on top
  const slots = [
    { i: 0, r: "-8deg", x: "-62%", y: "7%", z: 1 },
    { i: 2, r: "8deg", x: "62%", y: "7%", z: 1 },
    { i: 1, r: "0deg", x: "0%", y: "0%", z: 2 },
  ];
  return (
    <div className={`hub2-card hub2-${tone}`} onClick={open}>
      <div className="hub2-fan">
        {slots.map((sl) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={sl.i}
            src={fan[sl.i].src}
            {...dims(fan[sl.i].src)}
            alt={fan[sl.i].alt}
            loading="lazy"
            decoding="async"
            style={{ "--r": sl.r, "--x": sl.x, "--y": sl.y, zIndex: sl.z, objectPosition: fan[sl.i].pos } as React.CSSProperties}
          />
        ))}
      </div>
      <div className="hub2-body">
        <span className="hub2-tag">{tag}</span>
        <h3>{title}</h3>
        <p className="hub2-count">
          <b>{count}</b> <span>{countLabel}</span>
        </p>
        <p className="hub2-desc">{desc}</p>
        <div className="hub2-chips">
          {chips.map(([label, to]) => (
            <Link key={label} href={to}>
              {label}
            </Link>
          ))}
        </div>
        <Link href={href} className="hub2-cta" onClick={() => playTick()}>
          {cta} <i aria-hidden>&#8599;</i>
        </Link>
      </div>
    </div>
  );
}

/** `standalone` is true on /cases, where this is the page's H1; on the homepage it is an H2. */
export default function MDFCaseStudiesHub({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="mdf-case-hub hub2" id="cases">
      <div className="hub2-head">
        <div>
          <p className="hub2-eyebrow">Case studies</p>
          <Heading className="hub2-title">
            {standalone ? <>Sales Funnel Case Studies <span>With Real Client Numbers</span></> : <>Real Funnels. <span>Real Numbers.</span></>}
          </Heading>
        </div>
        <p className="hub2-lead">Two libraries of real client results. Pick the one that matches your business.</p>
      </div>

      <div className="hub2-grid">
        <HubCard
          tone="navy"
          href={ROUTES.workProof}
          tag="Work proof"
          title={<>Lead<br />Generation</>}
          count={WORK_PROOF.length}
          countLabel="verified receipts"
          desc="Booked calls, verified leads and lower cost per lead for service businesses, agencies, coaches and local trades."
          chips={LEAD_CHIPS}
          cta="Explore lead gen cases"
          fan={LEAD_FAN}
        />
        <HubCard
          tone="blue"
          href="/cases/ecommerce"
          tag="Brand scaling"
          title={<>Ecom<br />and DTC</>}
          count={ECOM_CASES.length}
          countLabel="case studies"
          desc="Revenue and ROAS for eCommerce and DTC brands scaled with Meta ads, video creative and conversion funnels."
          chips={ECOM_CHIPS.map((c) => [c.label, `/cases/ecommerce?${c.query}`] as [string, string])}
          cta="Explore ecom cases"
          fan={ECOM_FAN}
        />
      </div>
    </section>
  );
}
