"use client";

import Link from "next/link";
import { WORK_PROOF } from "@/lib/workproof";
import { workProofHref } from "@/lib/caseSlugs";
import { playTick } from "@/components/audio/SoundToggle";
import { dims } from "@/lib/imgDims";

/**
 * Real campaign receipts & pipeline ROI, shown inside the Lead Generation card:
 * one auto-scrolling row of Work Proof receipts that pauses on hover. Each receipt
 * opens its own case study page.
 */
export default function LeadReceiptsStrip() {
  return (
    <div className="mdf-receipts">
      <div className="mdf-receipts-row marquee-row">
        <div className="marquee-track-left flex w-max gap-3" style={{ "--marquee-duration": "120s" } as React.CSSProperties}>
          {[0, 1].map((loop) =>
            WORK_PROOF.map((item) => (
              <Link
                key={`${item.id}-${loop}`}
                href={workProofHref(item)}
                className="mdf-receipt block"
                aria-hidden={loop === 1 ? true : undefined}
                tabIndex={loop === 1 ? -1 : 0}
                aria-label={loop === 0 ? `Case study: ${item.niche}, ${item.metric} ${item.metricLabel}` : undefined}
                onClick={() => playTick()}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src} {...dims(item.src)}
                  alt={loop === 0 ? `${item.niche}, ${item.metric} ${item.metricLabel}` : ""}
                  loading="lazy"
                  decoding="async"
                />
                <span className="mdf-receipt-metric">
                  <b>{item.metric}</b> {item.metricLabel}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
      <p className="mdf-receipts-cap">
        <span>Real campaign receipts &amp; pipeline ROI</span>
        <span>
          {WORK_PROOF.length} verified · click any receipt for its case study
        </span>
      </p>
    </div>
  );
}
