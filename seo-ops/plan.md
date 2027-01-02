# SEO plan: milliondollarfunnels.us

Actions wait here until approved. Anything marked "Needs approval" is not done.

## Day 0 audit (2 Jan 2027, prompt version 2)
Data: Search Console 3 Oct 2026 to 1 Jan 2027 (seo-ops/data/), a crawl of all 325 built pages (seo-ops/pages.csv),
the keyword map (seo-ops/keywords.csv) and Lighthouse mobile on the live site.
Last 3 months: 11,813 impressions, 20 clicks. Desktop 10,143 impressions at position 60.7, mobile 1,504 at 45.6.
USA 9,462 impressions at 61.3, India 292 at 20.6, Australia 260 at 42.4.

### Status of the technical crawl
| Check | Result |
|---|---|
| robots.txt | Allows all, blocks only /api/. GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended allowed. References the sitemap. Lighthouse flags the 2 "Content-Signal" lines as unknown directives; Google ignores them. |
| Sitemap | 131 URLs, all 200, index follow, self canonical. 325 built pages: 133 indexable, 192 noindex. The only indexable pages missing from it are 2 stray files (below). |
| Canonicals | Every indexable page is self canonical except the 2 stray files, which point to /. |
| Titles | No duplicates. Over 60 characters: /blog/clickfunnels-pricing (66), /blog/what-is-gohighlevel (62), /work-proof/tracking-and-capi-9-3-10-match-quality (63). /services/missed-call-text-back (61) fixed today. |
| Descriptions | /contact (180) fixed today. /blog/what-is-a-vsl (165) fixed when it unlocks (3 Jan). |
| H1 | Exactly one H1 on every indexable page. |
| Rendering | Static HTML export: header nav (49 links), footer (66 links) and body content are in the server HTML. |
| Internal links | Only 2 orphans (the stray files). Money page with under 5 content links in: /services/skool-community-funnels (3, now 4). No "click here" or "read more" anchors. |
| Schema | Organization + ProfessionalService with 4 sameAs profiles and founder on every page; BreadcrumbList on all indexable pages except 6; FAQPage, Article, Service where relevant. All JSON-LD parses. |
| NAP | One phone (+1 331 284 3670) and one email (hello@milliondollarfunnels.us) across all 133 indexable pages. India number only on /contact, as set. |
| llms.txt | Live, 160 lines: services, prices, results, contact, profiles. |
| Lighthouse mobile | / 92 (LCP 2.8 s, CLS 0.03), /sales-funnel-agency, /services/done-for-you-sales-funnels, /lead-generation, /services 97 (LCP 2.1 s, CLS 0), /funnels 74 (LCP 6.1 s, image #fimg2). SEO 92 on all (robots.txt lines only). Unused JS about 143 to 168 KiB. |
| Images | 129 image tags without width and height (mostly /workprof/*.webp), 67 PNG or JPG tags (testimonial video posters, hero icons), 162 logo tags with empty alt. |

### Thin and duplicate templates (share of 8-word phrases repeated in sibling pages)
- Country and state pages (8 indexable): 47% to 63% shared, 502 to 949 unique words. Over the 40% limit.
- Industry pages over 40%: electricians 49%, lawn-care 44%, med-spa 43%, pressure-washing 42%.
- Service pages over 40%: ai-appointment-setter 42% (567 unique words), application-funnels 42%, client-acquisition-system 41%, marketing-automation-agency 43%.
- Work-proof detail pages (41): 28% to 32% shared, 529 to 599 unique words each. Under 600, but each is a verified result, so keep.

### Cannibalisation (67 queries where 2 or more pages get impressions)
| Query | Pages (impressions at position) | Winner | Action |
|---|---|---|---|
| lead generation funnel (416) | what-is-a-lead-generation-funnel 369 at 54.7, how-to-create-a-lead-generation-funnel 47 at 81.6 | what-is-a-lead-generation-funnel | Re-target the how-to guide to "how to create a lead generation funnel" and link it to the winner. No merge. |
| sales funnel agency (176) | /sales-funnel-agency 79 at 71.1, /locations/united-states 53 at 84.3, /blog/funnel-builder-vs-agency 44 at 38.0 | /sales-funnel-agency | Blog re-targeted today. Country pages: see Noindex. |
| sales funnel services, marketing funnel agency, sales funnel design agency | /sales-funnel-agency plus /locations/united-kingdom and /locations/united-states | /sales-funnel-agency | Same. |
| mortgage sales funnel (174), mortgage lead funnel (136) | /lead-generation/mortgage plus real-estate, /funnels, /work-proof | /lead-generation/mortgage | Add "mortgage sales funnel" section when it unlocks. |
| done for you sales funnel(s) (157) | /services/done-for-you-sales-funnels, /sales-funnel-agency, / | /services/done-for-you-sales-funnels | Keep; link from / and /sales-funnel-agency with that anchor. |
| home builder sales funnel(s) (120) | home-improvement, construction, real-estate | /lead-generation/construction | Add a home builder section to construction when it unlocks (8 Jan). |
| vsl funnel (80) | /blog/what-is-a-vsl 62 at 49.2, /services/vsl-funnels 18 at 76.7 | /services/vsl-funnels (buyer) | Link the blog to the service page with the anchor "VSL funnel". |
| sales funnel for coaches (81) | coaches service 72, /blog/coaching-business 9 | coaches service | Already linked. |

### Keep and improve (priority order, money pages first)
1. /services/done-for-you-sales-funnels: 210 impressions, 40.2. Process, timeline, inclusions, price range, cases, FAQ. Eligible now.
2. /sales-funnel-agency: 1,126 impressions, 77.0. Unlocks 3 Jan.
3. /blog/clickfunnels-pricing: position 5.5 for "clickfunnels pricing", 0 clicks. Title to 60 characters with 2027 and a table at the top; prices re-checked on clickfunnels.com first. Unlocks 6 Jan.
4. /blog/how-much-does-a-sales-funnel-cost: 217 impressions, 42.9. Unlocks 8 Jan.
5. /blog/sales-funnel-examples: 294 impressions, 43.9 ("sales funnel ideas" at 28.5). Eligible now.
6. /blog/what-is-a-vsl: 532 impressions, 39.6. Unlocks 3 Jan.
7. /lead-generation/mortgage (440, 63.2), /lead-generation/home-improvement (434, 72.3), /lead-generation/construction (709, 81.3).
8. /blog/what-is-a-lead-generation-funnel: 1,700 impressions, 51.8. Unlocks 8 Jan.

### Merge
- None proposed. Each overlap above is solved by re-targeting and links, with no URL change.

### Noindex (Needs approval)
- The 8 indexable country and state pages (/locations/australia, canada, germany, united-arab-emirates, united-kingdom,
  united-states, united-states/florida, united-states/texas): 47% to 63% shared text and they pull "sales funnel agency"
  impressions away from /sales-funnel-agency at positions 75 to 98. Option B: keep them and write unique local content.
- /lusion_standalone and /downloads/glass-window-marquee-showcase/vanilla-html/index: stray template files in public/,
  indexable, canonical to /, and /lusion_standalone shows another company's email addresses. Proposal: delete both files
  (or noindex). Needs approval.

### Return 410 and redirects
- None yet. Needs the Search Console 404 and "Crawled, not indexed" exports (see data/README.md).

### Missing pages to create
- None proposed. Every buyer query in Search Console maps to an existing page, and the standing rule is no new service pages.
  Volume and difficulty are missing (OpenSEO and Semrush have no credits left), so no new topic list yet.

### Technical fixes (no deletes or moves, can run in the daily loop)
- Width and height on the 129 image tags, starting with /workprof/*.webp.
- Alt text "Million Dollar Funnel" on the logo image (162 tags with empty alt).
- /funnels: LCP 6.1 s from image #fimg2. Preload or lighter image.
- Colour contrast on small 12 px labels on / and table headers on /sales-funnel-agency.
- BreadcrumbList on the 6 indexable pages without it.
- Titles over 60 characters on the 3 pages above, when each unlocks.

### Competitor check (4.5): blocked
- Needs live top 5 results for the 10 buyer keywords. OpenSEO (0 credits) and Semrush (0 API units) cannot run it.
  Needs you: add credits to one of them, or approve a manual check from your own browser.

## Rules in force
- Free tools only, real figures only, no em or en dashes.
- No page edited twice in 7 days, except bug fixes and internal links.
- Prompt version 2 (2 Jan 2027): one git commit per change, no Google Indexing API, ask before more than 1 new page a day.
- One main keyword per page. No templated location pages. No Google Indexing API.
- Ask before any redirect, noindex, deletion, URL change, robots.txt, theme, DNS or Search Console setting.

## Sitemap and broken URLs (checked 23 Dec 2026)
- Live sitemap: 132 URLs. All 132 return 200, carry "index, follow" and are self-canonical.
  No 404, redirect or noindex URL is in the sitemap, so nothing had to be removed.
- Internal links on indexable pages: 0 broken links, 0 links to redirected URLs.
- The 28 x 404, 31 x redirect and 36 x noindex counts come from the Search Console Page indexing report.
  Those URLs are not in the sitemap and the report's URL lists cannot be read through the API.
  **Needs you:** export the three lists from Search Console (Indexing > Pages > each reason > Export) and paste them here,
  so each 404 can get a proposed 301.

### Suggested 301s (Needs approval)
- None yet. Proposals will be added once the 404 export is in.

## Open questions (Needs approval)
1. 155 noindexed city and state pages are linked from /locations and the country hubs. They stay noindex by design
   (16 Dec audit). Options: keep the hub links for visitors (current), or remove the hub links so crawl budget goes
   to indexable pages. No change until approved.

## Scheduled page work
| Page | Earliest edit | Task |
|---|---|---|
| /blog/what-is-a-vsl | 27 Dec (last edited 20 Dec) | Direct answer, examples, FAQ schema, link to /services/vsl-funnels |
| /sales-funnel-agency | 27 Dec (last edited 20 Dec) | Money page: process, published pricing, case results, in-house comparison, FAQ |

## Done
- 23 Dec: internal links from noindexed sister-site teasers removed (personal injury, roofing); see log.md.
