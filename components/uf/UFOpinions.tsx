"use client";

import { useEffect, useRef, useState } from "react";
import ContourBG from "./ContourBG";
import Reveal from "./Reveal";

interface BentoTestimonialItem {
  id: string;
  name: string;
  role: string;
  headline: string;
  subdetail?: string;
  videoUrl: string;
  badge: string;
  gridClass: string;
  isSquare?: boolean;
}

const TALL = "min-h-[460px] lg:row-span-2 lg:min-h-0";
const WIDE = "aspect-video lg:aspect-auto";

const BENTO_TESTIMONIALS: BentoTestimonialItem[] = [
  { id: "mohanded-smma", name: "Mohanded", role: "Marketing agency, Germany", headline: "Massive ROAS Growth Across eCommerce, Skincare, Supplements & More", videoUrl: "/testimonials/portrait-1.mp4", badge: "Massive ROAS scale", gridClass: TALL },
  { id: "giulia-mva", name: "Giulia", role: "MVA marketing agency founder", headline: "From 1 Lead in 3 Months to 2 Verified MVA Leads in Under 24 Hours", videoUrl: "/testimonials/landscape-3.mp4", badge: "2 leads in 24h", gridClass: WIDE },
  { id: "edgar-portrait", name: "Edgar", role: "Agency owner", headline: "Landed a $4,500 High-Ticket Client at Just $7 Per Lead", videoUrl: "/testimonials/portrait-2.mp4", badge: "$4,500 retainer won", gridClass: TALL },
  { id: "marie-grace-berg", name: "Marie Grace Berg", role: "High-ticket coach", headline: "From Zero Results to 2,000+ Online Summit Registrations", videoUrl: "/testimonials/landscape-1.mp4", badge: "2,000+ registrations", gridClass: WIDE },
  { id: "edgar-jeremi-square", name: "Edgar and Jeremi", role: "Funnel agency co-founders", headline: "Winning High-Ticket Clients While Generating Incredible Results for Their Clients Too", videoUrl: "/testimonials/square-1.mp4", badge: "1:1 live case", isSquare: true, gridClass: "aspect-square" },
  { id: "muhammad-ghattas", name: "Muhammad Ghattas", role: "Roofing marketing agency", headline: "Cut CPL by 50% & Getting Amazing Results for His Roofing Clients", videoUrl: "/testimonials/landscape-2.mp4", badge: "50% lower CPL", gridClass: "aspect-video md:col-span-2 lg:aspect-auto" },
];

function BentoVideoCard({
  item,
  onExpand,
}: {
  item: BentoTestimonialItem;
  onExpand: (item: BentoTestimonialItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
          setIsPlaying(true);
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      setIsMuted((prev) => !prev);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-[24px] bg-black ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1 hover:ring-[#5B8CFF]/60 hover:shadow-[0_24px_60px_-20px_rgba(18,84,236,0.6)] ${item.gridClass}`}
    >
      {/* Video element covering the bento tile */}
      <div
        className="absolute inset-0 cursor-pointer overflow-hidden bg-black"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={item.videoUrl}
          playsInline
          loop
          muted={isMuted}
          preload="none"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        {/* Result badge */}
        <span className="pointer-events-none absolute left-3.5 top-3.5 z-20 rounded-full bg-white px-3 py-1.5 font-sans text-[12px] font-extrabold tracking-tight text-[#070B1E] shadow-lg">
          {item.badge}
        </span>

        {/* Play/Pause Center Indicator */}
        {!isPlaying && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/35 backdrop-blur-[1px]">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/75 text-white shadow-2xl">
              <svg className="ml-1 h-6 w-6 fill-white" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {/* Name, role and two small controls: nothing else */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-16 sm:p-5 sm:pt-20">
          <div className="min-w-0">
            <p className="truncate font-sans text-[16px] font-extrabold tracking-tight text-white">{item.name}</p>
            <p className="truncate font-sans text-[12.5px] font-medium text-white/70">{item.role}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={toggleSound} aria-label={isMuted ? "Unmute audio" : "Mute audio"} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white hover:text-[#070B1E]">
              {isMuted ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM16 9.5l5 5m0-5l-5 5" />
                </svg>
              ) : (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpand(item);
              }}
              aria-label="Expand video"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white hover:text-[#070B1E]"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </button>
          </div>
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
      className="uf-dark relative overflow-hidden bg-[#020926] py-[14vh] text-white select-none"
    >
      <ContourBG tone="dark" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(18,84,236,0.18),transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(18,84,236,0.12),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="max-w-[740px]">
          <p className="uf-eyebrow tracking-[0.16em] text-[#5B8CFF]">
            Client results
          </p>
          <h2 className="mt-4">
            <Reveal as="span">
              <span className="block font-sans text-[clamp(34px,5.2vw,56px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
                Enough from us.
              </span>
            </Reveal>
            <Reveal as="span" delay={80}>
              <span className="mt-1 block font-sans text-[clamp(34px,5.2vw,56px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#5B8CFF]">
                In their own words.
              </span>
            </Reveal>
          </h2>
        </div>

        {/* Dynamic Bento Box Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[300px_300px_auto] lg:gap-5">
          {BENTO_TESTIMONIALS.map((item) => (
            <BentoVideoCard
              key={item.id}
              item={item}
              onExpand={(vid) => setActiveVideo(vid)}
            />
          ))}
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
