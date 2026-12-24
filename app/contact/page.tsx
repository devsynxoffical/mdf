import { whatsappHref } from "@/components/WhatsAppButton";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import UFFooter from "@/components/uf/UFFooter";
import { SITE, SOCIALS } from "@/lib/site";
import SocialIcon from "@/components/SocialIcon";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Million Dollar Funnel™: Email, WhatsApp or a Call",
  description:
    "Contact Million Dollar Funnel™ by email at hello@milliondollarfunnels.us, on WhatsApp at +1 (331) 284-3670 (US) or +91 82877 82334 (India), or book a 15 to 20 minute strategy call.",
});

const WAYS = [
  {
    label: "Book a strategy call",
    value: "15 to 20 minutes",
    note: "The fastest way to get a plan for your funnel. Pick a time that suits you.",
    href: "/book",
    cta: "Book a call",
  },
  {
    label: "Email",
    value: SITE.email,
    note: "For questions, proposals and anything you want in writing.",
    href: `mailto:${SITE.email}`,
    cta: "Send an email",
  },
  {
    label: "US phone and WhatsApp",
    value: SITE.phoneDisplay,
    note: "Message us on WhatsApp or call the same number.",
    href: whatsappHref("contact"),
    cta: "Open WhatsApp",
  },
  {
    label: "India phone and WhatsApp",
    value: SITE.phoneIndiaDisplay,
    note: "Message us on WhatsApp or call the same number.",
    href: whatsappHref("contact", SITE.whatsappIndia),
    cta: "Open WhatsApp",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Million Dollar Funnel™",
          url: absoluteUrl("/contact"),
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <main className="bg-white text-[#070B1E]">
        <section className="inv inv-hero px-5 pb-20 pt-36 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <p className="font-sans text-[13px] font-bold uppercase tracking-[0.12em] text-[#1254EC]">Contact</p>
          <h1 className="mt-4 max-w-[18ch] font-sans text-[clamp(40px,6vw,76px)] font-extrabold leading-[1.0] tracking-[-0.035em]">
            Talk to the team behind your funnel.
          </h1>
          <p className="mt-5 max-w-[56ch] font-sans text-[17px] leading-relaxed text-slate-600">
            {SITE.brand} builds done-for-you sales funnels, lead generation funnels and follow-up automation. Reach us
            whichever way suits you.
          </p>

          <ul className="mt-12 grid gap-4 md:grid-cols-2" data-keep-number="">
            {WAYS.map((w) => (
              <li key={w.label} className="flex flex-col rounded-[24px] border border-slate-200 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)]">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">{w.label}</p>
                <p className="mt-3 break-words font-sans text-[22px] font-extrabold tracking-tight">{w.value}</p>
                <p className="mt-2 flex-1 font-sans text-[15px] leading-relaxed text-slate-600">{w.note}</p>
                {w.href.startsWith("/") ? (
                  <Link href={w.href} className="mt-6 inline-flex self-start rounded-full bg-[#1254EC] px-6 py-3 font-sans text-[15px] font-bold text-white transition-colors hover:bg-[#0B3BB3]">
                    {w.cta}
                  </Link>
                ) : (
                  <a
                    href={w.href}
                    {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-6 inline-flex self-start rounded-full border border-slate-200 px-6 py-3 font-sans text-[15px] font-bold text-[#070B1E] transition-colors hover:border-[#1254EC] hover:text-[#1254EC]"
                  >
                    {w.cta}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
        </section>
        <section className="bg-[#F4F7FC] px-5 pb-24 pt-4 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <div className="mt-12 rounded-[24px] border border-slate-200 bg-white p-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Follow us</p>
            <p className="mt-2 font-sans text-[15px] text-slate-600">Our profiles run under the name Million Dollar Media.</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 font-sans text-[14px] font-bold text-[#070B1E] transition-colors hover:border-[#1254EC] hover:text-[#1254EC]"
                  >
                    <SocialIcon name={s.key} className="h-4 w-4" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-sans text-[15px] text-slate-600">
            <span>More about us:</span>
            <Link href="/about" className="font-semibold text-[#070B1E] underline decoration-slate-300 underline-offset-4 hover:text-[#1254EC]">About</Link>
            <Link href="/faq" className="font-semibold text-[#070B1E] underline decoration-slate-300 underline-offset-4 hover:text-[#1254EC]">FAQ</Link>
            <Link href="/terms" className="font-semibold text-[#070B1E] underline decoration-slate-300 underline-offset-4 hover:text-[#1254EC]">Terms</Link>
            <Link href="/privacy" className="font-semibold text-[#070B1E] underline decoration-slate-300 underline-offset-4 hover:text-[#1254EC]">Privacy</Link>
          </div>
        </div>
        </section>
      </main>
      <UFFooter />
    </>
  );
}
