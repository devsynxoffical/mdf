import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BLOG_POSTS } from "@/lib/blog";
import { FAQS_DATA } from "@/lib/homeFaq";
import { ACTIVE_INDUSTRIES } from "@/lib/industries";
import { SEO, SITE_URL, STATIC_ROUTES, absoluteUrl } from "@/lib/seo";
import { SERVICE_CATALOG } from "@/lib/serviceCatalog";
import { SERVICE_LANDINGS } from "@/lib/serviceLandings";
import { SERVICE_PAGES } from "@/lib/services";
import { PROCESS_STEPS, SITE, SOCIALS } from "@/lib/site";

/**
 * Plain data about the business for AI agents: the Markdown homepage (/index.md),
 * the MCP server (/mcp) and its server card all read from here.
 */
export const BUSINESS = {
  name: SEO.name,
  url: SITE_URL,
  description: SEO.description,
  tagline: SEO.tagline,
  founded: "2024",
  founder: "Vaishali Kapoor",
  email: SITE.email,
  phone: SITE.phone,
  whatsapp: SITE.whatsapp,
  bookCall: absoluteUrl("/book"),
  contactPage: absoluteUrl("/contact"),
  priceRange: SEO.priceRange,
  areaServed: SEO.areaServed,
  socialProfiles: Object.fromEntries(SOCIALS.map((s) => [s.label, s.href])),
};

export const SERVICES_LIST = SERVICE_CATALOG.map((s) => ({ name: s.name, description: s.desc, url: absoluteUrl(s.href) }));

export const PROCESS = PROCESS_STEPS.map((s) => ({ step: s.num, title: s.title, summary: s.body, includes: s.details }));

export const HOME_FAQ = FAQS_DATA.map((f) => ({ q: f.q, a: f.a }));

/** Every main page with a one-line description, for search. */
export function sitePages() {
  const pages: { title: string; url: string; description: string; type: string }[] = [];
  for (const r of STATIC_ROUTES) pages.push({ title: r.path === "/" ? SEO.name : r.path.slice(1).replace(/[-/]/g, " "), url: absoluteUrl(r.path), description: "", type: "page" });
  for (const s of SERVICE_PAGES) pages.push({ title: s.name, url: absoluteUrl(`/services/${s.slug}`), description: s.metaDescription, type: "service" });
  for (const s of SERVICE_LANDINGS) pages.push({ title: s.name, url: absoluteUrl(`/services/${s.slug}`), description: s.metaDescription, type: "service" });
  for (const i of ACTIVE_INDUSTRIES) pages.push({ title: `${i.name} lead generation`, url: absoluteUrl(`/lead-generation/${i.slug}`), description: i.metaDescription, type: "industry" });
  for (const b of BLOG_POSTS) pages.push({ title: b.title, url: absoluteUrl(`/blog/${b.slug}`), description: b.metaDescription, type: "guide" });
  pages.push({ title: "Contact", url: BUSINESS.contactPage, description: `Email ${SITE.email}, WhatsApp ${SITE.phoneDisplay} (US) or ${SITE.phoneIndiaDisplay} (India), or book a strategy call.`, type: "page" });
  return pages;
}

/** The hand-written llms.txt, minus its title block. */
export function llmsBody(): string {
  const txt = readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8");
  const i = txt.indexOf("\n## ");
  return i >= 0 ? txt.slice(i + 1) : txt;
}

/** Markdown version of the homepage, served to agents that send Accept: text/markdown. */
export function homeMarkdown(): string {
  const L: string[] = [];
  L.push(`# ${SEO.name}: Done-For-You Sales Funnel Agency`, "", `> ${SEO.description}`, "");
  L.push(
    "## Contact",
    "",
    `- Book a 15 to 20 minute strategy call: ${BUSINESS.bookCall}`,
    `- Email: ${SITE.email}`,
    `- Phone and WhatsApp (US): ${SITE.phoneDisplay} (${SITE.whatsapp})`,
    `- Phone and WhatsApp (India): ${SITE.phoneIndiaDisplay} (${SITE.whatsappIndia})`,
    `- Contact page: ${BUSINESS.contactPage}`,
    "",
    "## Official profiles (Million Dollar Media)",
    "",
    ...SOCIALS.map((s) => `- ${s.label}: ${s.href}`),
    "",
  );
  L.push("## What we do: Traffic in, customers out", "", "We build the complete conversion journey, from the first click to the booked appointment: strategy, funnel development, automation, qualification and follow-up.", "");
  for (const s of SERVICES_LIST) L.push(`- [${s.name}](${s.url}): ${s.description}`);
  L.push("", "## The process: start to finish", "");
  for (const p of PROCESS) L.push(`${Number(p.step)}. **${p.title}.** ${p.summary} Includes: ${p.includes.join("; ")}.`);
  L.push("", "## Frequently asked questions", "");
  for (const f of HOME_FAQ) L.push(`**${f.q}**`, "", f.a, "");
  L.push(llmsBody().trim(), "");
  return L.join("\n");
}
