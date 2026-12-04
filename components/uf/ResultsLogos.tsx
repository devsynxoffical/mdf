"use client";
import { dims } from "@/lib/imgDims";
import ClientOnly from "@/components/ClientOnly";

const CLIENT_LOGOS_A = [
  "/logos/cropped/logo-01.png",
  "/logos/cropped/logo-02.png",
  "/logos/cropped/logo-03.png",
  "/logos/cropped/logo-04.png",
  "/logos/cropped/logo-05.png",
  "/logos/cropped/logo-06.png",
  "/logos/cropped/logo-07.png",
  "/logos/cropped/logo-08.png",
  "/logos/cropped/logo-10.png",
  "/logos/cropped/logo-11.png",
];

const CLIENT_LOGOS_B = [
  "/logos/cropped/logo-12.png",
  "/logos/cropped/logo-13.png",
  "/logos/cropped/logo-15.png",
  "/logos/cropped/logo-16.png",
  "/logos/cropped/logo-17.png",
  "/logos/cropped/logo-18.png",
  "/logos/cropped/logo-19.png",
  "/logos/cropped/logo-20.png",
  "/logos/cropped/logo-21.png",
  "/logos/cropped/logo-22.png",
];

export const FEATURED_RESULTS = [
  { value: "13,630", label: "LTO Sales", sub: "Coaching case" },
  { value: "$847K", label: "Revenue", sub: "From $255K spend" },
  { value: "3.32", label: "ROAS", sub: "Predictable scale" },
  { value: "300+", label: "Clients", sub: "Trusted globally" },
];

type Tone = "cobalt" | "dark" | "light";

type Props = {
  tone?: Tone;
  /** Hide the results strip (logos only) */
  logosOnly?: boolean;
  /** Hide logo marquees (results only) */
  resultsOnly?: boolean;
  /** Marquees span full viewport width (edge to edge) */
  fullWidthMarquee?: boolean;
  className?: string;
  showCaseLink?: boolean;
};

/**
 * Shared results metrics + dual logo marquees, used on home + subpages.
 */
