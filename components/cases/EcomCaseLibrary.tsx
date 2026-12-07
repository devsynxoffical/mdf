"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { type CaseItem } from "@/lib/data/cases";
import { ECOM_CASES, ecomFigures, ecomHref } from "@/lib/caseSlugs";
import { dims } from "@/lib/imgDims";

/** Chip label on the case hub -> filter on this page (?niche= or ?q=). */
export const ECOM_CHIPS: { label: string; query: string }[] = [
  { label: "Apparel", query: "niche=Apparel%20%26%20Fashion%20DTC" },
  { label: "Supplements", query: "niche=DTC%20Supplements%20%26%20Nutrition" },
  { label: "Beauty & Skincare", query: "niche=Beauty%20%26%20Skincare" },
  { label: "Jewelry", query: "q=jewelry" },
  { label: "DTC Brands", query: "niche=DTC%20Performance%20Brand" },
  { label: "Dropshipping", query: "q=dropshipping" },
];

/** eCommerce and DTC case library: filters, search and a grid; each card opens its own case page. */
/** Figures the client post itself states (see lib/caseSlugs). */
const figs = (c: CaseItem) => ecomFigures(c);

export default function EcomCaseLibrary() {
  const rawItems: CaseItem[] = ECOM_CASES;
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  // Deep links from the case hub chips: /cases/ecommerce?niche=... or ?q=...
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const niche = p.get("niche");
    const q = p.get("q");
    if (niche) setFilter(niche);
    if (q) setSearchQuery(q);
  }, []);

  const niches = useMemo(() => {
    const counts: Record<string, number> = {};
    rawItems.forEach((c) => {
      counts[c.nic] = (counts[c.nic] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([nic]) => nic);
  }, [rawItems]);

  const filterOptions = useMemo(
    () => [
      { id: "all", label: "All Cases", count: rawItems.length },
      { id: "video", label: "Video Proofs", count: rawItems.filter((c) => c.type === "video").length },
      { id: "image", label: "Breakdowns", count: rawItems.filter((c) => c.type === "image").length },
      ...niches.map((nic) => ({ id: nic, label: nic, count: rawItems.filter((c) => c.nic === nic).length })),
    ],
    [rawItems, niches]
  );

  const filteredCases = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return rawItems.filter((c) => {
      const matchFilter = filter === "all" || c.type === filter || c.nic === filter;
      if (!matchFilter) return false;
      if (!q) return true;
      return `${c.t} ${c.nic} ${c.rev} ${c.ro || ""} ${c.cap}`.toLowerCase().includes(q);
    });
  }, [rawItems, filter, searchQuery]);

  const displayedCases = useMemo(() => filteredCases.slice(0, visibleCount), [filteredCases, visibleCount]);


  return (
    <section className="mdf-case-hub !pt-12" id="ecommerce-cases">
      {/* Filter and Search Bar */}
      <div className="mdf-cfil">
        <div className="mdf-cchips">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={filter === opt.id ? "on" : ""}
              onClick={() => {
                setFilter(opt.id);
                setVisibleCount(12);
              }}
            >
              {opt.label}
              <b>{opt.count}</b>
            </button>
          ))}
        </div>

        <label className="mdf-csrch">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            placeholder="Search revenue, niche, or keyword..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(12);
            }}
          />
        </label>
      </div>

      {/* Grid of Case Cards */}
      <div className="mdf-cgrid">
        {displayedCases.map((c) => (
          <Link key={c.id} href={ecomHref(c)} className="mdf-ck">
            <div className="mdf-ck-im">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="blur"
                src={`/img/cs2/${c.id}.webp`} {...dims(`/img/cs2/${c.id}.webp`)}
                alt=""
                aria-hidden="true"
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="mn"
                src={`/img/cs2/${c.id}.webp`} {...dims(`/img/cs2/${c.id}.webp`)}
                alt={`${c.nic} proof`}
                loading="lazy"
              />
              {c.type === "video" && (
                <span className="vb">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Video
                </span>
              )}
            </div>

            <div className="mdf-ck-tx">
              <div>
                <span className="tg">{c.nic}</span>
                <h3>{c.t}</h3>
                {figs(c)[1] && (
                  <span className="text-xs text-slate-500 font-mono block mb-1">
                    {figs(c)[1].value} {figs(c)[1].label}
                  </span>
                )}
              </div>

              <div className="fig">
                <div>
                  <b>{figs(c)[0]?.value ?? (c.type === "video" ? "Video" : "Dashboard")}</b>
                  <span>{figs(c)[0]?.label ?? "case proof"}</span>
                </div>
                <span className="text-[#1254EC] text-[12.5px] font-semibold whitespace-nowrap">Read case →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredCases.length === 0 && (
        <div className="text-center py-16 text-slate-600 font-sans">
          No case studies match that search term. Try another niche or keyword.
        </div>
      )}

      {/* Load More Pagination */}
      {filteredCases.length > 0 && (
        <div className="mdf-cmore">
          {visibleCount < filteredCases.length && (
            <button
              type="button"
              className="mdf-btn-primary"
              onClick={() => setVisibleCount((prev) => Math.min(filteredCases.length, prev + 12))}
            >
              Load more case studies <i>&#8599;</i>
            </button>
          )}
          <span className="font-mono text-xs text-slate-500">
            Showing {Math.min(visibleCount, filteredCases.length)} of {filteredCases.length} verified results
          </span>
        </div>
      )}

    </section>
  );
}
