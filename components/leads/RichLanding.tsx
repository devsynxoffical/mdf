import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import ContourBG from "@/components/uf/ContourBG";
import LeadForm from "@/components/leads/LeadForm";
import LeadCalculator from "@/components/leads/LeadCalculator";
import ProcessTabs from "@/components/leads/ProcessTabs";
import ReceiptGallery, { type Receipt } from "@/components/leads/ReceiptGallery";
import { WORK_PROOF } from "@/lib/workproof";
import { Band, CompareTable, ProblemCards, Showcase, StickyLeadBar } from "@/components/leads/IndustryBlocks";
import { ContentFaq, LinkCards } from "@/components/content/ContentShell";
import RichText from "@/components/content/RichText";
import WhatsAppButton from "@/components/WhatsAppButton";
import AeoSection from "@/components/seo/AeoSection";
import type { Landing } from "@/lib/industries";
import { pageCard } from "@/lib/pageCards";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

/**
 * Rich landing page: lead form above the fold, receipts, problems, interactive
 * process, funnel preview, calculator, comparison, FAQ, related links, closing form.
 */
export default function RichLanding({
  d,
  path,
  parent,
  related,
  serviceName,
  formHeading,
  areaServed,
}: {
  d: Landing;
  path: string;
  parent: { name: string; path: string };
  related: string[];
  serviceName: string;
  formHeading: string;
  areaServed?: string[];
}) {
  const crumbs = [{ name: "Home", path: "/" }, parent, { name: d.name, path }];
  const label = serviceName.toLowerCase().replace(/\bsms\b/g, "SMS").replace("clickfunnels", "ClickFunnels");
  // Every page shows receipts: its own, or three from the published work proof.
  const ownReceipts = d.receipts && d.receipts.length > 0;
  const receipts: Receipt[] = ownReceipts
    ? (d.receipts as Receipt[])
    : WORK_PROOF.slice(0, 3).map((w) => ({ id: w.id, src: w.src, figure: w.metric, label: w.niche, detail: w.note, period: w.metricLabel, tag: w.tag }));
  // Bands alternate dark and light after the dark hero and the light answer block.
  let n = 0;
  const tone = (): "a" | "d" => (n++ % 2 === 0 ? "d" : "a");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: serviceName,
          serviceType: d.keyword,
          description: d.metaDescription,
          url: absoluteUrl(path),
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: areaServed ?? ["United States", "United Kingdom", "Canada", "Australia"],
        }}
      />
      <JsonLd data={faqJsonLd(d.faq)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <div className="rl2 bg-white text-[#070B1E]">
        <header className="lt-hero pb-14 pt-28 md:pb-20 md:pt-36">
          <ContourBG tone="dark" />
          <div aria-hidden className="lt-hero-tint" />
          <div aria-hidden className="rl2-orb rl2-orb-1" />
          <div aria-hidden className="rl2-orb rl2-orb-2" />
          <div className="ind-wrap relative grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="lt-crumbs mb-7">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li className="sep">/</li>
                  <li>
                    <Link href={parent.path}>{parent.name}</Link>
                  </li>
                  <li className="sep">/</li>
                  <li aria-current="page">{d.name}</li>
                </ol>
              </nav>
              <p className="uf-eyebrow text-[#9DB7FF]">{d.eyebrow}</p>
              <h1 className="mt-5 font-sans text-[clamp(34px,4.6vw,60px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">{d.h1}</h1>
              <p className="mt-6 max-w-[620px] font-sans text-[17px] leading-[1.7] text-white/75 md:text-[18.5px]">{d.intro}</p>
              {d.introMore && (
                <p className="mt-4 max-w-[620px] font-sans text-[17px] leading-[1.7] text-white/75 md:text-[18.5px]">
                  <strong className="text-white">{d.introMore.q}</strong> <RichText text={d.introMore.a} />
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <WhatsAppButton context={d.name} placement="hero" />
                <a href="#proof" className="mdf-ghost-btn">See the receipts ↓</a>
                <a href="#system" className="mdf-ghost-btn">How it works ↓</a>
              </div>
              <dl className="lt-stats mt-10 grid-cols-2 sm:grid-cols-4">
                {d.stats.map((s) => (
                  <div key={s.label} className="p-4">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="lt-stat-value text-[22px]">{s.value}</dd>
                    <dd className="lt-stat-label !text-[10px]">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <LeadForm source={path} industry={d.name} heading={formHeading} />
          </div>
        </header>

        <AeoSection path={path} />

        <Band
          id="proof"
          tone={tone()}
          eyebrow="Verified receipts"
          title="Real results from client accounts"
          intro={ownReceipts ? d.receiptsIntro : "Screenshots from client ad accounts and CRMs. Click any card to inspect it, or see all of them on the [work proof](/work-proof) page."}
        >
          <ReceiptGallery receipts={receipts} />
        </Band>

        {d.caseResult && (
          <section className={`ind-band ind-band-${tone()}`} aria-labelledby="case-h">
            <div className="ind-wrap" data-rv>
              <div className="case-result">
                <div>
                  <p className="uf-eyebrow text-[#1254EC]">{d.caseResult.eyebrow}</p>
                  <h2 id="case-h" className="ind-h2 !mt-3">{d.caseResult.title}</h2>
                  <p className="ind-intro"><RichText text={d.caseResult.body} /></p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href="#lead" className="mdf-cta-btn">Get results like this <span aria-hidden>→</span></a>
                    <Link href={d.caseResult.href} className="mdf-ghost-btn">{d.caseResult.linkLabel} ↗</Link>
                  </div>
                </div>
                <dl className="case-metrics">
                  {d.caseResult.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="sr-only">{m.label}</dt>
                      <dd className="case-metric-value">{m.value}</dd>
                      <dd className="case-metric-label">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        )}

        <Band id="problems" tone={tone()} eyebrow="Why it usually fails" title={d.problemsTitle ?? `Why most ${d.keyword} disappoints`}>
          <ProblemCards items={d.problems} />
        </Band>

        {d.regions && d.regions.length > 0 && (
          <Band id="regions" tone={tone()} eyebrow="Regions and cities" title={`Local markets we build for in ${d.name}`} intro="The offer, the targeting and the follow-up change with the local market. These are the ones we plan for most often.">
            <ProblemCards items={d.regions} />
          </Band>
        )}

        <Band id="system" tone={tone()} eyebrow="The system" title={`How we deliver ${label}`} intro="Built and run as one system. Click through each step.">
          <ProcessTabs steps={d.steps} />
          {d.extra && (
            <div className="content-prose mt-12 max-w-[880px]">
              <h3>{d.extra.title}</h3>
              <ul>
                {d.extra.items.map((it) => (
                  <li key={it}>
                    <RichText text={it} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Band>

        {d.sections?.map((sec, i) => (
          <Band key={sec.title} id={`section-${i + 1}`} tone={tone()} eyebrow={sec.eyebrow} title={sec.title}>
            <div className="content-prose max-w-[880px]">
              {sec.body.map((t) => (
                <p key={t}>
                  <RichText text={t} />
                </p>
              ))}
              {sec.ordered && (
                <ol>
                  {sec.ordered.map((t) => (
                    <li key={t}>
                      <RichText text={t} />
                    </li>
                  ))}
                </ol>
              )}
              {sec.items && (
                <ul>
                  {sec.items.map((t) => (
                    <li key={t}>
                      <RichText text={t} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {sec.table && (
              <div className="mt-8">
                <CompareTable columns={sec.table.columns} rows={sec.table.rows} />
              </div>
            )}
            {sec.after && (
              <div className="content-prose mt-8 max-w-[880px]">
                {sec.after.map((t) => (
                  <p key={t}>
                    <RichText text={t} />
                  </p>
                ))}
              </div>
            )}
          </Band>
        ))}

        {d.showcase && (
          <Band id="funnel" tone={tone()} eyebrow="Built by us" title="What it looks like">
            <Showcase {...d.showcase} />
          </Band>
        )}

        <Band id="calculator" tone={tone()} eyebrow="Interactive" title="Estimate your monthly pipeline" intro="Move the sliders to match your business. Every result is calculated from your inputs.">
          <LeadCalculator {...d.calculator} />
        </Band>

        {d.comparison && (
          <Band id="compare" tone={tone()} eyebrow="Compare" title={d.comparison.heading} intro={d.comparison.intro}>
            <CompareTable columns={d.comparison.columns} rows={d.comparison.rows} />
          </Band>
        )}

        <Band id="faq-band" tone={tone()} eyebrow="FAQ" title={`${serviceName} questions`}>
          <div className="content-prose max-w-[880px]">
            <ContentFaq items={d.faq} id="faq" bare />
          </div>
        </Band>

        <Band id="related-band" tone={tone()} eyebrow="Keep exploring" title="Related services, industries and proof">
          <div className="content-prose">
            <LinkCards items={related.map((h) => pageCard(h))} />
          </div>
        </Band>

        <section className="ind-band ind-band-final" aria-labelledby="final-h">
          <div className="ind-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px]">
            <div>
              <p className="uf-eyebrow text-[#1254EC]">Next step</p>
              <h2 id="final-h" className="ind-h2">Want {label} running for your business?</h2>
              <p className="ind-intro">
                Send us a few details. We will reply with what we would build, how long it takes and a realistic cost range for your market.
              </p>
              <p className="mt-5 font-sans text-[14.5px] text-slate-500">
                Prefer a call? <Link href="/book" className="rt-link">Book a 15 to 20 minute strategy session</Link>.
              </p>
              <div className="mt-5">
                <WhatsAppButton context={d.name} placement="final" label="Message us on WhatsApp" />
              </div>
            </div>
            <LeadForm id="lead-bottom" source={`${path}#bottom`} industry={d.name} heading="Get your free plan" compact />
          </div>
        </section>
      </div>
      <StickyLeadBar label="Get my free plan" />
      <UFFooter />
    </>
  );
}
