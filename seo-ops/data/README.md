# Search Console data (3 Oct 2026 to 1 Jan 2027)

Pulled on 2 Jan 2027 through the connected Search Console API (OpenSEO), not the UI export.
- Queries.csv: queries with 2+ impressions (707 rows).
- QueriesByPage.csv: query and page pairs with 3+ impressions (611 rows). Used for cannibalisation.
- Devices.csv: all devices. Countries.csv: the 8 countries with the most impressions.
- Pages: page totals are in seo-ops/pages.csv (gsc_impressions, gsc_position columns).

Missing, needs the owner: the Page indexing lists (Crawled, not indexed / Discovered, not indexed /
Duplicate / Alternate page with canonical / Not found 404 / Excluded by noindex). The API cannot read them.
Export each from Search Console > Indexing > Pages > reason > Export, and drop the CSVs here.
