import type { Metadata } from "next";
import WhatsAppButton from "@/components/WhatsAppButton";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ContentFaq, FeatureGrid, LinkCards } from "@/components/content/ContentShell";
import ContourBG from "@/components/uf/ContourBG";
import LeadForm from "@/components/leads/LeadForm";
import ReceiptGallery, { type Receipt } from "@/components/leads/ReceiptGallery";
import { Band, CompareTable, StickyLeadBar } from "@/components/leads/IndustryBlocks";
import { WORK_PROOF } from "@/lib/workproof";
import RichText, { slugId } from "@/components/content/RichText";
import AeoSection from "@/components/seo/AeoSection";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import { SERVICE_PAGES, getServiceBySlug } from "@/lib/services";
import { pageCard } from "@/lib/pageCards";
import RichLanding from "@/components/leads/RichLanding";
import { SERVICE_LANDINGS, getServiceLanding } from "@/lib/serviceLandings";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return [...SERVICE_PAGES.map((s) => ({ slug: s.slug })), ...SERVICE_LANDINGS.map((s) => ({ slug: s.slug }))];
}

export function generateMetadata({ params }: Props): Metadata {
  const rich = getServiceLanding(params.slug);
  if (rich) return pageMetadata({ path: `/services/${rich.slug}`, title: rich.metaTitle, description: rich.metaDescription });
  const s = getServiceBySlug(params.slug);
  if (!s) return {};
  return pageMetadata({ path: `/services/${s.slug}`, title: s.metaTitle, description: s.metaDescription });
}

export default function ServicePage({ params }: Props) {
  const rich = getServiceLanding(params.slug);
  if (rich) {
    const others = [...SERVICE_LANDINGS.filter((o) => o.slug !== rich.slug).map((o) => `/services/${o.slug}`), ...SERVICE_PAGES.map((o) => `/services/${o.slug}`)];
    const related = Array.from(new Set([...rich.related, ...others])).slice(0, 6);
    return <RichLanding d={rich} path={`/services/${rich.slug}`} parent={{ name: "Services", path: "/services" }} related={related} serviceName={rich.name} formHeading="Get your free plan" />;
  }
  const s = getServiceBySlug(params.slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: s.name, href: path },
  ];
  const receipts: Receipt[] = WORK_PROOF.slice(0, 3).map((w) => ({ id: w.id, src: w.src, figure: w.metric, label: w.niche, detail: w.note, period: w.metricLabel, tag: w.tag }));
  let n = 0;
  const tone = (): "a" | "d" => (n++ % 2 === 0 ? "d" : "a");
  const otherServices = [...SERVICE_LANDINGS.map((o) => ({ slug: o.slug })), ...SERVICE_PAGES].filter((o) => o.slug !== s.slug).map((o) => `/services/${o.slug}`);
  const relatedHrefs = Array.from(new Set([...s.related.map((r) => r.href), ...otherServices])).slice(0, 6);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          url: absoluteUrl(path),
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: ["United States", "United Kingdom", "Canada", "Australia"],
        }}
      />
      <JsonLd data={faqJsonLd(s.faq)} />
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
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
                  <li><Link href="/">Home</Link></li>
                  <li className="sep">/</li>
                  <li><Link href="/services">Services</Link></li>
                  <li className="sep">/</li>
                  <li aria-current="page">{s.name}</li>
                </ol>
              </nav>
              <p className="uf-eyebrow text-[#9DB7FF]">{s.eyebrow}</p>
              <h1 className="mt-5 font-sans text-[clamp(34px,4.6vw,60px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">{s.h1}</h1>
              <p className="mt-6 max-w-[620px] font-sans text-[17px] leading-[1.7] text-white/75 md:text-[18.5px]">{s.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#proof" className="mdf-ghost-btn">See the receipts ↓</a>
                <a href={`#${slugId(s.sections[0].heading)}`} className="mdf-ghost-btn">How it works ↓</a>
              </div>
              {s.stats && s.stats.length > 0 && (
                <dl className="lt-stats mt-10 grid-cols-2 sm:grid-cols-4">
                  {s.stats.map((st) => (
                    <div key={st.label} className="p-4">
                      <dt className="sr-only">{st.label}</dt>
                      <dd className="lt-stat-value text-[22px]">{st.value}</dd>
                      <dd className="lt-stat-label !text-[10px]">{st.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <LeadForm source={path} industry={s.name} heading="Get your free plan" />
          </div>
        </header>

        <AeoSection path={path} />

        <Band
          id="proof"
          tone={tone()}
          eyebrow="Verified receipts"
          title="Real results from client accounts"
          intro="Screenshots from client ad accounts and CRMs. Click any card to inspect it, or see all of them on the [work proof](/work-proof) page."
        >
          <ReceiptGallery receipts={receipts} />
        </Band>

        {s.sections.map((sec) => (
          <Band key={sec.heading} id={slugId(sec.heading)} tone={tone()} eyebrow={sec.kind === "proof" ? "Proof from real client accounts" : s.name} title={sec.heading}>
            <div className="content-prose max-w-[880px]">
              {sec.body.map((p) => (
                <p key={p.slice(0, 40)}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
            {sec.bullets && (
              <div className="content-prose mt-6">
                <FeatureGrid items={sec.bullets} />
              </div>
            )}
          </Band>
        ))}

        {s.comparison && (
          <Band id={slugId(s.comparison.heading)} tone={tone()} eyebrow="Compare" title={s.comparison.heading} intro={s.comparison.intro}>
            <CompareTable columns={s.comparison.columns} rows={s.comparison.rows} />
          </Band>
        )}

        <Band id="faq-band" tone={tone()} eyebrow="FAQ" title={`${s.name} questions`}>
          <div className="content-prose max-w-[880px]">
            <ContentFaq items={s.faq} id="faq" bare />
          </div>
        </Band>

        <Band id="related" tone={tone()} eyebrow="Keep exploring" title="Related services, guides and proof">
          <div className="content-prose">
            <LinkCards items={relatedHrefs.map((h) => pageCard(h))} />
          </div>
        </Band>

        <section className="ind-band ind-band-final" aria-labelledby="final-h">
          <div className="ind-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px]">
            <div>
              <p className="uf-eyebrow text-[#1254EC]">Next step</p>
              <h2 id="final-h" className="ind-h2">Ready to have this built for your offer?</h2>
              <p className="ind-intro">Send a few details and we will reply with what we would build, how long it takes and what it should cost.</p>
              <p className="mt-5 font-sans text-[14.5px] text-slate-500">
                Prefer a call? <Link href="/book" className="rt-link">Book a 15 to 20 minute strategy session</Link>.
              </p>
              <div className="mt-5">
                <WhatsAppButton context={s.name} placement="final" label="Message us on WhatsApp" />
              </div>
            </div>
            <LeadForm id="lead-bottom" source={`${path}#bottom`} industry={s.name} heading="Get your free plan" compact />
          </div>
        </section>
      </div>
      <StickyLeadBar label="Get my free plan" />
      <UFFooter />
    </>
  );
}
