"use client";

import { useEffect, useRef, useState } from "react";
import { BENTO_TESTIMONIALS as T, poster, type BentoTestimonialItem as Item } from "./UFOpinions";

const Play = () => (
  <span className="ov-play" aria-hidden>
    <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current"><path d="M8 5v14l11-7z" /></svg>
  </span>
);

function Lightbox({ item, onClose }: { item: Item | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div role="dialog" aria-modal="true" className="ov-modal" onClick={onClose}>
      <button type="button" className="ov-close" onClick={onClose}>Close</button>
      <div onClick={(e) => e.stopPropagation()} className="ov-modal-in">
        <video src={item.videoUrl} poster={poster(item)} controls autoPlay playsInline />
        <p><b>{item.name}</b> · {item.role}</p>
      </div>
    </div>
  );
}

function Head({ light }: { light?: boolean }) {
  return (
    <div className="max-w-[740px]">
      <p className="uf-eyebrow tracking-[0.16em] text-[#1254EC]" style={light ? undefined : { color: "#5B8CFF" }}>Client results</p>
      <h2 className={`mt-4 font-sans text-[clamp(32px,5vw,54px)] font-extrabold leading-[1.05] tracking-[-0.03em] ${light ? "text-[#070B1E]" : "text-white"}`}>
        Enough from us. <span className={light ? "text-[#1254EC]" : "text-[#5B8CFF]"}>In their own words.</span>
      </h2>
    </div>
  );
}

/** Option B: bento grid of still frames, the result is the headline of each tile. */
export function OpinionsBento() {
  const [open, setOpen] = useState<Item | null>(null);
  const span = ["ov-b-tall", "", "ov-b-tall", "", "", ""];
  return (
    <section className="uf-dark relative bg-[#020926] py-[12vh] text-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10 lg:px-12">
        <Head />
        <div className="ov-b">
          {T.map((t, i) => (
            <button key={t.id} type="button" onClick={() => setOpen(t)} className={`ov-b-tile ${span[i]}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={poster(t)} alt="" loading="lazy" />
              <span className="ov-b-shade" />
              <span className="ov-b-top"><Play /><em>{t.length}</em></span>
              <span className="ov-b-text">
                <strong>{t.badge}</strong>
                <span>{t.name} · {t.role}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/** Option C: one row of tall cards that slides sideways. */
export function OpinionsReel() {
  const [open, setOpen] = useState<Item | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const move = (d: number) => rail.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <section className="uf-dark relative overflow-hidden bg-[#020926] py-[12vh] text-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="flex items-end justify-between gap-6">
          <Head />
          <div className="hidden shrink-0 gap-2 md:flex">
            <button type="button" aria-label="Previous" onClick={() => move(-1)} className="ov-arrow">←</button>
            <button type="button" aria-label="Next" onClick={() => move(1)} className="ov-arrow">→</button>
          </div>
        </div>
      </div>
      <div ref={rail} className="ov-c">
        {T.map((t, i) => (
          <button key={t.id} type="button" onClick={() => setOpen(t)} className="ov-c-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster(t)} alt="" loading="lazy" />
            <span className="ov-b-shade" />
            <span className="ov-c-num">0{i + 1}</span>
            <span className="ov-c-text">
              <strong>{t.badge}</strong>
              <span className="ov-c-line">{t.headline}</span>
              <span className="ov-c-who"><Play /><span><b>{t.name}</b>{t.role}</span></span>
            </span>
          </button>
        ))}
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/** Option D: light section, six equal cards with the video frame on top. */
export function OpinionsCards() {
  const [open, setOpen] = useState<Item | null>(null);
  return (
    <section className="relative bg-[#F4F7FF] py-[12vh]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10 lg:px-12">
        <Head light />
        <div className="ov-d">
          {T.map((t) => (
            <button key={t.id} type="button" onClick={() => setOpen(t)} className="ov-d-card">
              <span className="ov-d-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster(t)} alt="" aria-hidden className="ov-d-blur" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster(t)} alt="" loading="lazy" className="ov-d-img" />
                <Play />
                <em>{t.length}</em>
              </span>
              <span className="ov-d-body">
                <strong>{t.badge}</strong>
                <span className="ov-d-line">{t.headline}</span>
                <span className="ov-d-who"><b>{t.name}</b> · {t.role}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
