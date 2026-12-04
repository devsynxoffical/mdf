import { BLOG_POSTS } from "@/lib/blog";
import { WORK_PROOF } from "@/lib/workproof";
import UFFooterView from "./UFFooterView";

const LATEST_GUIDES = [...BLOG_POSTS]
  .sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published))
  .slice(0, 4)
  .map((p) => ({ slug: p.slug, title: p.title }));

/** Site footer. The server picks the data; the markup lives in UFFooterView. */
export default function UFFooter() {
  return <UFFooterView guides={LATEST_GUIDES} proofCount={WORK_PROOF.length} />;
}
