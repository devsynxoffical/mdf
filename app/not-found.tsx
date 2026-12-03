import Link from "next/link";
import UFFooter from "@/components/uf/UFFooter";

export const metadata = {
  title: "Page not found | MDF™",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Case studies", href: "/cases" },
  { label: "Work proof", href: "/work-proof" },
  { label: "Guides", href: "/blog" },
];

export default function NotFound() {
  return (
    <>
      <main className="bg-gradient-to-b from-[#F4F7FC] to-white px-5 pb-28 pt-40 text-[#070B1E] sm:px-8">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="font-sans text-[13px] font-bold uppercase tracking-[0.12em] text-[#1254EC]">Error 404</p>
          <h1 className="mt-4 font-sans text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            This page could not be found.
          </h1>
          <p className="mx-auto mt-5 max-w-[48ch] font-sans text-[17px] leading-relaxed text-slate-600">
            The link may be old or the page may have moved. These are the pages most people look for.
          </p>
          <ul className="mt-9 flex flex-wrap justify-center gap-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex rounded-full border border-slate-200 bg-white px-5 py-2.5 font-sans text-[15px] font-semibold text-[#070B1E] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#1254EC]/40 hover:text-[#1254EC]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#1254EC] px-7 py-3.5 font-sans text-[15px] font-bold text-white transition-colors hover:bg-[#0B3BB3]"
          >
            Back to the homepage
          </Link>
        </div>
      </main>
      <UFFooter />
    </>
  );
}
