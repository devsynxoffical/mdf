import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import ContourBG from "@/components/uf/ContourBG";
import LeadForm from "@/components/leads/LeadForm";
import { Band } from "@/components/leads/IndustryBlocks";
import { ContentFaq, LinkCards } from "@/components/content/ContentShell";
import { WORK_PROOF, WORK_PROOF_DETAILED, type WorkProofDetail } from "@/lib/workproof";
import { getWorkProofBySlug, workProofHref, workProofSlug } from "@/lib/caseSlugs";
import { ACTIVE_INDUSTRIES } from "@/lib/industries";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { dims } from "@/lib/imgDims";
import CONTENT from "@/lib/data/workProofContent.json";

type Props = { params: { slug: string } };

/** Written per receipt from its own screenshot: lib/data/workProofContent.json. */
type CaseContent = {
  platform: string;
  period: string;
  overview: string[];
  numbers: { label: string; value: string }[];
  breakdown: { title: string; paragraphs: string[] };
  takeaways: string[];
  faq: { q: string; a: string }[];
};
const contentFor = (id: string) => (CONTENT as unknown as Record<string, CaseContent>)[id];

const plain = (s: string) => s.replace(/\s*·\s*/g, ", ").replace(/\s*[—–]\s*/g, ", ");
const titleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/\b(Cpl|Crm|Capi|Ppl|Roas|Vsl|Lto|Ai|B2b|Sms|Mva|Pi|Usa|Otp|Dtc|Saas)\b/g, (m) => m.toUpperCase());

function detail(slug: string): WorkProofDetail | undefined {
  const item = getWorkProofBySlug(slug);
  return item && WORK_PROOF_DETAILED.find((d) => d.id === item.id);
}

/** Service pages that cover each kind of work. */
const SERVICE_LINKS: Record<WorkProofDetail["tag"], { href: string; title: string; desc: string }[]> = {
  "Meta Ads": [
    { href: "/services/meta-ads-management", title: "Meta Ads for Funnels", desc: "Campaigns, creatives and tracking run for you." },
    { href: "/services/landing-page-design", title: "Landing Page Design", desc: "Pages built to turn ad clicks into leads." },
  ],
  CRM: [
    { href: "/services/gohighlevel-agency", title: "GoHighLevel Funnel Setup", desc: "Pipeline, calendars and follow-up in one CRM." },
    { href: "/follow-up-automation", title: "Email Follow Up Automation", desc: "Texts and emails that go out without anyone chasing." },
  ],
  Scale: [
    { href: "/services/done-for-you-sales-funnels", title: "Done-For-You Sales Funnels", desc: "Offer, pages, ads and follow-up built as one system." },
    { href: "/services/webinar-funnels", title: "Webinar Funnels", desc: "Registration, reminders and replay sequences." },
  ],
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
    [/pressure|exterior cleaning/, "pressure-washing"],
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
  if (!d) return { title: "Work Proof | MDF" };
  const base = `${d.displayName}: ${plain(d.metric)} ${plain(d.metricLabel)}`;
  // Keep titles within what Google shows: the brand suffix is dropped when it would push past 60 characters.
  const title = base.length + 6 > 60 ? base : `${base} | MDF`;
  const description = `${plain(d.headline)} ${plain(d.body)}`.slice(0, 158).replace(/\s+\S*$/, "") + ".";
  return pageMetadata({ path: workProofHref(d), title, description });
}

