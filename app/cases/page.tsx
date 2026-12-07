import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import Link from "next/link";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CASE_STUDIES } from "@/lib/cases";
import MDFCaseStudiesHub from "@/components/cases/MDFCaseStudiesHub";
import UFFooter from "@/components/uf/UFFooter";

export const metadata: Metadata = pageMetadata({
  path: "/cases",
  title: "Sales Funnel Case Studies: Real Client Results | MDF™",
  description:
    "Sales funnel case studies from client accounts: $1.52M for one offer in 19 months and 13,630 low ticket sales at 3.32 ROAS for a coaching offer.",
});

export default function CasesPage() {
  return (
    <main className="min-h-screen bg-white text-[#070B1E] pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Case Studies",
          url: absoluteUrl("/cases"),
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          hasPart: CASE_STUDIES.map((c) => ({ "@type": "Article", headline: c.title, url: absoluteUrl(`/cases/${c.slug}`) })),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Case Studies", path: "/cases" }])} />
      <MDFCaseStudiesHub standalone />

      {/* Full case-study breakdowns */}
      <section className="inv bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-20 sm:px-6 md:px-14 md:py-24">
        <p className="uf-eyebrow text-[#1254EC]">Full case studies</p>
        <h2 className="mt-4 font-sans text-[clamp(26px,3.4vw,40px)] font-extrabold tracking-tight text-[#070B1E]">
          How the results were built
        </h2>
        <p className="mt-4 max-w-[62ch] font-sans text-[15.5px] leading-[1.75] text-slate-600">
          Each breakdown walks through the starting point, the funnel and follow-up we installed, and the numbers that
          followed, so you can see exactly what changed, not just the headline figure.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {CASE_STUDIES.map((c) => (
            <Link
              key={c.slug}
              href={`/cases/${c.slug}`}
              className="group block rounded-[24px] border border-slate-200 bg-[#F8FAFC] p-7 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)] transition hover:-translate-y-0.5 hover:border-[#1254EC40] hover:bg-white hover:shadow-[0_2px_4px_rgba(15,23,42,.05),0_16px_36px_rgba(15,23,42,.1)]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1254EC]">{c.niche}</span>
              <span className="mt-3 block font-sans text-[21px] font-bold leading-snug text-[#070B1E]">{c.title}</span>
              <span className="mt-3 block font-sans text-[14.5px] leading-relaxed text-slate-600">{c.summary}</span>
              <span className="mt-5 flex flex-wrap gap-2">
                {c.metrics.slice(0, 3).map((m) => (
                  <span key={m.label} className="rounded-full border border-slate-200 bg-white px-3 py-1 font-sans text-[12px] text-slate-600">
                    <b className="text-[#070B1E]">{m.value}</b> {m.label}
                  </span>
                ))}
              </span>
              <span className="mt-5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#1254EC] group-hover:text-[#0B3BB3]">
                Read the breakdown ↗
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 font-sans text-[14.5px] text-slate-600">
          Want the raw numbers? See the{" "}
          <Link href="/work-proof" className="text-[#1254EC] underline underline-offset-2">
            verified ad-account and CRM receipts
          </Link>{" "}
          or the{" "}
          <Link href="/services" className="text-[#1254EC] underline underline-offset-2">
            services behind these results
          </Link>
          .
        </p>
        </div>
      </section>
      <UFFooter />
    </main>
  );
}
