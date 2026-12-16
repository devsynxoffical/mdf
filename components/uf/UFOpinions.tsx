"use client";

import { dims } from "@/lib/imgDims";
import { useEffect, useRef, useState } from "react";
import ContourBG from "./ContourBG";
import Reveal from "./Reveal";

export interface BentoTestimonialItem {
  id: string;
  name: string;
  role: string;
  headline: string;
  videoUrl: string;
  badge: string;
  length: string;
}

export const BENTO_TESTIMONIALS: BentoTestimonialItem[] = [
  { id: "mohanded-smma", name: "Mohanded", role: "Marketing agency, Germany", headline: "Massive ROAS growth across eCommerce, skincare, supplements and more", videoUrl: "/testimonials/portrait-1.mp4", badge: "Massive ROAS scale", length: "1:22" },
  { id: "giulia-mva", name: "Giulia", role: "MVA marketing agency founder", headline: "From 1 lead in 3 months to 2 verified MVA leads in under 24 hours", videoUrl: "/testimonials/landscape-3.mp4", badge: "2 leads in 24h", length: "0:18" },
  { id: "edgar-portrait", name: "Edgar", role: "Agency owner", headline: "Landed a $4,500 high-ticket client at just $7 per lead", videoUrl: "/testimonials/portrait-2.mp4", badge: "$4,500 retainer won", length: "1:56" },
  { id: "marie-grace-berg", name: "Marie Grace Berg", role: "High-ticket coach", headline: "From zero results to 2,000+ online summit registrations", videoUrl: "/testimonials/landscape-1.mp4", badge: "2,000+ registrations", length: "3:37" },
  { id: "edgar-jeremi-square", name: "Edgar and Jeremi", role: "Funnel agency co-founders", headline: "Winning high-ticket clients while getting results for their own clients too", videoUrl: "/testimonials/square-1.mp4", badge: "1:1 live case", length: "2:58" },
  { id: "muhammad-ghattas", name: "Muhammad Ghattas", role: "Roofing marketing agency", headline: "Cut cost per lead by 50% for his roofing clients", videoUrl: "/testimonials/landscape-2.mp4", badge: "50% lower CPL", length: "2:09" },
];

export const poster = (t: BentoTestimonialItem) => `${t.videoUrl}.jpg`;

function Stage({
  item,
  onEnded,
  onProgress,
  onExpand,
}: {
  item: BentoTestimonialItem;
  onEnded: () => void;
  onProgress: (v: number) => void;
  onExpand: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  // Play only while the stage is on screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        const v = videoRef.current;
        if (!v) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // New testimonial picked: start it if the stage is visible.
  useEffect(() => {
    onProgress(0);
    const v = videoRef.current;
    if (v && inView.current) v.play().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const withSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  return (
    <div ref={wrapRef} className="op-stage">
      <div className="op-screen" onClick={toggle}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster(item)} alt="" aria-hidden className="op-backdrop" loading="lazy" decoding="async" />
        <video
          key={item.id}
          ref={videoRef}
          src={item.videoUrl}
          poster={poster(item)}
          playsInline
          muted={muted}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={onEnded}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) onProgress(v.currentTime / v.duration);
          }}
          className="op-video"
        />
        {!playing && (
          <span className="op-play" aria-hidden>
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current"><path d="M8 5v14l11-7z" /></svg>
          </span>
        )}
      </div>

      <div className="op-caption">
        <div className="min-w-0">
          <span className="op-badge">{item.badge}</span>
          <p className="op-headline">{item.headline}</p>
          <p className="op-who">
            <b>{item.name}</b>
            <span>{item.role}</span>
          </p>
        </div>
        <div className="op-actions">
          <button type="button" onClick={withSound} className="op-sound">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {muted ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM16 9.5l5 5m0-5l-5 5" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              )}
            </svg>
            {muted ? "Play with sound" : "Mute"}
          </button>
          <button type="button" onClick={onExpand} aria-label="Open full screen" className="op-expand">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * ( 05 ) Testimonials Section, High-Ticket Bento Grid Layout
 */
export default function UFOpinions() {
  const [activeVideo, setActiveVideo] = useState<BentoTestimonialItem | null>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const current = BENTO_TESTIMONIALS[index];

  useEffect(() => {
    if (!activeVideo) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeVideo]);

  return (
    <section
      id="opinions"
      className="op-light relative overflow-hidden bg-[#F4F7FF] py-[14vh] text-[#070B1E] select-none"
    >
      <ContourBG tone="light" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(18,84,236,0.10),transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(18,84,236,0.07),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="max-w-[740px]">
          <p className="uf-eyebrow tracking-[0.16em] text-[#1254EC]">
            Client results
          </p>
          <h2 className="mt-4">
            <Reveal as="span">
              <span className="block font-sans text-[clamp(34px,5.2vw,56px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#070B1E]">
                Enough from us.
              </span>
            </Reveal>
            <Reveal as="span" delay={80}>
              <span className="mt-1 block font-sans text-[clamp(34px,5.2vw,56px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#1254EC]">
                In their own words.
              </span>
            </Reveal>
          </h2>
        </div>

        {/* One player, six stories */}
        <div className="op-grid">
          <Stage
            item={current}
            onEnded={() => setIndex((i) => (i + 1) % BENTO_TESTIMONIALS.length)}
            onProgress={setProgress}
            onExpand={() => setActiveVideo(current)}
          />

          <ol className="op-list">
            {BENTO_TESTIMONIALS.map((t, i) => {
              const on = i === index;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={on ? "true" : undefined}
                    className={`op-row${on ? " is-on" : ""}`}
                  >
                    <span className="op-thumb">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={poster(t)} {...dims(poster(t))} alt={`${t.name} video testimonial`} loading="lazy" decoding="async" />
                    </span>
                    <span className="op-row-text">
                      <span className="op-row-result">{t.badge}</span>
                      <span className="op-row-name">{t.name} · {t.role}</span>
                    </span>
                    <span className="op-row-len">{on ? "Playing" : t.length}</span>
                    {on && <span className="op-row-bar" style={{ transform: `scaleX(${progress})` }} />}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Fullscreen Video Modal Lightbox */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-2xl"
          onClick={() => setActiveVideo(null)}
        >
          <div className="absolute top-5 right-5 z-30">
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="rounded-full bg-white/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20 transition"
            >
              Close ✕
            </button>
          </div>

          <div
            className="relative flex flex-col max-h-[90vh] max-w-[90vw] items-center justify-center overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              key={activeVideo.id}
              src={activeVideo.videoUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
            />
            <div className="mt-3 text-center">
              <h3 className="text-lg font-bold text-white">
                {activeVideo.name} · <span className="text-[#9DB7FF] font-normal">{activeVideo.role}</span>
              </h3>
              <p className="text-sm text-slate-300 mt-0.5">
                "{activeVideo.headline}"
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
