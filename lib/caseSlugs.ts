/**
 * URLs and cleaned copy for the single case pages:
 *   /work-proof/<slug>        one page per verified ad or CRM receipt
 *   /cases/ecommerce/<slug>   one page per eCommerce or DTC result
 * Light on purpose: the grids (client components) import it to link to the pages.
 */
import { WORK_PROOF, type WorkProofItem } from "@/lib/workproof";
import { CASES, type CaseItem } from "@/lib/data/cases";

export function slugify(text: string, maxWords = 9): string {
  return text
    .toLowerCase()
    .replace(/\$([\d,.]+)\s*k\b/g, "$1k")
    .replace(/[$,]/g, "")
    .replace(/(\d)\.(\d)/g, "$1-$2")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .slice(0, maxWords)
    .join("-")
    .replace(/(-(and|the|of|in|on|to|a|for|with|our|that|s))+$/, "");
}

function uniqueSlugs<T>(items: T[], base: (item: T) => string, fallback: (item: T) => string): Map<T, string> {
  const seen = new Set<string>();
  const out = new Map<T, string>();
  for (const item of items) {
    let s = base(item) || fallback(item);
    if (seen.has(s)) s = `${s}-${fallback(item)}`;
    seen.add(s);
    out.set(item, s);
  }
  return out;
}

/* ---------------- Work Proof receipts ---------------- */

const WP_SLUGS = uniqueSlugs<WorkProofItem>(
  WORK_PROOF,
  (w) => slugify(`${w.niche} ${w.metric} ${w.metricLabel.split("·")[0]}`, 8),
  (w) => w.id
);

export function workProofSlug(item: WorkProofItem): string {
  return WP_SLUGS.get(WORK_PROOF.find((w) => w.id === item.id)!) ?? item.id;
}

export function workProofHref(item: WorkProofItem): string {
  return `/work-proof/${workProofSlug(item)}`;
}

export function getWorkProofBySlug(slug: string): WorkProofItem | undefined {
  return WORK_PROOF.find((w) => workProofSlug(w) === slug);
}

/* ---------------- eCommerce and DTC cases ---------------- */

/** The library holds a few posts saved twice; each post counts once. */
export const ECOM_CASES: CaseItem[] = CASES.filter((c, i) => CASES.findIndex((x) => x.id === c.id) === i);