export default function ResultsLogos({
  tone = "cobalt",
  logosOnly = false,
  resultsOnly = false,
  fullWidthMarquee = false,
  className = "",
  showCaseLink = true,
}: Props) {
  const isLight = tone === "light";
  const fadeFrom =
    tone === "light" ? "from-[#F3F7FD]" : tone === "dark" ? "from-[#020926]" : "from-[#1254EC]";

  const rule = isLight ? "bg-blue-200/80" : "bg-white/20";
  const title = isLight
    ? "font-serif font-semibold text-[14px] sm:text-[17px] tracking-wide text-slate-600 text-center"
    : "font-serif font-semibold text-[14px] sm:text-[17px] tracking-wide text-blue-100 text-center";
  const cellBg = isLight
    ? "bg-white group-hover:bg-blue-50"
    : tone === "dark"
      ? "bg-white/[0.04] group-hover:bg-white/[0.07]"
      : "bg-[#0B3BB3]/55 group-hover:bg-[#0B3BB3]/75";
  const border = isLight ? "border-blue-200 bg-blue-100/40" : "border-white/20 bg-white/15";
  const valueCls = isLight ? "text-[#070B1E]" : "text-white";
  const labelCls = isLight ? "text-cobalt" : "text-sky";
  const subCls = isLight ? "text-slate-500" : "text-blue-100/70";
  const logoFilter = isLight
    ? "opacity-70 brightness-0 transition hover:opacity-100"
    : "opacity-[0.88] brightness-0 invert transition hover:opacity-100";

  return (
    <div className={fullWidthMarquee ? className : `mx-auto max-w-[1180px] ${className}`}>
      {!logosOnly && (
        <>
          <div className="flex items-center justify-center gap-3 sm:gap-6">
            <span className={`hidden h-px flex-1 sm:block ${rule}`} />
            <span className={`${title} max-w-[18ch] sm:max-w-none sm:whitespace-nowrap`}>
              Results that made the system famous
            </span>
            <span className={`hidden h-px flex-1 sm:block ${rule}`} />
          </div>

          <a
            href="/cases/coaching-lto"
            className={`group mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:mt-10 sm:rounded-[24px] sm:grid-cols-4 ${border}`}
          >
            {FEATURED_RESULTS.map((r) => (
              <div
                key={r.label}
                className={`px-3 py-5 text-center backdrop-blur-md transition duration-300 sm:px-5 sm:py-8 ${cellBg}`}
              >
                <p
                  className={`font-serif font-extrabold text-[clamp(24px,7vw,42px)] leading-none tracking-tight ${valueCls}`}
                >
                  {r.value}
                </p>
                <p
                  className={`mt-2 font-sans text-[10px] font-bold uppercase tracking-[0.12em] sm:mt-3 sm:text-[11px] sm:tracking-[0.14em] ${labelCls}`}
                >
                  {r.label}
                </p>
                <p className={`mt-1 font-sans text-[11px] sm:text-[12px] ${subCls}`}>{r.sub}</p>
              </div>
            ))}
          </a>

          {showCaseLink && (
            <p className={`mt-4 px-2 text-center font-sans text-[11px] leading-relaxed sm:text-[12px] ${subCls}`}>
              <a href="/cases/coaching-lto" className={`font-semibold ${labelCls} hover:underline`}>
                Watch the coaching LTO case VSL
              </a>
              <span className="mx-2 hidden opacity-40 sm:inline">·</span>
              <span className="mt-1 block sm:mt-0 sm:inline">
                $255,130 spent → $847,307 collected
              </span>
            </p>
          )}
        </>
      )}

      {!resultsOnly && (
        <div className={logosOnly ? "" : "mt-16"}>
          <div
            className={
              fullWidthMarquee
                ? "mx-auto flex max-w-[1180px] items-center justify-center gap-3 px-4 sm:gap-6 sm:px-6"
                : "flex items-center justify-center gap-3 sm:gap-6"
            }
          >
            <span className={`hidden h-px flex-1 sm:block ${rule}`} />
            <span className={`${title} max-w-[16ch] sm:max-w-none sm:whitespace-nowrap`}>
              Trusted by 300+ global clients
            </span>
            <span className={`hidden h-px flex-1 sm:block ${rule}`} />
          </div>

          <div
            className={`relative mt-10 ${
              fullWidthMarquee ? "w-full" : ""
            }`}
          >
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r sm:w-16 ${fadeFrom} to-transparent`}
            />
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l sm:w-16 ${fadeFrom} to-transparent`}
            />

            <LogoRow logos={CLIENT_LOGOS_A} direction="left" duration="48s" filter={logoFilter} />
            <div className="mt-4">
              <LogoRow
                logos={CLIENT_LOGOS_B}
                direction="right"
                duration="56s"
                filter={logoFilter}
                offset={11}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LogoRow({
  logos,
  direction,
  duration,
  filter,
  offset = 1,
}: {
  logos: string[];
  direction: "left" | "right";
  duration: string;
  filter: string;
  offset?: number;
}) {
  const track = direction === "left" ? "marquee-track-left" : "marquee-track-right";
  return (
    <div className="marquee-row overflow-hidden py-2">
      <div className={`${track} flex w-max items-center`} style={{ ["--marquee-duration" as string]: duration }}>
        {[0, 1].map((copy) => {
          const row = (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-8 pr-8 sm:gap-16 sm:pr-16 md:gap-20 md:pr-20"
            aria-hidden={copy === 1 || undefined}
          >
            {logos.map((src, i) => (
              <div
                key={`${copy}-${src}`}
                className="flex h-9 shrink-0 items-center justify-center sm:h-12 md:h-14"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${src}?v=5`} {...dims(`${src}?v=5`)}
                  alt={`Client logo ${offset + i}`}
                  className={`h-full w-auto max-w-[7.5rem] object-contain sm:max-w-[11rem] ${filter}`}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
          );
          return copy === 0 ? row : <ClientOnly key={copy}>{row}</ClientOnly>;
        })}
      </div>
    </div>
  );
}
