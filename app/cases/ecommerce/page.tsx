import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import EcomCaseLibrary from "@/components/cases/EcomCaseLibrary";
import UFFooter from "@/components/uf/UFFooter";
import { ECOM_CASES as CASES, ecomHeadline, ecomHref, ecomIndexable } from "@/lib/caseSlugs";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const PATH = "/cases/ecommerce";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "eCommerce and DTC Case Studies: 123 Brand Results | MDF™",
  description:
    "123 eCommerce and DTC brand results from client ad accounts: apparel, supplements, beauty, fitness and dropshipping stores, with videos and breakdowns.",
});

export default function EcommerceCasesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/cases" },
    { name: "eCommerce and DTC", path: PATH },
  ];
  return (
    <main className="min-h-screen bg-[#F4F7FC] text-[#070B1E]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "eCommerce and DTC case studies",
          url: absoluteUrl(PATH),
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          numberOfItems: CASES.length,
        }}
      />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="mdf-case-hub inv inv-hero !min-h-0 !pb-14 !pt-28">
        <nav aria-label="Breadcrumb" className="mx-auto mb-6 max-w-[1280px] font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
          <Link href="/" className="hover:text-[#1254EC]">Home</Link> <span className="text-slate-400">/</span>{" "}
          <Link href="/cases" className="hover:text-[#1254EC]">Case Studies</Link> <span className="text-slate-400">/</span>{" "}
          <span className="text-slate-700">eCommerce and DTC</span>
        </nav>
        <div className="mdf-case-header">
          <div className="mdf-case-tag">
            <span className="inline-block h-2 w-2 rounded-full bg-[#1254EC]" />
            {CASES.length} eCommerce and DTC results
          </div>
          <h1 className="mdf-case-title">
            eCommerce and DTC <span className="it">Case Studies.</span>
          </h1>
          <p className="mdf-case-desc">
            Results from apparel, supplement, beauty, fitness and dropshipping brands. Filter by niche, search by revenue or
            keyword, and open any case for its own page with the video or screenshot and the full story.
          </p>
        </div>
      </section>
      <EcomCaseLibrary />
      <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8">
        <details className="rounded-2xl border border-[#070B1E]/10 bg-white p-5 sm:p-7">
          <summary className="cursor-pointer text-[15px] font-semibold text-[#070B1E]">
            Browse every eCommerce case study by title
          </summary>
          <ul className="mt-5 grid gap-x-8 gap-y-2 text-[14px] leading-snug sm:grid-cols-2 lg:grid-cols-3">
            {CASES.filter(ecomIndexable).map((c) => (
              <li key={c.id}>
                <Link href={ecomHref(c)} className="text-slate-700 hover:text-[#1254EC] hover:underline">
                  {ecomHeadline(c)}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </section>
      <UFFooter />
    </main>
  );
}
