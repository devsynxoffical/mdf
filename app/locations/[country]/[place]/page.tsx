import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RichLanding from "@/components/leads/RichLanding";
import { COUNTRIES, countryPath, getCountry, keepsOwnPage, indexablePlace, locationLanding, placePath } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";

type Props = { params: { country: string; place: string } };

export function generateStaticParams() {
  return COUNTRIES.flatMap((c) => c.places.filter(keepsOwnPage).map((p) => ({ country: c.slug, place: p.slug })));
}

const find = ({ country, place }: Props["params"]) => {
  const c = getCountry(country);
  const p = c?.places.find((x) => x.slug === place);
  return c && p && keepsOwnPage(p) ? { c, p } : null;
};

export function generateMetadata({ params }: Props): Metadata {
  const hit = find(params);
  if (!hit) return {};
  const d = locationLanding(hit.c, hit.p);
  const meta = pageMetadata({ path: placePath(hit.c, hit.p), title: d.metaTitle, description: d.metaDescription });
  return indexablePlace(hit.p) ? meta : { ...meta, robots: { index: false, follow: true } };
}

export default function PlacePage({ params }: Props) {
  const hit = find(params);
  if (!hit) notFound();
  const { c, p } = hit;
  const d = locationLanding(c, p);
  // The next three places after this one, so every place page gets links from its neighbours.
  const own = c.places.filter(keepsOwnPage);
  const at = own.findIndex((x) => x.slug === p.slug);
  const siblings = [1, 2, 3].map((k) => own[(at + k) % own.length]).filter((x, i, a) => x && x.slug !== p.slug && a.indexOf(x) === i).map((x) => placePath(c, x));
  const related = [countryPath(c), ...siblings, "/locations", "/work-proof"];
  return (
    <RichLanding
      d={d}
      path={placePath(c, p)}
      parent={{ name: c.name, path: countryPath(c) }}
      related={related}
      serviceName="Sales funnels and lead generation"
      formHeading={`Get your free funnel plan for ${p.name}`}
      areaServed={[`${p.name}, ${c.name}`]}
    />
  );
}
