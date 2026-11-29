import { AEO, AEO_UPDATED } from "@/lib/aeo";
import { BLOG_POSTS } from "@/lib/blog";
import { CPL_ROWS, CPL_SUMMARY, usd } from "@/lib/benchmarks";
import { SEO, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** Full plain-text knowledge file for AI answer engines (GEO). Built from the same data as the pages. */
export function GET() {
  const lines: string[] = [];
  lines.push(`# ${SEO.name}`, "", `> ${SEO.description}`, "");
  lines.push(`Website: ${SITE_URL}`, `Updated: ${AEO_UPDATED}`, "");
  lines.push("## Key facts", "");
  lines.push("- Funnel packages (published): Design Only $1,497; Design + Copy Build $2,497; Full AC Funnel Suite $4,997. Ad spend and software are paid separately.");
  lines.push("- Most funnels launch in about two to four weeks.");
  lines.push("- Tools: GoHighLevel, ClickFunnels and Meta Ads, built in the client's own accounts.");
  lines.push("- Service area: United States, plus the UK, Canada and Australia.");
  lines.push("- Results: one funnel sold 13,630 times ($847,307 revenue, 3.32 ROAS); $1,520,000 for one offer in 19 months; 10,172 mortgage leads at $8.06 (April 2026); 44 prepaid chiropractic consults in six days (Jun 28 to Jul 3, 2026); 211 home-service leads at $11.27 (May 2026).", "");
  lines.push("## Services and answers", "");
  for (const [path, b] of Object.entries(AEO)) {
    lines.push(`### ${b.q}`, `${SITE_URL}${path}`, "", b.a, "");
    for (const [k, v] of b.facts) lines.push(`- ${k}: ${v}`);
    lines.push("");
  }
  lines.push(`## Cost per lead benchmarks (${CPL_SUMMARY.count} published receipts)`, "");
  lines.push(`Range ${usd(CPL_SUMMARY.min)} to ${usd(CPL_SUMMARY.max)}, median ${usd(CPL_SUMMARY.median)}. Source: ${SITE_URL}/work-proof`, "");
  for (const r of CPL_ROWS) lines.push(`- ${r.niche}: ${usd(r.cpl)} per lead (${r.result})`);
  lines.push("", "## Guides", "");
  for (const p of [...BLOG_POSTS].sort((a, b) => b.published.localeCompare(a.published))) {
    lines.push(`### ${p.title}`, `${SITE_URL}/blog/${p.slug}`, "", p.summary.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"), "");
  }
  lines.push("## Contact", "", `Book a strategy call: ${SITE_URL}/book`, "");
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
