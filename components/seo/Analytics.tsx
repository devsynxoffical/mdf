import Script from "next/script";

/** GA4 for milliondollarfunnels.us (property 568965333). NEXT_PUBLIC_GA_ID can override the ID at build time. */
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID || "G-0R47B3ZG5H";
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
