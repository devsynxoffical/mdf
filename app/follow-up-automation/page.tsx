import type { Metadata } from "next";
import RichLanding from "@/components/leads/RichLanding";
import { FOLLOW_UP_AUTOMATION as D } from "@/lib/moneyPages";
import { pageMetadata } from "@/lib/seo";

const PATH = "/follow-up-automation";

export const metadata: Metadata = pageMetadata({ path: PATH, title: D.metaTitle, description: D.metaDescription });

export default function Page() {
  return (
    <>
      <RichLanding d={D} path={PATH} parent={{ name: "Services", path: "/services" }} related={D.related} serviceName="Follow-up automation" formHeading="Get your free follow-up plan" />
    </>
  );
}
