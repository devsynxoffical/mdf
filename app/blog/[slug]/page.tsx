import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContentShell, { ContentFaq, HeroActions, LinkCards } from "@/components/content/ContentShell";
import LeadSection from "@/components/leads/LeadSection";
import PreferredSourceButton from "@/components/seo/PreferredSource";
import RichText, { plainText, slugId } from "@/components/content/RichText";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import { BLOG_POSTS, getPostBySlug, relatedPosts, type BlogBlock } from "@/lib/blog";
import { pageCard } from "@/lib/pageCards";
import { SEO, SITE_URL, absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import "../blog.css";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getPostBySlug(params.slug);
  if (!p) return {};
  const meta = pageMetadata({ path: `/blog/${p.slug}`, title: p.metaTitle, description: p.metaDescription });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: p.published, modifiedTime: p.updated ?? p.published } };
}

function Block({ b }: { b: BlogBlock }) {
  switch (b.type) {
    case "h2":
      return (
        <h2 id={slugId(b.text)} className="content-h2">
          {b.text}
        </h2>
      );
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
      return (
        <ul>
          {b.items.map((i) => (
            <li key={i}>
              <RichText text={i} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((i) => (
            <li key={i}>
              <RichText text={i} />
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="content-table">
          <table>
            <thead>
              <tr>
                {b.columns.map((c, i) => (
                  <th key={i} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c, i) => (
                    <td key={i}><RichText text={c} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p>
          <RichText text={b.text} />
        </p>
      );
  }
}

export default function BlogPostPage({ params }: Props) {
  const p = getPostBySlug(params.slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Guides", href: "/blog" },
    { name: p.title, href: path },
  ];
  const toc = [
    ...p.blocks.filter((b): b is Extract<BlogBlock, { type: "h2" }> => b.type === "h2").map((b) => ({ id: slugId(b.text), label: b.text })),
    { id: "faq", label: "FAQ" },
  ];
  const date = new Date(p.published + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const readNext = [...relatedPosts(p, 3).map((o) => `/blog/${o.slug}`), p.cta.href];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.metaDescription,
          abstract: plainText(p.summary),
          datePublished: p.published,
          dateModified: p.updated ?? p.published,
          mainEntityOfPage: absoluteUrl(path),
          url: absoluteUrl(path),
          image: absoluteUrl(SEO.ogImage),
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd data={faqJsonLd(p.faq)} />
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <div className="blog-light">
      <ContentShell
        eyebrow={p.published >= "2026-11-23" ? "Funnels & follow-up" : "Funnels & follow-up"}
        title={p.title}
        crumbs={crumbs}
        toc={toc}
        actions={<HeroActions secondaryHref={p.cta.href} secondaryLabel={p.cta.label} />}
        meta={
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>By the {SEO.name} team</span>
            <span aria-hidden>·</span>
            <span>
              Published <time dateTime={p.published}>{date}</time>
            </span>
            <span aria-hidden>·</span>
            <span>
              Last updated{" "}
              <time dateTime={p.updated ?? p.published}>
                {new Date((p.updated ?? p.published) + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
              </time>
            </span>
            <span aria-hidden>·</span>
            <span>{p.readMinutes} min read</span>
          </span>
        }
      >
        <div className="answer-box">
          <span className="answer-box-label">Short answer</span>
          <RichText text={p.summary} />
        </div>

        {p.service ? (
          <aside className="not-prose my-8 rounded-2xl bg-[#070B1E] p-6 text-white sm:p-7" aria-label="Done-for-you service">
            <p className="!m-0 text-[12px] font-bold uppercase tracking-[0.14em] !text-[#7FB2FF]">Done for you</p>
            <p className="!mt-2 !mb-0 text-[21px] font-extrabold leading-snug !text-white">{p.service.heading}</p>
            <p className="!mt-2 !mb-0 text-[15.5px] leading-relaxed !text-slate-300">{p.service.text}</p>
            <ul className="!mt-4 !mb-0 grid list-none gap-2 !pl-0 sm:grid-cols-3">
              {p.service.proof.map((x) => (
                <li key={x} className="!m-0 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-[14px] font-semibold leading-snug !text-white">
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={p.service.href} className="inline-flex items-center rounded-full bg-[#1254EC] px-5 py-2.5 text-[15px] font-bold !text-white no-underline hover:bg-[#0E46C8]">
                {p.service.label}
              </Link>
              <Link href="/book" className="inline-flex items-center rounded-full border border-white/30 px-5 py-2.5 text-[15px] font-bold !text-white no-underline hover:bg-white/10">
                Book a strategy call
              </Link>
            </div>
          </aside>
        ) : null}

        {p.blocks.map((b, i) => (
          <Block key={i} b={b} />
        ))}

        <div className="author-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/mdf-logo-white-168.webp" alt="" width={52} height={52} loading="lazy" />
          <div>
            <p className="!m-0 font-bold text-[#070B1E]">About the authors</p>
            <p className="!mt-1 text-[15.5px] leading-relaxed text-slate-600">
              Written by the {SEO.name} team, who build and run funnels, CRM automation and follow-up for high-ticket
              service businesses. Our results are public: see the{" "}
              <Link href="/work-proof" className="rt-link">
                verified receipts
              </Link>{" "}
              and{" "}
              <Link href="/cases" className="rt-link">
                case studies
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="not-prose rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="!m-0 text-[15.5px] leading-relaxed text-slate-700">If this guide was useful, add us as a preferred source on Google to see more of our guides in Top Stories.</p>
          <PreferredSourceButton label="Add us as a preferred source on Google" className="mt-4 shrink-0 sm:mt-0" />
        </div>

        <ContentFaq items={p.faq} />

        <LinkCards heading="Read next" items={readNext.map((h) => pageCard(h))} />

        <LeadSection
          source={path}
          heading="Want this built for your business?"
          body="We build and run the funnels, follow-up and CRM described in this guide. Tell us about your business and we will send a plan."
        />
      </ContentShell>
      </div>
      <UFFooter />
    </>
  );
}
