import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import ContourBG from "@/components/uf/ContourBG";
import LeadForm from "@/components/leads/LeadForm";
import { Band, StickyLeadBar } from "@/components/leads/IndustryBlocks";
import { ContentFaq, LinkCards } from "@/components/content/ContentShell";
import { COUNTRIES, countryPath, keepsOwnPage, placePath } from "@/lib/locations";
import { pageCard } from "@/lib/pageCards";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

const PATH = "/locations";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Sales Funnel Agency Locations: US, UK, Australia & More",
  description:
    "Sales funnels and lead generation for businesses in the US, UK, Australia, Canada, Germany and the UAE. Pick your country or city to see how we build there.",
});

const FAQ = [
  { q: "Which countries do you work with?", a: "The United States is our main market. We also build funnels for businesses in the United Kingdom, Australia, Canada, Germany and the United Arab Emirates. The work is done remotely." },
  { q: "Do you have an office in my city?", a: "No. We work remotely with every client, by video call, shared documents and your own ad and CRM accounts. The city pages explain how the local market shapes the funnel, not where we sit." },
  { q: "Why does the country matter for a funnel?", a: "Consent rules for email and text follow-up, the channels buyers prefer, the currency and the language all change by country. A funnel that ignores them either breaks local rules or converts poorly." },
  { q: "Is my country missing from the list?", a: "Send the form on this page and tell us where you sell. If we can build for your market, we will say so, and if we cannot, we will say that too." },
];

export default function LocationsHub() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: PATH },
  ];
  const places = COUNTRIES.reduce((n, c) => n + c.places.length, 0); // markets described, on the country pages
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Sales funnel agency locations",
          itemListElement: COUNTRIES.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(countryPath(c)), name: c.name })),
        }}
      />
      <JsonLd data={faqJsonLd(FAQ)} />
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
                <Link href="/">Home</Link> <span className="sep">/</span> <span aria-current="page">Locations</span>
              </nav>
              <p className="uf-eyebrow text-[#9DB7FF]">Where we work</p>
              <h1 className="mt-5 font-sans text-[clamp(34px,4.6vw,60px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
                Sales Funnels Built for Your Country and City
              </h1>
              <p className="mt-6 max-w-[620px] font-sans text-[17px] leading-[1.7] text-white/75 md:text-[18.5px]">
                The United States is our main market, and we build for businesses in five more countries. Each page below explains the consent rules, channels and local conditions that shape a funnel in that market.
              </p>
              <dl className="lt-stats mt-10 grid-cols-3">
                <div className="p-4">
                  <dd className="lt-stat-value text-[22px]">{COUNTRIES.length}</dd>
                  <dd className="lt-stat-label !text-[10px]">Countries</dd>
                </div>
                <div className="p-4">
                  <dd className="lt-stat-value text-[22px]">{places}</dd>
                  <dd className="lt-stat-label !text-[10px]">States, regions and cities</dd>
                </div>
                <div className="p-4">
                  <dd className="lt-stat-value text-[22px]">40</dd>
                  <dd className="lt-stat-label !text-[10px]">Verified receipts</dd>
                </div>
              </dl>
            </div>
            <LeadForm source={PATH} heading="Get your free funnel plan" />
          </div>
        </header>

        {COUNTRIES.map((c, i) => (
          <Band key={c.slug} id={c.slug} tone={i % 2 === 0 ? "a" : "d"} eyebrow={i === 0 ? "Primary market" : "International"} title={c.name} intro={c.intro}>
            <LinkCards items={[pageCard(countryPath(c)), ...c.places.filter(keepsOwnPage).map((p) => pageCard(placePath(c, p)))]} />
          </Band>
        ))}

        <Band id="faq-band" tone={COUNTRIES.length % 2 === 0 ? "a" : "d"} eyebrow="FAQ" title="Questions about where we work">
          <ContentFaq items={FAQ} />
        </Band>
      </div>
      <UFFooter />
      <StickyLeadBar label="Get my free plan" />
    </>
  );
}