const EMOJI = new RegExp("[\\p{Extended_Pictographic}\\u{1F1E6}-\\u{1F1FF}\\uFE0F\\u200D\\u20E3]", "gu");
const PROFANITY: [RegExp, string][] = [
  [/\bf\*?u?\*?c?king\s+/gi, ""],
  [/,?\s*not just one month shit;/gi, ", not just one good month;"],
];
/** Sign-offs and calls to DM or comment: they belong to the original post, not to this page. */
const DROP_LINE =
  /(\bDM\b|\bDMs\b|link (is )?in (my )?bio|mastermind|for free!|\bcomment\b|follow (me|us)|your ecom guy|^see ya|^#|tag a friend|send me a message|spots? (left|open)|apply now|book a call with me)/i;

/** Plain text of a client post: no emoji, hashtags, handles, profanity, sign-offs or dashes. */
export function cleanCaption(text: string): string {
  let t = text.replace(EMOJI, "");
  for (const [re, to] of PROFANITY) t = t.replace(re, to);
  t = t
    .replace(/#[\w]+/g, "")
    .replace(/@[\w.]+/g, "")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/>>/g, ": ")
    .replace(/\$\$/g, "$")
    .replace(/!{2,}/g, "!")
    .replace(/\?{2,}/g, "?");
  return t
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").replace(/^[\s.:,;-]+/, "").trim())
    .filter((l) => l && !DROP_LINE.test(l) && /[a-z0-9]/i.test(l))
    .join("\n");
}

function lines(c: CaseItem): string[] {
  return cleanCaption(c.cap).split("\n");
}

/** Full headline (the card title is cut short with "..."). */
export function ecomHeadline(c: CaseItem): string {
  const first = lines(c)[0] ?? cleanCaption(c.t);
  const h = first.length > 140 ? first.slice(0, first.lastIndexOf(" ", 137)) + "..." : first;
  return h.replace(/\s*:\s*$/, "");
}

/** Body paragraphs after the headline. */
export function ecomBody(c: CaseItem): string[] {
  return lines(c).slice(1);
}

const digits = (s: string) => s.replace(/[^\d.]/g, "");

/**
 * Only figures that the client's own post states. The library's older summary
 * fields were partly estimated, so a figure is shown only when the post contains it.
 */
/** Posts where the automatic reading picked the wrong number or label; values checked against the post text. */
const FIGURE_FIX: Record<string, { value: string; label: string }> = {
  "DDpjtXUo-ZA": { value: "$62,889", label: "from $14,669 in 3 days" },
  C2hk_plyrcZ: { value: "$64,000", label: "in 24 days" },
  DZ3yXdciv63: { value: "$52,000", label: "revenue in 17 days" },
  C0QPPA5hHS4: { value: "$86,272", label: "from $11,886 in November" },
  "DFDod10oz-k": { value: "$71,788", label: "sales in one day" },
  "DDL5Tr5hb-g": { value: "$66,168", label: "in one day" },
  DC_4HWphVxX: { value: "$59,241", label: "in one day" },
};

export function ecomFigures(c: CaseItem): { value: string; label: string }[] {
  const cap = c.cap.replace(/,/g, "");
  const out: { value: string; label: string }[] = [];
  const rev = digits(c.rev);
  const at = rev ? cap.indexOf(`$${rev}`) : -1;
  if (FIGURE_FIX[c.id]) {
    out.push(FIGURE_FIX[c.id]);
  } else if (at >= 0) {
    const after = cap.slice(at, at + rev.length + 30).toLowerCase();
    const before = cap.slice(Math.max(0, at - 14), at).toLowerCase();
    const days = c.revl.match(/(\d+)\s*days/i);
    const next = after.slice(rev.length + 1);
    const inDays = next.match(/^\s*(?:in\s+)?(?:just\s+|the\s+last\s+)?(\d+)\s*days/);
    const label = /spen[dt]/.test(after) || /spen[dt]/.test(before)
      ? "ad spend"
      : inDays
      ? `in ${inDays[1]} days`
      : days && cap.toLowerCase().includes(`${days[1]} days`)
      ? `in ${days[1]} days`
      : /^\s*(in\s+)?profit/.test(next)
      ? "profit"
      : "in sales";
    out.push({ value: c.rev.replace(/\+$/, ""), label });
  }
  const ro = digits(c.ro || "");
  if (ro && new RegExp(`(^|[^\\d.])${ro.replace(".", "\\.")}(x|%| ?roas)`, "i").test(cap)) {
    out.push({ value: c.ro, label: c.rol });
  }
  return out;
}

const ECOM_SLUGS = uniqueSlugs<CaseItem>(
  ECOM_CASES,
  (c) => slugify(ecomHeadline(c), 9),
  (c) => `case-${String(c.i).padStart(3, "0")}`
);

export function ecomSlug(c: CaseItem): string {
  return ECOM_SLUGS.get(ECOM_CASES.find((x) => x.id === c.id)!) ?? `case-${c.i}`;
}

export function ecomHref(c: CaseItem): string {
  return `/cases/ecommerce/${ecomSlug(c)}`;
}

export function getEcomBySlug(slug: string): CaseItem | undefined {
  return ECOM_CASES.find((c) => ecomSlug(c) === slug);
}

/** Enough original text to stand as its own page in search. */
export function ecomIndexable(c: CaseItem): boolean {
  return ecomBody(c).join(" ").length >= 280;
}
