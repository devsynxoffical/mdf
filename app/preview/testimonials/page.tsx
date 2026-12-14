import type { Metadata } from "next";
import UFOpinions from "@/components/uf/UFOpinions";
import { OpinionsBento, OpinionsReel, OpinionsCards } from "@/components/uf/OpinionVariants";

export const metadata: Metadata = {
  title: "Testimonials section: design options",
  robots: { index: false, follow: false },
};

const Label = ({ k, name, note }: { k: string; name: string; note: string }) => (
  <div id={`option-${k.toLowerCase()}`} className="ov-label">
    <span>Option {k}</span>
    <b>{name}</b>
    <i>{note}</i>
  </div>
);

export default function Page() {
  return (
    <main className="bg-[#020926] pt-24">
      <div className="mx-auto max-w-[1280px] px-4 pb-10 sm:px-6 md:px-10 lg:px-12">
        <h1 className="font-sans text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-0.03em] text-white">Testimonials section: 4 design options</h1>
        <p className="mt-3 max-w-[640px] font-sans text-[16px] leading-[1.6] text-white/65">The same six client videos in four layouts. Tell us the letter you prefer and we will put it on the site.</p>
        <p className="mt-5 flex flex-wrap gap-2">
          {["A", "B", "C", "D"].map((k) => (
            <a key={k} href={`#option-${k.toLowerCase()}`} className="rounded-full border border-white/20 px-4 py-2 font-sans text-[13px] font-bold text-white hover:bg-white hover:text-[#070B1E]">Option {k}</a>
          ))}
        </p>
      </div>
      <Label k="A" name="Stage player" note="One large player with a list of six stories. Live on the site now." />
      <UFOpinions />
      <Label k="B" name="Bento grid" note="Six tiles of different sizes. The result is the headline. Click to watch." />
      <OpinionsBento />
      <Label k="C" name="Sliding reel" note="Tall cards in one row that slide sideways." />
      <OpinionsReel />
      <Label k="D" name="Light cards" note="White section with six equal cards." />
      <OpinionsCards />
    </main>
  );
}
