import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import { WORK_PROOF, WORK_PROOF_DETAILED, type WorkProofDetail } from "@/lib/workproof";
import { getWorkProofBySlug, workProofHref, workProofSlug } from "@/lib/caseSlugs";
import { ACTIVE_INDUSTRIES } from "@/lib/industries";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { dims } from "@/lib/imgDims";

type Props = { params: { slug: string } };

const plain = (s: string) => s.replace(/\s*·\s*/g, ", ").replace(/\s*[—–]\s*/g, ", ");
const titleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/\b(Cpl|Crm|Capi|Ppl|Roas|Vsl|Lto|Ai|B2b|Sms|Mva|Pi|Usa)\b/g, (m) => m.toUpperCase());

function detail(slug: string): WorkProofDetail | undefined {
  const item = getWorkProofBySlug(slug);
  return item && WORK_PROOF_DETAILED.find((d) => d.id === item.id);
}

/** How each kind of receipt is produced, with the service pages that cover it. */
const METHOD: Record<WorkProofDetail["tag"], { title: string; steps: string[]; links: [string, string][] }> = {
  "Meta Ads": {
    title: "How a Meta Ads campaign like this is run",
    steps: [
      "One offer and one audience per campaign, so the cost per lead can be read cleanly.",
      "Several ad sets and creatives launched side by side, then budget moved to the ad sets that bring leads at the lowest cost.",
      "Lead forms or a landing page that asks qualifying questions, so the leads that arrive can actually be called.",
      "Pixel and Conversions API tracking, so Meta optimizes for real leads and not just clicks.",
    ],
    links: [
      ["Meta Ads for Funnels", "/services/meta-ads-management"],
      ["Landing Page Design", "/services/landing-page-design"],
      ["Client Acquisition System", "/services/client-acquisition-system"],
    ],
  },
  CRM: {
    title: "How the CRM side is set up",
    steps: [
      "Every lead lands in one pipeline with its source, so revenue can be traced back to the campaign that produced it.",
      "Automatic text and email follow-up starts within minutes of the opt-in, before the lead goes cold.",
      "Stages for booked, showed and won, so the receipt shows closed deals and not only form fills.",
      "Reminders before each call to lift show-up rates.",
    ],
    links: [
      ["Marketing Automation Agency", "/services/marketing-automation-agency"],
      ["GoHighLevel Funnel Setup", "/services/gohighlevel-agency"],
      ["Missed Call Text Back", "/services/missed-call-text-back"],
    ],
  },
  Scale: {
    title: "How a funnel is scaled to this level",
    steps: [
      "The funnel is proven at a small budget first: offer, page and follow-up all have to convert before spend goes up.",
      "Budget is raised step by step on the ad sets and creatives that hold their cost per result.",
      "New creative angles are tested every week, because winning ads wear out as spend grows.",
      "Tracking is checked at every step, so the numbers in the dashboard match the money in the account.",
    ],
    links: [
      ["Done-For-You Sales Funnels", "/services/done-for-you-sales-funnels"],
      ["Webinar Funnels", "/services/webinar-funnels"],
      ["Low Ticket Funnels", "/services/low-ticket-funnels"],
    ],
  },
};

/** Industry page that matches the receipt's niche, if there is one. */
function industryFor(d: WorkProofDetail) {
  const text = `${d.niche} ${d.displayName} ${d.category}`.toLowerCase();
  const map: [RegExp, string][] = [
    [/mortgage/, "mortgage"],
    [/roof/, "roofing"],
    [/solar/, "solar"],
    [/legal|injury|\bpi\b|mva/, "personal-injury"],
    [/chiro/, "chiropractic"],
    [/pressure/, "pressure-washing"],
    [/home services|gutter/, "home-improvement"],
    [/wealth|finance|financial/, "financial-advisors"],
    [/insurance/, "insurance"],
    [/dental/, "dental"],
    [/real estate/, "real-estate"],
  ];
  const hit = map.find(([re]) => re.test(text));
  return hit ? ACTIVE_INDUSTRIES.find((i) => i.slug === hit[1]) : undefined;
}

export function generateStaticParams() {
  return WORK_PROOF.map((w) => ({ slug: workProofSlug(w) }));
}

export function generateMetadata({ params }: Props): Metadata {
  const d = detail(params.slug);
  if (!d) return { title: "Work Proof | MDF™" };
  const title = `${d.displayName}: ${plain(d.metric)} ${plain(d.metricLabel)} | MDF™`;
  const description = `${plain(d.headline)} ${plain(d.body)}`.slice(0, 158).replace(/\s+\S*$/, "") + ".";
  return pageMetadata({ path: workProofHref(d), title, description });
}

