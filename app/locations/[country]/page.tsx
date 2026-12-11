import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RichLanding from "@/components/leads/RichLanding";
import { COUNTRIES, countryPath, getCountry, keepsOwnPage, locationLanding, placePath } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";

type Props = { params: { country: string } };

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = getCountry(params.country);
  if (!c) return {};
  const d = locationLanding(c);
  return pageMetadata({ path: countryPath(c), title: d.metaTitle, description: d.metaDescription });
}

export default function CountryPage({ params }: Props) {
  const c = getCountry(params.country);
  if (!c) notFound();
  const d = locationLanding(c);
  const related = [...c.places.filter(keepsOwnPage).slice(0, 3).map((p) => placePath(c, p)), "/locations", ...d.related.slice(0, 2)];
  return (
    <RichLanding
      d={d}
      path={countryPath(c)}
      parent={{ name: "Locations", path: "/locations" }}
      related={related}
      serviceName="Sales funnels and lead generation"
      formHeading="Get your free funnel plan"
      areaServed={[c.name]}
    />
  );
}
