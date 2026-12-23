# Daily SEO run: milliondollarfunnels.us

Schedule: two runs a day, 10:00 and 22:00 Asia/Karachi, from 24 Dec 2026 (owner, 23 Dec: "after every 12 hours").
Status: scheduled on 23 Dec 2026 (owner approved), one scheduled task firing at 10:00 and 22:00 Asia/Karachi into the SEO chat.

## Two runs a day
- Morning (10:00): the full prompt below.
- Evening (22:00): first write a short plan (seo-ops/daily/YYYY-MM-DD-evening-prompt.md) from what the morning run
  left open, seo-ops/plan.md and fresh data, then carry it out with the same build, live checks and report.
- How much: as much good work as fits in each run, quality before volume. Every daily or 7-day limit (URL clean-ups,
  pages improved, Indexing API URLs, the 7-day page rule) counts for both runs together. If nothing useful is left,
  say so and stop.
- Log each run separately in seo-ops/log.md and seo-ops/daily.

## Prompt

Daily SEO for milliondollarfunnels.us only.

0. FIRST: write today's detailed SEO prompt from fresh Search Console data, seo-ops/plan.md and seo-ops/log.md.
   For each page give the URL, main keyword, current position and impressions, the exact changes to make and the
   checks to pass. Save it as seo-ops/daily/YYYY-MM-DD-prompt.md, then carry it out. If a newer SEO prompt was pasted
   in the chat, that one goes first.
1. Read seo-ops/log.md and plan.md; create them if missing.
2. Search Console, last 7 days against the 7 before. Free tools only, no guessed numbers.
3. Clean up to 30 URLs; only approved plan actions.
4. Improve up to 3 pages at position 4 to 30 with the most impressions: title, description, 40 to 60 word answer,
   missing subtopics, FAQs with schema, 3 internal links in.
5. Fix search intent on 1 page. If all that is done, add 1 new buyer-keyword page.
6. LIVE AND WITHOUT ERRORS: build and all checks must pass before shipping. Deploy the same day, then open every
   changed page and the homepage on the live site: status 200, right title and canonical, valid schema, no broken
   links, no console errors, mobile and desktop layout fine. If something is wrong, fix it or restore the previous
   version in the same run and check again. Anything still waiting for approval stays unshipped.
6b. GOOGLE INDEXING (after the live check): submit up to 10 URLs of this site a day with the Google Indexing API
   (URL_UPDATED). For this step only, this replaces the "No Google Indexing API" rule.
   - Pick: pages changed or added that day first, then sitemap pages Google has not indexed yet, most important
     first. Only URLs that return 200, are indexable and are self-canonical. Do not resend a URL within 7 days
     unless it changed.
   - Key: read the service account JSON only from the environment variable GOOGLE_INDEXER_KEY. Never ask for it in
     chat, and never print, log or commit it. If the variable is missing, skip this step and say so under "Needs you".
   - Errors: on 403 stop and report that the service account needs owner access to this site in Search Console.
     On 429 stop for the day. Do not look for another key or another way in.
   - Report: list each URL sent with Google's answer. Sent does not mean indexed: check earlier URLs with URL
     Inspection where possible, and log results in seo-ops/log.md.
7. IndexNow, log in seo-ops/daily, report with a "Needs you" list. Mondays add positions.
8. REPORT: per page say "live and checked" or exactly what stopped it. Never call a page live without opening it.

RULES: the chat's standing rules win where stricter. White hat only. No page edited twice in 7 days, except bug
fixes and internal links. One main keyword per page. Real facts only. No em or en dashes. No links to or from other
clients' sites. No templated location pages. No Google Indexing API. Ask before any redirect, noindex, deletion,
URL change, or robots.txt, theme, DNS or Search Console setting.
The only exception to "No Google Indexing API" is step 6b above.
