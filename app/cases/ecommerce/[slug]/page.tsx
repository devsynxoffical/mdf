import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import { join } from "node:path";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import ContourBG from "@/components/uf/ContourBG";
import LeadForm from "@/components/leads/LeadForm";
import { Band } from "@/components/leads/IndustryBlocks";
import CONTENT from "@/lib/data/ecomContent.json";
import {
  ECOM_CASES,
  ecomBody,
  ecomFigures,
  ecomHeadline,
  ecomHref,
  ecomIndexable,
  ecomSlug,
  getEcomBySlug,
} from "@/lib/caseSlugs";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { dims } from "@/lib/imgDims";

type Props = { params: { slug: string } };

/** Written per case from its own post: lib/data/ecomContent.json. */
type CaseContent = { title: string; summary: string[]; points: string[]; lesson: string };
const contentFor = (id: string) => (CONTENT as unknown as Record<string, CaseContent>)[id];

const caseNo = (i: number) => `Case #${String(i).padStart(3, "0")}`;

function shortTitle(text: string, max = 42): string {
  const t = text.replace(/[.!?:,\s]+$/, "");
  if (t.length <= max) return t;
  return t
    .slice(0, t.lastIndexOf(" ", max))
    .replace(/[.!?:,\s]+$/, "")
    .replace(/\s+(in|on|to|of|and|the|a|with|for|at|by)$/i, "");
}

