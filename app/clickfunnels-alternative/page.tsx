import type { Metadata } from "next";
import RichLanding from "@/components/leads/RichLanding";
import { CLICKFUNNELS_ALTERNATIVE as D } from "@/lib/moneyPages";
import { pageMetadata } from "@/lib/seo";

const PATH = "/clickfunnels-alternative";

export const metadata: Metadata = pageMetadata({ path: PATH, title: D.metaTitle, description: D.metaDescription });

export default function Page() {
  return (
    <>
      <RichLanding d={D} path={PATH} parent={{ name: "Services", path: "/services" }} related={D.related} serviceName="Done-for-you funnels" formHeading="Get your free funnel plan" />
    </>
  );
}
