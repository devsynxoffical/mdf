import { AEO, AEO_UPDATED } from "@/lib/aeo";
import { BLOG_POSTS } from "@/lib/blog";
import { CPL_ROWS, CPL_SUMMARY, usd } from "@/lib/benchmarks";
import { ACTIVE_INDUSTRIES } from "@/lib/industries";
import { SERVICE_LANDINGS } from "@/lib/serviceLandings";
import { SERVICE_PAGES } from "@/lib/services";
import { SEO, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();

/**
 * Full plain-text knowledge file for AI answer engines (GEO): clean text of the main
 * service, industry and guide pages, built from the same data as the pages.
 */
export function GET() {
  const L: string[] = [];
  const faq = (items: { q: string; a: string }[]) => {
    if (!items.length) return;
    L.push("FAQ:");
    for (const f of items) L.push(`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`);
    L.push("");
  };
  const answer = (path: string) => {
    const b = AEO[path];
    if (!b) return;
    L.push(`Short answer (${b.q}): ${b.a}`);
    for (const [k, v] of b.facts) L.push(`- ${k}: ${v}`);
    L.push("");
  };

  L.push(`# ${SEO.name}`, "", `> ${SEO.description}`, "", `Website: ${SITE_URL}`, `Updated: ${AEO_UPDATED}`, "");
  L.push("## Key facts", "");
  L.push("- Funnel packages (published): Design Only $1,497; Design + Copy Build $2,497; Full AC Funnel Suite $4,997. Ad spend and software are paid separately.");
  L.push("- Most funnels launch in about two to four weeks; full installs are live on real traffic in three to four weeks.");
  L.push("- Tools: GoHighLevel, ClickFunnels and Meta Ads, built in the client's own accounts.");
  L.push("- Service area: United States, plus the UK, Canada and Australia.");
  L.push("- One coaching funnel sold 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend (Million Dollar Funnel case study).");
  L.push("- One offer reached $1,520,000 in 19 months with a VSL funnel and automated follow-up (Million Dollar Funnel case study).");
  L.push("- A mortgage funnel brought 10,172 leads in April 2026 at $8.06 per lead (client ad account receipt).");
  L.push("- A US chiropractic clinic sold 44 prepaid consults worth $6,153 on $1,714 of ad spend from Jun 28 to Jul 3, 2026 (client ad account receipt).");
  L.push("- A Florida home-services company got 211 leads at $11.27 each from May 9 to 15, 2026 (client ad account receipt).", "");

  L.push(`## Cost per lead benchmarks (${CPL_SUMMARY.count} published receipts)`, "");
  L.push(`Across ${CPL_SUMMARY.count} Meta Ads receipts published on ${SITE_URL}/work-proof, cost per lead ranged from ${usd(CPL_SUMMARY.min)} to ${usd(CPL_SUMMARY.max)}, with a median of ${usd(CPL_SUMMARY.median)}.`);
  for (const r of CPL_ROWS) L.push(`- ${r.niche}: ${usd(r.cpl)} per lead (${r.result}).`);
  L.push("");

  L.push("## Services", "");
  for (const s of SERVICE_LANDINGS) {
    const path = `/services/${s.slug}`;
    L.push(`### ${s.h1}`, `${SITE_URL}${path}`, "", plain(s.intro), "");
    answer(path);
    L.push("How it works:");
    s.steps.forEach((st, i) => L.push(`${i + 1}. ${st.title}: ${plain(st.body)}`));
    L.push("");
    if (s.caseResult) L.push(`Result: ${plain(s.caseResult.body)}`, "");
    faq(s.faq);
  }
  for (const s of SERVICE_PAGES) {
    const path = `/services/${s.slug}`;
    L.push(`### ${s.h1}`, `${SITE_URL}${path}`, "", plain(s.intro), "");
    answer(path);
    for (const sec of s.sections) {
      L.push(`${sec.heading}:`, ...sec.body.map(plain));
      if (sec.bullets) L.push(...sec.bullets.map((b) => `- ${plain(b)}`));
      L.push("");
    }
    faq(s.faq);
  }

  L.push("## Lead generation funnels by industry", "");
  for (const s of ACTIVE_INDUSTRIES) {
    const path = `/lead-generation/${s.slug}`;
    L.push(`### ${s.h1}`, `${SITE_URL}${path}`, "", plain(s.intro), "");
    answer(path);
    L.push("How it works:");
    s.steps.forEach((st, i) => L.push(`${i + 1}. ${st.title}: ${plain(st.body)}`));
    L.push("");
    if (s.caseResult) L.push(`Result: ${plain(s.caseResult.body)}`, "");
    faq(s.faq);
  }

  L.push("## Guides", "");
  for (const p of [...BLOG_POSTS].sort((a, b) => b.published.localeCompare(a.published))) {
    L.push(`### ${p.title}`, `${SITE_URL}/blog/${p.slug}`, `Published ${p.published}${p.updated ? `, updated ${p.updated}` : ""}`, "", `Short answer: ${plain(p.summary)}`, "");
    for (const b of p.blocks) {
      if (b.type === "h2" || b.type === "h3") L.push(`${b.text}:`);
      else if (b.type === "p") L.push(plain(b.text));
      else if (b.type === "ul" || b.type === "ol") L.push(...b.items.map((x, i) => (b.type === "ol" ? `${i + 1}. ` : "- ") + plain(x)));
      else if (b.type === "table") {
        L.push(b.columns.join(" | "));
        for (const r of b.rows) L.push(r.join(" | "));
      }
    }
    L.push("");
    faq(p.faq);
  }
  L.push("## Contact", "", `Book a strategy call: ${SITE_URL}/book`, "");
  return new Response(L.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
