import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { ReactNode } from "react";
import ContourBG from "@/components/uf/ContourBG";

type Crumb = { name: string; href: string };
type TocItem = { id: string; label: string };

/**
 * Shared layout for service pages, guides and hubs: hero band, two-column body
 * with a sticky table of contents + booking card, in the site's light ice/cobalt style.
 */
export default function ContentShell({
  eyebrow,
  title,
  intro,
  crumbs,
  meta,
  actions,
  stats,
  toc,
  aside = true,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  meta?: ReactNode;
  actions?: ReactNode;
  stats?: { value: string; label: string }[];
  toc?: TocItem[];
  aside?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="rl2 bg-white text-[#070B1E]">
      {/* Hero */}
      <header className="lt-hero pb-14 pt-28 md:pb-20 md:pt-36">
        <ContourBG tone="dark" />
        <div aria-hidden className="lt-hero-tint" />
        <div aria-hidden className="rl2-orb rl2-orb-1" />
        <div aria-hidden className="rl2-orb rl2-orb-2" />
        <div className="relative z-[1] mx-auto max-w-[1200px] px-4 sm:px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="lt-crumbs mb-7">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span className="sep">/</span>}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.href}>
                      {c.name}
                    </Link>
                  ) : (
                    <span className="line-clamp-1" aria-current="page">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="uf-eyebrow text-[#9DB7FF]">{eyebrow}</p>
          <h1 className="mt-5 max-w-[920px] font-sans text-[clamp(34px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
            {title}
          </h1>
          {meta && <div className="mt-5 font-sans text-[13.5px] text-white/60">{meta}</div>}
          {intro && (
            <div className="mt-6 max-w-[760px] font-sans text-[17px] leading-[1.7] text-white/75 md:text-[19px]">{intro}</div>
          )}
          {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
          {stats && stats.length > 0 && (
            <dl className="lt-stats mt-12 max-w-[920px] grid-cols-2 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="p-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="lt-stat-value text-[26px]">{s.value}</dd>
                  <dd className="lt-stat-label">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:px-10 md:py-20">
        <div className={aside ? "grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16" : ""}>
          <article className="content-prose min-w-0">{children}</article>
          {aside && (
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">
                {toc && toc.length > 1 && (
                  <nav aria-label="On this page" className="lt-aside-card lt-toc">
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1254EC]">On this page</p>
                    <ol className="mt-4 space-y-2.5">
                      {toc.map((t) => (
                        <li key={t.id}>
                          <a href={`#${t.id}`} className="font-sans">
                            {t.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <div className="lt-aside-card border-t-[3px] border-t-[#1254EC]">
                  <p className="font-sans text-[16px] font-bold leading-snug text-[#070B1E]">Want this built for your offer?</p>
                  <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-slate-600">
                    15 to 20 minute strategy call. We review your funnel and follow-up and tell you plainly if we can help.
                  </p>
                  <Link href="/book" className="mdf-cta-btn mt-4 w-full justify-center">
                    Book a strategy call <span aria-hidden>↗</span>
                  </Link>
                  <WhatsAppButton placement="sidebar" label="Chat on WhatsApp" className="mt-3 w-full justify-center" />
                  <Link href="/work-proof" className="mt-3 block text-center font-sans text-[12.5px] font-semibold text-[#1254EC] hover:text-[#0B3BB3]">
                    See 40 verified receipts →
                  </Link>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

/** Primary + secondary hero buttons. */
export function HeroActions({ secondaryHref, secondaryLabel }: { secondaryHref: string; secondaryLabel: string }) {
  return (
    <>
      <Link href="/book" className="mdf-cta-btn">
        Book a strategy call <span aria-hidden>↗</span>
      </Link>
      <Link href={secondaryHref} className="mdf-ghost-btn">
        {secondaryLabel}
      </Link>
    </>
  );
}

/** Section heading with an anchor id for the table of contents. */
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="content-h2">
      {children}
    </h2>
  );
}

/** Check-mark feature grid. */
export function FeatureGrid({ items }: { items: ReactNode[] }) {
  return (
    <ul className="feature-grid">
      {items.map((it, i) => (
        <li key={i}>
          <span aria-hidden className="feature-check">
            ✓
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Highlighted proof / insight box. */
export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="callout">
      <p className="callout-label">{label}</p>
      <div>{children}</div>
    </div>
  );
}

/** Related pages as cards (internal links). */
export function LinkCards({ heading, id, items }: { heading?: string; id?: string; items: { href: string; title: string; desc?: string; tag?: string }[] }) {
  return (
    <section>
      {heading && (
        <h2 id={id} className="content-h2">
          {heading}
        </h2>
      )}
      <div className="link-cards">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="link-card">
            {it.tag && <span className="link-card-tag">{it.tag}</span>}
            <span className="link-card-title">{it.title}</span>
            {it.desc && <span className="link-card-desc">{it.desc}</span>}
            <span className="link-card-go" aria-hidden>
              Read more ↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Book-a-call band used at the end of content pages. */
export function ContentCta({ heading, body, href = "/book", label = "Book a strategy call" }: { heading: string; body: string; href?: string; label?: string }) {
  return (
    <div className="content-cta">
      <div>
        <p className="content-cta-heading">{heading}</p>
        <p className="content-cta-body mt-2">{body}</p>
      </div>
      <Link href={href} className="mdf-cta-btn shrink-0">
        {label} <span aria-hidden>↗</span>
      </Link>
    </div>
  );
}

/** FAQ as native disclosure widgets (crawlable, no JS), paired with FAQPage JSON-LD. */
export function ContentFaq({ items, id = "faq", bare = false }: { items: { q: string; a: string }[]; id?: string; bare?: boolean }) {
  return (
    <section id={bare ? id : undefined}>
      {!bare && (
        <h2 id={id} className="content-h2">
          Frequently asked questions
        </h2>
      )}
      <div className="faq-list">
        {items.map((f, i) => (
          <details key={f.q} className="faq-item" open={i === 0}>
            <summary>
              <span>{f.q}</span>
              <span aria-hidden className="faq-icon">
                +
              </span>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
