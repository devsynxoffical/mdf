import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import { join } from "node:path";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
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

const caseNo = (i: number) => `Case #${String(i).padStart(3, "0")}`;

function shortTitle(text: string, max = 62): string {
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
  if (!c) return { title: "eCommerce Case Study | MDF™" };
  const head = ecomHeadline(c);
  const body = ecomBody(c).join(" ");
  const description = `${c.nic} case study. ${body || head}`.slice(0, 158).replace(/\s+\S*$/, "") + "...";
  const meta = pageMetadata({
    path: ecomHref(c),
    title: `${shortTitle(head)} | eCommerce Case Study`,
    description,
  });
  return ecomIndexable(c) ? meta : { ...meta, robots: { index: false, follow: true } };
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

  return (
    <main className="min-h-screen bg-[#050508] pt-24 text-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: shortTitle(head, 110),
          description: (body[0] ?? head).slice(0, 300),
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

      <article className="mx-auto max-w-[1180px] px-4 pb-20 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
          <Link href="/" className="hover:text-sky">Home</Link> <span className="text-slate-600">/</span>{" "}
          <Link href="/cases" className="hover:text-sky">Case Studies</Link> <span className="text-slate-600">/</span>{" "}
          <Link href="/cases/ecommerce" className="hover:text-sky">eCommerce and DTC</Link>{" "}
          <span className="text-slate-600">/</span> <span className="text-slate-400">{caseNo(c.i)}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <figure className="overflow-hidden rounded-[22px] border border-white/10 bg-[#020617] lg:sticky lg:top-24">
            {hasVideo ? (
              <video
                src={video}
                poster={img}
                controls
                playsInline
                preload="none"
                className="mx-auto block max-h-[78vh] w-full bg-black object-contain"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={img}
                {...dims(img)}
                alt={`${c.nic} result: ${shortTitle(head, 90)}`}
                className="mx-auto block h-auto max-h-[78vh] w-full object-contain"
              />
            )}
            <figcaption className="border-t border-white/10 px-4 py-3 text-[13px] text-slate-400">
              {hasVideo ? "Video" : "Screenshot"} from the original client post.
            </figcaption>
          </figure>

          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                {c.nic}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{caseNo(c.i)}</span>
            </div>
            <h1 className="font-display text-[clamp(28px,3.8vw,46px)] font-extrabold leading-[1.08] tracking-tight">{head}</h1>

            {figures.length > 0 && (
              <dl className="mt-7 grid grid-cols-2 gap-3">
                {figures.map((f) => (
                  <div key={f.value} className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#0B1A45] to-[#050B1E] p-5">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">{f.label}</dt>
                    <dd className="mt-1 font-display text-[30px] font-extrabold leading-none">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500">Category</dt>
                <dd className="mt-1 text-[14px] font-semibold">{c.nic}</dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500">What we ran</dt>
                <dd className="mt-1 text-[14px] font-semibold">{c.sys}</dd>
              </div>
            </dl>

            {body.length > 0 && (
              <section className="mt-10">
                <h2 className="font-display text-[24px] font-extrabold tracking-tight">The case, in the client post</h2>
                <div className="mt-4 space-y-3 text-[16px] leading-relaxed text-slate-300">
                  {body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-10 rounded-[22px] border border-white/10 bg-white/[0.03] p-6">
              <h2 className="font-display text-[22px] font-extrabold tracking-tight">How we scale eCommerce brands</h2>
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-slate-300">
                <li>Video and image creatives tested every week, with budget moved to the ads that sell.</li>
                <li>Cold, warm and returning-buyer campaigns run side by side, so each audience gets the right message.</li>
                <li>Product page and checkout fixed first, because ads only scale when the store converts.</li>
                <li>Pixel and Conversions API tracking checked against real orders, so ROAS is measured on revenue that landed.</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/book" className="mdf-btn-primary">
                  Book a strategy call <i>&#8599;</i>
                </Link>
                {c.ig && (
                  <a href={c.ig} target="_blank" rel="noopener noreferrer nofollow" className="mdf-tag-pill">
                    Original post <i>&#8599;</i>
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-[28px] font-extrabold tracking-tight">More {c.nic} cases</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={ecomHref(r)}
                  className="group overflow-hidden rounded-[18px] border border-white/10 bg-[#060c24] transition hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <div className="h-[190px] overflow-hidden bg-[#020617]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/img/cs2/${r.id}.webp`}
                      {...dims(`/img/cs2/${r.id}.webp`)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="p-4 text-[14px] font-semibold leading-snug text-white">{shortTitle(ecomHeadline(r), 90)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <nav aria-label="More cases" className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-between">
          <Link href={ecomHref(prev)} className="text-[14px] text-slate-300 hover:text-white">
            &larr; {caseNo(prev.i)}
          </Link>
          <Link href="/cases/ecommerce" className="text-[14px] font-semibold text-sky hover:underline">
            All {ECOM_CASES.length} eCommerce cases
          </Link>
          <Link href={ecomHref(next)} className="text-[14px] text-slate-300 hover:text-white">
            {caseNo(next.i)} &rarr;
          </Link>
        </nav>
      </article>
      <UFFooter />
    </main>
  );
}
