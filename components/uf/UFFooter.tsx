import { BLOG_POSTS } from "@/lib/blog";
import { WORK_PROOF } from "@/lib/workproof";
import UFFooterView from "./UFFooterView";
import UFSquareMarquee from "./UFSquareMarquee";

const LATEST_GUIDES = [...BLOG_POSTS]
  .sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published))
  .slice(0, 4)
  .map((p) => ({ slug: p.slug, title: p.title }));

/** Site footer, with the live-recordings ribbon above it on every page.
 *  The server picks the data; the markup lives in UFFooterView. */
export default function UFFooter() {
  return (
    <>
      <UFSquareMarquee />
      <UFFooterView guides={LATEST_GUIDES} proofCount={WORK_PROOF.length} />
    </>
  );
}