export function generateStaticParams() {
  return ECOM_CASES.map((c) => ({ slug: ecomSlug(c) }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = getEcomBySlug(params.slug);
  if (!c) return { title: "eCommerce Case Study | MDF" };
  const head = ecomHeadline(c);
  const body = ecomBody(c).join(" ");
  const description = `${c.nic} case study. ${body || head}`.slice(0, 158).replace(/\s+\S*$/, "") + "...";
  const meta = pageMetadata({
    path: ecomHref(c),
    title: `${shortTitle(head)} | Ecom Case | MDF`,
    description,
  });
  // Single posts are short and similar: they stay for visitors, the library page is the one in search (SEO fix plan, 9 Dec 2026).
  return { ...meta, robots: { index: false, follow: true } };
}

export default function EcomCasePage({ params }: Props) {
  const c = getEcomBySlug(params.slug);
  if (!c) notFound();

  const path = ecomHref(c);
  const head = ecomHeadline(c);
  const body = ecomBody(c);
  const figures = ecomFigures(c);
  const img = `/img/cs2/${c.id}.webp`;
  const video = `/vid/cs2/${c.id}.mp4`;
  const hasVideo = c.type === "video" && existsSync(join(process.cwd(), "public", video));
  const index = ECOM_CASES.findIndex((x) => x.id === c.id);
  const prev = ECOM_CASES[(index - 1 + ECOM_CASES.length) % ECOM_CASES.length];
  const next = ECOM_CASES[(index + 1) % ECOM_CASES.length];
  const related = ECOM_CASES.filter((x) => x.nic === c.nic && x.id !== c.id)
    .sort((a, b) => Math.abs(a.i - c.i) - Math.abs(b.i - c.i))
    .slice(0, 3);
  const w = contentFor(c.id);
  const facts: [string, string][] = [
    ["Category", c.nic],
    ["Case", caseNo(c.i)],
    ["Format", hasVideo ? "Video post" : "Screenshot post"],
    ...figures.map((f) => [f.label.replace(/^./, (m) => m.toUpperCase()), f.value] as [string, string]),
  ];
  let n = 0;
  const tone = (): "a" | "d" => (n++ % 2 === 0 ? "a" : "d");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: shortTitle(head, 110),
          description: (w?.summary?.[0] ?? body[0] ?? head).slice(0, 300),
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          image: absoluteUrl(img),
          about: c.nic,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/cases" },
          { name: "eCommerce and DTC", path: "/cases/ecommerce" },
          { name: caseNo(c.i), path },
        ])}
      />

      <main className="rl2 cs bg-white text-[#070B1E]">
        <header className="lt-hero pb-14 pt-28 md:pb-20 md:pt-36">
          <ContourBG tone="dark" />
          <div aria-hidden className="lt-hero-tint" />
          <div aria-hidden className="rl2-orb rl2-orb-1" />
          <div aria-hidden className="rl2-orb rl2-orb-2" />
          <div className="ind-wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="lt-crumbs mb-7">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/">Home</Link></li>
                  <li className="sep">/</li>
                  <li><Link href="/cases">Case Studies</Link></li>
                  <li className="sep">/</li>
                  <li><Link href="/cases/ecommerce">eCommerce and DTC</Link></li>
                  <li className="sep">/</li>
                  <li aria-current="page">{caseNo(c.i)}</li>
                </ol>
              </nav>
              <div className="flex flex-wrap items-center gap-2">
                <span className="cs-chip cs-chip-solid">{c.nic}</span>
                <span className="cs-chip">{caseNo(c.i)}</span>
              </div>
              <p className="uf-eyebrow mt-6 text-[#9DB7FF]">eCommerce case study</p>
              <h1 className="mt-4 font-sans text-[clamp(28px,3.8vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">{head}</h1>
              {w?.summary?.[0] && (
                <p className="mt-6 max-w-[620px] font-sans text-[17px] leading-[1.7] text-white/75 md:text-[18.5px]">{w.summary[0]}</p>
              )}
              {figures.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {figures.map((f) => (
                    <div key={f.value} className="cs-result">
                      <p className="cs-result-k">{f.label}</p>
                      <p className="cs-result-v">{f.value}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#lead" className="mdf-cta-btn">Scale my store <span aria-hidden>→</span></a>
                <a href="#story" className="mdf-ghost-btn">Read the case ↓</a>
              </div>
            </div>
            <figure className="cs-shot">
              {hasVideo ? (
                <video src={video} poster={img} controls playsInline preload="none" />
              ) : (
                <a href={img} target="_blank" rel="noopener" aria-label="Open the screenshot at full size">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} {...dims(img)} alt={`${c.nic} result: ${shortTitle(head, 90)}`} />
                </a>
              )}
              <figcaption>{hasVideo ? "Video" : "Screenshot"} from the original client post.</figcaption>
            </figure>
          </div>
        </header>

        <Band id="story" tone={tone()} eyebrow="The case" title={w?.title || `${caseNo(c.i)}: what happened`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="cs-prose">
              {(w?.summary?.length ? w.summary.slice(1) : []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {w?.lesson && (
                <>
                  <h3>The one idea to take from it</h3>
                  <p>{w.lesson}</p>
                </>
              )}
              {!w?.summary?.[1] && !w?.lesson && body.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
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
              {c.ig && (
                <a href={c.ig} target="_blank" rel="noopener noreferrer nofollow" className="mdf-ghost-btn mt-6">
                  Original post <span aria-hidden>↗</span>
                </a>
              )}
            </aside>
          </div>
        </Band>

        {w?.points?.length ? (
          <Band id="points" tone={tone()} eyebrow="What stands out" title="Key points from this case">
            <ol className="cs-points md:grid-cols-2">
              {w.points.map((t, i) => (
                <li key={i}>
                  <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
          </Band>
        ) : null}

        {body.length > 0 && (
          <Band id="post" tone={tone()} eyebrow="In the founder's words" title="The original post">
            <div className="cs-prose cs-quote">
              {body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Band>
        )}

        <Band id="more" tone={tone()} eyebrow="Keep going" title={related.length > 0 ? `More ${c.nic} cases` : "More eCommerce cases"}>
          {related.length > 0 && (
            <div className="cs-related">
              {related.map((r) => (
                <Link key={r.id} href={ecomHref(r)} className="link-card cs-related-card">
                  <span className="cs-related-img cs-cover">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/img/cs2/${r.id}.webp`} {...dims(`/img/cs2/${r.id}.webp`)} alt="" loading="lazy" />
                  </span>
                  <span className="link-card-tag">{caseNo(r.i)}</span>
                  <span className="link-card-title">{shortTitle(ecomHeadline(r), 90)}</span>
                  <span className="link-card-go" aria-hidden>Read the case ↗</span>
                </Link>
              ))}
            </div>
          )}
          <nav aria-label="More cases" className="cs-pager">
            <Link href={ecomHref(prev)}>&larr; {caseNo(prev.i)}</Link>
            <Link href="/cases/ecommerce" className="cs-pager-all">All {ECOM_CASES.length} eCommerce cases</Link>
            <Link href={ecomHref(next)}>{caseNo(next.i)} &rarr;</Link>
          </nav>
        </Band>

        <section className="ind-band ind-band-final" aria-labelledby="final-h">
          <div className="ind-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px]">
            <div>
              <p className="uf-eyebrow text-[#1254EC]">Next step</p>
              <h2 id="final-h" className="ind-h2">Want your store to be the next case?</h2>
              <p className="ind-intro">
                Send us a few details about your store. We will reply with what we would run first and what it should cost.
              </p>
              <p className="mt-5 font-sans text-[14.5px] text-slate-500">
                Prefer a call? <Link href="/book" className="rt-link">Book a 15 to 20 minute strategy session</Link>.
              </p>
            </div>
            <LeadForm source={path} industry={c.nic} heading="Get your free plan" compact />
          </div>
        </section>
      </main>
      <UFFooter />
    </>
  );
}
