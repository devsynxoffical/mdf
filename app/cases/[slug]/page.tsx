import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/cases/CaseStudyView";
import UFFooter from "@/components/uf/UFFooter";
import { CASE_STUDIES, getCaseBySlug } from "@/lib/cases";
import JsonLd from "@/components/seo/JsonLd";
import { SEO, SITE_URL, absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };

/** Search-facing titles/descriptions (the on-page headline stays as written). */
const CASE_SEO: Record<string, { title: string; description: string }> = {
  "1-52m-case-study": {
    title: "High-Ticket VSL Funnel Case Study: $1.52M in 19 Months",
    description:
      "How a VSL-led funnel and automated backend scaled one offer to $1,520,000 in 19 months: the funnel architecture, follow-up and tracking behind it.",
  },
  "coaching-lto": {
    title: "Coaching Low Ticket Funnel Case Study: 13,630 Sales",
    description:
      "How we rebuilt a coaching client's backend and tracking and turned chaotic ad spend into 13,630 low-ticket sales, $847,307 in revenue and 3.32 ROAS.",
  },
};

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const study = getCaseBySlug(params.slug);
  if (!study) return { title: "Case Study, Million Dollar Funnel™" };
  const seo = CASE_SEO[study.slug];
  return pageMetadata({
    path: `/cases/${study.slug}`,
    title: seo?.title ?? `${study.title}, Million Dollar Funnel™`,
    description: seo?.description ?? study.summary,
  });
}

/** Case-specific answer box, results and FAQs (SEO plan, 23 Dec 2026). Figures come from the case receipt. */
const CASE_EXTRA: Record<
  string,
  { answerQ: string; answer: string; rows: [string, string][]; links: { href: string; label: string }[]; faq: { q: string; a: string }[] }
> = {
  "coaching-lto": {
    answerQ: "What did this low-ticket coaching funnel achieve?",
    answer:
      "A coaching client was chasing high-ticket sales with a funnel that could not sell his low-ticket offer reliably. We rebuilt the funnel, fixed the tracking and added automated follow-up. From $255,130 in ad spend, the funnel collected $847,307 across 13,630 low-ticket sales, a 3.32 return on ad spend.",
    rows: [
      ["Low-ticket sales", "13,630"],
      ["Revenue collected", "$847,307"],
      ["Ad spend", "$255,130"],
      ["Return on ad spend", "3.32"],
      ["Ad cost per sale", "about $18.72"],
      ["Average revenue per sale", "about $62.16"],
    ],
    links: [
      { href: "/services/low-ticket-funnels", label: "Low-ticket funnels, done for you" },
      { href: "/services/sales-funnels-for-coaches", label: "Sales funnels for coaches" },
      { href: "/cases/1-52m-case-study", label: "High-ticket VSL case: $1.52M in 19 months" },
    ],
    faq: [
      {
        q: "What results did this coaching funnel get?",
        a: "13,630 low-ticket sales and $847,307 in revenue from $255,130 in ad spend, a 3.32 return on ad spend. That works out to about $18.72 of ad spend per sale and about $62.16 of revenue per sale.",
      },
      {
        q: "Why fix the low-ticket offer before selling high-ticket?",
        a: "The client could not scale to higher-ticket clients while his funnel could not sell the low-ticket offer reliably. A low-ticket funnel that sells consistently brings in a steady stream of buyers and helps pay for the ads that find them.",
      },
      {
        q: "What did we change in the funnel?",
        a: "We rebuilt the funnel from the ground up, put clear tracking in place so every sale was attributed to its campaign, and added automated follow-up so buyers who did not finish the first time were brought back.",
      },
      {
        q: "Can you build a funnel like this for my coaching offer?",
        a: "Yes. We build low-ticket and coaching funnels in your own accounts: offer, pages, checkout, tracking and follow-up. Book a 15 to 20 minute strategy call and we will tell you plainly whether your offer is a fit.",
      },
    ],
  },
};

function CaseExtra({ x }: { x: (typeof CASE_EXTRA)[string] }) {
  return (
    <section className="border-t border-slate-200 bg-white py-16 md:py-20 text-[#070B1E]" aria-labelledby="case-answer-h">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 md:px-12 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1254EC]">Results at a glance</p>
          <h2 id="case-answer-h" className="mt-3 font-sans text-[clamp(26px,3vw,38px)] font-extrabold leading-tight tracking-tight">{x.answerQ}</h2>
          <p className="mt-4 max-w-[62ch] font-sans text-[17px] leading-relaxed text-slate-700">{x.answer}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/book" className="mdf-cta-btn">Book a strategy call <span aria-hidden>↗</span></a>
            <a href={x.links[0].href} className="mdf-ghost-btn">{x.links[0].label}</a>
          </div>
          <h3 className="mt-10 font-sans text-[20px] font-extrabold">Questions about this case</h3>
          <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {x.faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-sans text-[16px] font-bold">{f.q}</summary>
                <p className="mt-2 font-sans text-[15.5px] leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="self-start rounded-[20px] border border-slate-200 border-t-[3px] border-t-[#1254EC] p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
          <p className="font-sans text-[16px] font-bold">The numbers</p>
          <table className="mt-3 w-full font-sans text-[14.5px]">
            <tbody>
              {x.rows.map(([k, v]) => (
                <tr key={k} className="border-b border-slate-100 last:border-0">
                  <th scope="row" className="py-2 pr-3 text-left font-medium text-slate-600">{k}</th>
                  <td className="py-2 text-right font-extrabold">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 font-sans text-[13px] font-bold uppercase tracking-[0.1em] text-slate-500">Related</p>
          <ul className="mt-2 space-y-2">
            {x.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-sans text-[14.5px] font-semibold text-[#1254EC] hover:text-[#0B3BB3]">{l.label} →</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default function CaseStudyPage({ params }: Props) {
  const study = getCaseBySlug(params.slug);
  if (!study) notFound();

  const path = `/cases/${study.slug}`;
  const extra = CASE_EXTRA[study.slug];
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    about: study.niche,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(SEO.ogImage),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd data={article} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/cases" },
          { name: study.title, path },
        ])}
      />
      {extra && <JsonLd data={faqJsonLd(extra.faq)} />}
      <CaseStudyView study={study} intro={extra ? <CaseExtra x={extra} /> : undefined} />
      <UFFooter />
    </>
  );
}
