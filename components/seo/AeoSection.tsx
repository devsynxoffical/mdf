import JsonLd from "@/components/seo/JsonLd";
import { AEO, AEO_UPDATED } from "@/lib/aeo";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

/**
 * AEO block: question as H2, a 40 to 60 word direct answer, "Key facts" and an Updated line.
 * `variant="band"` for the dark landing template, `"prose"` inside ContentShell articles.
 */
export default function AeoSection({ path, variant = "band" }: { path: string; variant?: "band" | "prose" }) {
  const b = AEO[path];
  if (!b) return null;
  const inner = (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: absoluteUrl(path),
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          dateModified: "2026-11-29",
          speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-question", ".aeo-answer"] },
        }}
      />
      <h2 id="answer" className={variant === "band" ? "ind-h2 aeo-question" : "content-h2 aeo-question"}>
        {b.q}
      </h2>
      <div className="answer-box aeo-answer mt-5">
        <span className="answer-box-label">Short answer</span>
        {b.a}
      </div>
      <div className="aeo-facts mt-6">
        <p className="aeo-facts-label">Key facts</p>
        <dl>
          {b.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="aeo-updated">Updated: {AEO_UPDATED}</p>
    </>
  );
  if (variant === "prose") return <section className="aeo-block">{inner}</section>;
  return (
    <section className="ind-band ind-band-b" aria-labelledby="answer">
      <div className="ind-wrap">
        <div className="max-w-[900px]" data-rv>{inner}</div>
      </div>
    </section>
  );
}
