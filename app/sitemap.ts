import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/cases";
import { SERVICE_PAGES } from "@/lib/services";
import { BLOG_POSTS } from "@/lib/blog";
import { ACTIVE_INDUSTRIES as INDUSTRIES } from "@/lib/industries";
import { SERVICE_LANDINGS } from "@/lib/serviceLandings";
import { STATIC_ROUTES, absoluteUrl } from "@/lib/seo";
import { COUNTRIES, countryPath, indexablePlace, placePath } from "@/lib/locations";
import { WORK_PROOF } from "@/lib/workproof";
import { workProofHref } from "@/lib/caseSlugs";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

/** Last real change of the page's source files (git), so lastmod is honest instead of the build time. */
function lastChange(files: string[]): Date {
  try {
    const out = execSync(`git log -1 --format=%cI -- ${files.join(" ")}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (out) return new Date(out);
  } catch {}
  return new Date();
}


/** Last change of one entry's own block in a data file, found from its `slug: "..."` line to the next entry. */
function lastBlockChange(file: string, slug: string, fallback: Date): Date {
  try {
    const lines = readFileSync(file, "utf8").split("\n");
    const start = lines.findIndex((l) => l.trim() === `slug: "${slug}",`);
    if (start < 0) return fallback;
    const indent = lines[start].length - lines[start].trimStart().length;
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++) {
      const l = lines[i];
      if (l.trim().startsWith('slug: "') && l.length - l.trimStart().length === indent) { end = i - 1; break; }
    }
    const out = execSync(`git log -1 -s --format=%cI -L ${start + 1},${end}:${file}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (out) return new Date(out.split("\n")[0]);
  } catch {}
  return fallback;
}

const staticFile = (path: string) => (path === "/" ? "app/page.tsx" : `app${path}/page.tsx`);

export default function sitemap(): MetadataRoute.Sitemap {
  const services = lastChange(["lib/services.ts"]);
  const landings = lastChange(["lib/serviceLandings.ts"]);
  const industries = lastChange(["lib/industries.ts"]);
  const locations = lastChange(["lib/locations.ts"]);
  const cases = lastChange(["lib/cases.ts", "lib/caseSlugs.ts", "components/cases"]);
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [
    ...STATIC_ROUTES.map((r) => ({
      url: absoluteUrl(r.path),
      lastModified: lastChange([staticFile(r.path)]),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...SERVICE_PAGES.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified: lastBlockChange("lib/services.ts", s.slug, services),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...SERVICE_LANDINGS.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified: lastBlockChange("lib/serviceLandings.ts", s.slug, landings),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...INDUSTRIES.map((i) => ({
      url: absoluteUrl(`/lead-generation/${i.slug}`),
      lastModified: lastBlockChange("lib/industries.ts", i.slug, industries),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...COUNTRIES.flatMap((c) => [
      { url: absoluteUrl(countryPath(c)), lastModified: locations, changeFrequency: "monthly" as const, priority: 0.8 },
      ...c.places.filter(indexablePlace).map((p) => ({ url: absoluteUrl(placePath(c, p)), lastModified: locations, changeFrequency: "monthly" as const, priority: 0.7 })),
    ]),
    ...WORK_PROOF.map((w) => ({
      url: absoluteUrl(workProofHref(w)),
      lastModified: lastChange(["lib/data/workProofContent.json", "lib/workproof.ts"]),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...BLOG_POSTS.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.updated ?? p.published),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...CASE_STUDIES.map((c) => ({
      url: absoluteUrl(`/cases/${c.slug}`),
      lastModified: cases,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
  return entries.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
