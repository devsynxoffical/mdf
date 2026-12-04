"use client";

import { FAQS_DATA } from "@/lib/homeFaq";

/** Homepage FAQPage schema. A client component imports the data itself,
 *  so the JSON is not repeated a second time in the page payload. */
export default function HomeFaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS_DATA.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
