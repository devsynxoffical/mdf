"use client";

import type { ReactNode } from "react";
import ContourBG from "@/components/uf/ContourBG";

type Props = {
  title: string;
  eyebrow: string;
  updated?: string;
  children: ReactNode;
};

export default function LegalPage({ title, eyebrow, updated = "September 1, 2026", children }: Props) {
  return (
    <div className="bg-white text-[#070B1E]">
      <section className="relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#F4F7FC] to-white" />
        <ContourBG tone="light" />
        <div className="relative mx-auto max-w-[820px] px-4 sm:px-6 md:px-14">
          <p className="uf-eyebrow text-cobalt">{eyebrow}</p>
          <h1 className="mt-5 font-sans text-[clamp(32px,4.5vw,56px)] font-extrabold leading-[1.08] tracking-tight text-[#070B1E]">
            {title}
          </h1>
          <p className="mt-4 font-sans text-[13px] text-slate-500">Last updated {updated}</p>
          <div className="legal-prose mt-12 space-y-6 font-sans text-[16px] leading-[1.75] text-[#334155] [&_h2]:mt-10 [&_h2]:font-sans [&_h2]:text-[20px] [&_h2]:font-bold [&_h2]:text-[#070B1E] [&_a]:font-semibold [&_a]:text-[#1254EC] [&_a]:underline [&_a]:decoration-[#1254EC]/40 [&_a]:underline-offset-[3px] [&_a:hover]:decoration-[#1254EC] [&_strong]:text-[#070B1E]">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
