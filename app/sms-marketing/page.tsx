import type { Metadata } from "next";
import RichLanding from "@/components/leads/RichLanding";
import JsonLd from "@/components/seo/JsonLd";
import { A2P_STEPS } from "@/lib/moneyPages";
import { SMS_MARKETING as D } from "@/lib/moneyPages";
import { pageMetadata } from "@/lib/seo";

const PATH = "/sms-marketing";

export const metadata: Metadata = pageMetadata({ path: PATH, title: D.metaTitle, description: D.metaDescription });

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to register for A2P 10DLC",
          step: A2P_STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
        }}
      />
      <RichLanding d={D} path={PATH} parent={{ name: "Services", path: "/services" }} related={D.related} serviceName="SMS marketing" formHeading="Get your free SMS follow-up plan" />
    </>
  );
}