export default function WorkProofCasePage({ params }: Props) {
  const d = detail(params.slug);
  if (!d) notFound();

  const c = contentFor(d.id);
  const path = workProofHref(d);
  const index = WORK_PROOF_DETAILED.findIndex((w) => w.id === d.id);
  const prev = WORK_PROOF_DETAILED[(index - 1 + WORK_PROOF_DETAILED.length) % WORK_PROOF_DETAILED.length];
  const next = WORK_PROOF_DETAILED[(index + 1) % WORK_PROOF_DETAILED.length];
  const industry = industryFor(d);
  // Closest cases first: same industry, then same kind of work.
  const related = [
    ...WORK_PROOF_DETAILED.filter((w) => w.id !== d.id && industry && industryFor(w)?.slug === industry.slug),
    ...WORK_PROOF_DETAILED.filter((w) => w.id !== d.id && w.tag === d.tag),
  ]
    .filter((w, i, a) => a.findIndex((x) => x.id === w.id) === i)
    .slice(0, 3);
  const name = `${d.displayName}: ${plain(d.metric)} ${plain(d.metricLabel)}`;
  const type = plain(d.category).split(",").pop()!.trim();
  const facts: [string, string][] = [
    ["Niche", plain(d.niche)],
    ["Market", titleCase(d.market)],
    ["Channel", d.tag],
    ["Type", type],
    ...(c?.platform ? ([["Source", c.platform]] as [string, string][]) : []),
    ...(c?.period ? ([["Period", c.period]] as [string, string][]) : []),
  ];
  const links = [
    ...(industry
      ? [{ href: `/lead-generation/${industry.slug}`, title: `Lead Generation for ${industry.name}`, desc: `How we build funnels in this niche.`, tag: "Industry" }]
      : []),
    ...SERVICE_LINKS[d.tag].map((l) => ({ ...l, tag: "Service" })),
  ].slice(0, 3);

  let n = 0;
  const tone = (): "a" | "d" => (n++ % 2 === 0 ? "a" : "d");

  return (
    <>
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
      {c?.faq?.length ? <JsonLd data={faqJsonLd(c.faq)} /> : null}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work Proof", path: "/work-proof" },
          { name: d.displayName, path },
        ])}
      />

      <main className="rl2 cs bg-white text-[#070B1E]">
        <header className="lt-hero pb-14 pt-28 md:pb-20 md:pt-36">
          <ContourBG tone="dark" />
          <div aria-hidden className="lt-hero-tint" />
          <div aria-hidden className="rl2-orb rl2-orb-1" />
          <div aria-hidden className="rl2-orb rl2-orb-2" />
          <div className="ind-wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="lt-crumbs mb-7">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/">Home</Link></li>
                  <li className="sep">/</li>
                  <li><Link href="/work-proof">Work Proof</Link></li>
                  <li className="sep">/</li>
                  <li aria-current="page">{d.displayName}</li>
                </ol>
              </nav>
              <div className="flex flex-wrap items-center gap-2">
                <span className="cs-chip cs-chip-solid">{d.tag}</span>
                <span className="cs-chip">{type}</span>
                <span className="cs-chip">{titleCase(d.market)}</span>
              </div>
              <p className="uf-eyebrow mt-6 text-[#9DB7FF]">{d.displayName} case study</p>
              <h1 className="mt-4 font-sans text-[clamp(30px,4.2vw,54px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                {plain(d.headline)}
              </h1>
              <p className="mt-6 max-w-[620px] font-sans text-[17px] leading-[1.7] text-white/75 md:text-[18.5px]">{plain(d.body)}</p>
              <div className="cs-result mt-8">
                <p className="cs-result-k">Headline result</p>
                <p className="cs-result-v">{plain(d.metric)}</p>
                <p className="cs-result-l">{plain(d.metricLabel)}</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#lead" className="mdf-cta-btn">Get a funnel like this <span aria-hidden>→</span></a>
                <a href="#numbers" className="mdf-ghost-btn">See the numbers ↓</a>
              </div>
            </div>
            <figure className="cs-shot">
              <a href={d.src} target="_blank" rel="noopener" aria-label="Open the screenshot at full size">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.src} {...dims(d.src)} alt={`${plain(d.niche)} result: ${plain(d.metric)} ${plain(d.metricLabel)}`} />
              </a>
              <figcaption>
                Screenshot from the live {d.tag === "CRM" ? "CRM" : "account"}. Client names and personal details are hidden. Tap to open it full size.
              </figcaption>
            </figure>
          </div>
        </header>

        <Band id="overview" tone={tone()} eyebrow="Case overview" title={`${d.displayName}: what was run and what came back`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="cs-prose">
              {(c?.overview ?? [plain(d.note)]).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <aside>
              <dl className="cs-facts">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="cs-label mt-6">What we did</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {d.services.map((s) => (
                  <li key={s} className="cs-tag">{titleCase(s)}</li>
                ))}
              </ul>
            </aside>
          </div>
        </Band>

        {c?.numbers?.length ? (
          <Band
            id="numbers"
            tone={tone()}
            eyebrow="The numbers"
            title={`${plain(d.metric)} ${plain(d.metricLabel)}`}
            intro={`Every figure below is read from the ${c.platform || "account"} screenshot${c.period ? `, ${c.period}` : ""}.`}
          >
            <dl className="cs-numbers">
              {c.numbers.map((m) => (
                <div key={m.label}>
                  <dd className="case-metric-value">{m.value}</dd>
                  <dt className="case-metric-label">{m.label}</dt>
                </div>
              ))}
            </dl>
          </Band>
        ) : null}

        {c?.breakdown ? (
          <Band id="breakdown" tone={tone()} eyebrow="Inside the account" title={c.breakdown.title}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
              <div className="cs-prose">
                {c.breakdown.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <ol className="cs-points">
                {c.takeaways.map((t, i) => (
                  <li key={i}>
                    <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <p>{t}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Band>
        ) : null}

        {c?.faq?.length ? (
          <Band id="faq" tone={tone()} eyebrow="Questions" title={`Questions about the ${d.displayName} result`}>
            <ContentFaq items={c.faq} bare />
          </Band>
        ) : null}

        <Band id="more" tone={tone()} eyebrow="Keep going" title="Related case studies and services">
          {related.length > 0 && (
            <div className="cs-related">
              {related.map((r) => (
                <Link key={r.id} href={workProofHref(r)} className="link-card cs-related-card">
                  <span className="cs-related-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.src} {...dims(r.src)} alt="" loading="lazy" />
                  </span>
                  <span className="link-card-tag">{r.tag}</span>
                  <span className="link-card-title">{plain(r.metric)} {plain(r.metricLabel)}</span>
                  <span className="link-card-desc">{r.displayName}</span>
                  <span className="link-card-go" aria-hidden>Read the case ↗</span>
                </Link>
              ))}
            </div>
          )}
          <div className="mt-8">
            <LinkCards items={links} />
          </div>
          <nav aria-label="More case studies" className="cs-pager">
            <Link href={workProofHref(prev)}>&larr; {prev.displayName}</Link>
            <Link href="/work-proof" className="cs-pager-all">All {WORK_PROOF.length} case studies</Link>
            <Link href={workProofHref(next)}>{next.displayName} &rarr;</Link>
          </nav>
        </Band>

        <section className="ind-band ind-band-final" aria-labelledby="final-h">
          <div className="ind-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px]">
            <div>
              <p className="uf-eyebrow text-[#1254EC]">Next step</p>
              <h2 id="final-h" className="ind-h2">Want numbers like these in your own account?</h2>
              <p className="ind-intro">
                Send us a few details. We will reply with what we would build, how long it takes and a realistic cost range for your market.
              </p>
              <p className="mt-5 font-sans text-[14.5px] text-slate-500">
                Prefer a call? <Link href="/book" className="rt-link">Book a 15 to 20 minute strategy session</Link>.
              </p>
            </div>
            <LeadForm source={path} industry={plain(d.niche)} heading="Get your free plan" compact />
          </div>
        </section>
      </main>
      <UFFooter />
    </>
  );
}