export default function WorkProofCasePage({ params }: Props) {
  const d = detail(params.slug);
  if (!d) notFound();

  const path = workProofHref(d);
  const index = WORK_PROOF_DETAILED.findIndex((w) => w.id === d.id);
  const prev = WORK_PROOF_DETAILED[(index - 1 + WORK_PROOF_DETAILED.length) % WORK_PROOF_DETAILED.length];
  const next = WORK_PROOF_DETAILED[(index + 1) % WORK_PROOF_DETAILED.length];
  const related = WORK_PROOF_DETAILED.filter((w) => w.tag === d.tag && w.id !== d.id).slice(0, 3);
  const method = METHOD[d.tag];
  const industry = industryFor(d);
  const name = `${d.displayName}: ${plain(d.metric)} ${plain(d.metricLabel)}`;

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#070B1E]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: name,
          description: plain(d.headline),
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          image: absoluteUrl(d.src),
          about: d.niche,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work Proof", path: "/work-proof" },
          { name: d.displayName, path },
        ])}
      />

      <article className="mx-auto max-w-[1180px] px-4 pb-20 sm:px-6">
        <div className="inv inv-hero inv-bleed pb-14 pt-28 md:pb-16 md:pt-32">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
          <Link href="/" className="hover:text-[#1254EC]">Home</Link> <span className="text-slate-400">/</span>{" "}
          <Link href="/work-proof" className="hover:text-[#1254EC]">Work Proof</Link> <span className="text-slate-400">/</span>{" "}
          <span className="text-slate-700">{d.displayName}</span>
        </nav>

        <header className="max-w-[860px]">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#EEF4FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1254EC]">
              {d.tag}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{plain(d.category)}</span>
          </div>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-[#1254EC]">{d.displayName} case study</p>
          <h1 className="mt-3 font-display text-[clamp(30px,4.6vw,54px)] font-extrabold leading-[1.05] tracking-tight text-[#070B1E]">
            {plain(d.headline)}
          </h1>
          <p className="mt-5 max-w-[68ch] text-[17px] leading-relaxed text-slate-600">{plain(d.body)}</p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <figure className="overflow-hidden rounded-[22px] border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={d.src}
              {...dims(d.src)}
              alt={`${d.niche} receipt: ${plain(d.metric)} ${plain(d.metricLabel)}`}
              className="h-auto w-full rounded-xl object-contain"
            />
            <figcaption className="px-1 pt-3 text-[13px] text-slate-500">
              Screenshot from the live ad account or CRM. Client names and personal details are hidden.
            </figcaption>
          </figure>

          <aside className="flex flex-col gap-4">
            <div className="rounded-[22px] border border-[#1254EC33] bg-[#F3F7FF] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Headline result</p>
              <p className="mt-2 font-display text-[44px] font-extrabold leading-none text-[#070B1E]">{plain(d.metric)}</p>
              <p className="mt-2 text-[15px] font-semibold text-[#1254EC]">{plain(d.metricLabel)}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {[
                ["Niche", d.niche],
                ["Market", titleCase(d.market)],
                ["Channel", d.tag],
                ["Type", plain(d.category).split(",").pop()!.trim()],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500">{k}</dt>
                  <dd className="mt-1 text-[14px] font-semibold text-[#070B1E]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500">What we did</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {d.services.map((s) => (
                  <li key={s} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[13px] text-slate-700">
                    {titleCase(s)}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/book" className="mdf-btn-primary justify-center">
              Book a call about a funnel like this <i>&#8599;</i>
            </Link>
          </aside>
        </div>
        </div>

        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[28px] font-extrabold tracking-tight text-[#070B1E]">What this receipt shows</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">{plain(d.note)}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              The figure above, {plain(d.metric)} {plain(d.metricLabel)}, is read straight from the screenshot. It is one of{" "}
              {WORK_PROOF.length} receipts on our{" "}
              <Link href="/work-proof" className="text-[#1254EC] underline-offset-4 hover:underline">Work Proof</Link> page, each taken
              from a real client account.
            </p>
            {industry && (
              <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
                Running ads in this niche? See how we build{" "}
                <Link href={`/lead-generation/${industry.slug}`} className="text-[#1254EC] underline-offset-4 hover:underline">
                  lead generation funnels for {industry.name}
                </Link>
                .
              </p>
            )}
          </div>
          <div>
            <h2 className="font-display text-[28px] font-extrabold tracking-tight text-[#070B1E]">{method.title}</h2>
            <ol className="mt-4 space-y-3">
              {method.steps.map((s, i) => (
                <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-slate-600">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1254EC] font-mono text-[12px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[14px] text-slate-500">
              Related services:{" "}
              {method.links.map(([label, href], i) => (
                <span key={href}>
                  <Link href={href} className="text-[#1254EC] underline-offset-4 hover:underline">{label}</Link>
                  {i < method.links.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-[28px] font-extrabold tracking-tight text-[#070B1E]">More {d.tag} receipts</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={workProofHref(r)}
                  className="group overflow-hidden rounded-[18px] border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_8px_24px_rgba(15,23,42,.06)] transition hover:-translate-y-1 hover:border-[#1254EC40] hover:shadow-[0_2px_4px_rgba(15,23,42,.05),0_16px_36px_rgba(15,23,42,.1)]"
                >
                  <div className="flex h-[170px] items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.src} {...dims(r.src)} alt="" loading="lazy" className="h-full w-full object-contain" />
                  </div>
                  <p className="mt-3 font-display text-[18px] font-extrabold text-[#070B1E]">
                    {plain(r.metric)} <span className="text-[13px] font-semibold text-[#1254EC]">{plain(r.metricLabel)}</span>
                  </p>
                  <p className="text-[13px] text-slate-500">{r.displayName}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <nav aria-label="More receipts" className="mt-14 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
          <Link href={workProofHref(prev)} className="text-[14px] text-slate-600 hover:text-[#1254EC]">
            &larr; {prev.displayName}: {plain(prev.metric)}
          </Link>
          <Link href="/work-proof" className="text-[14px] font-semibold text-[#1254EC] hover:underline">
            All {WORK_PROOF.length} receipts
          </Link>
          <Link href={workProofHref(next)} className="text-[14px] text-slate-600 hover:text-[#1254EC]">
            {next.displayName}: {plain(next.metric)} &rarr;
          </Link>
        </nav>
      </article>
      <UFFooter />
    </main>
  );
}
