import type { Receipt } from "@/components/leads/ReceiptGallery";
import type { ProcessStep } from "@/components/leads/ProcessTabs";

/**
 * Industry lead-generation pages. Every figure below is read directly from the
 * ad-account / CRM screenshot it cites (see /work-proof). Calculator defaults that are
 * not from a receipt are labelled as example inputs on the page.
 */
/** Shared shape for rich landing pages (industries and services). */
export type Landing = Industry;
export type Industry = {
  slug: string;
  name: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  stats: { value: string; label: string }[];
  receipts?: Receipt[];
  receiptsIntro?: string;
  problems: { title: string; body: string }[];
  /** Optional override for the problems heading. */
  problemsTitle?: string;
  steps: ProcessStep[];
  showcase?: { src: string; title: string; body: string; href: string; alt: string; height: number };
  calculator: { defaults: { budget: number; cpl: number; book: number; close: number; value: number }; note: string; valueLabel: string };
  comparison?: { heading: string; intro: string; columns: [string, string, string]; rows: [string, string, string][] };
  faq: { q: string; a: string }[];
  related: string[];
  /** Keyword owned by a sister site: page becomes a noindexed teaser that links there (keyword plan, 20 Nov 2026). */
  partner?: { site: string; url: string; blurb: string };
  /** One real case result with a clear call to action (Top 10 plan, 23 Nov 2026). */
  caseResult?: { eyebrow: string; title: string; body: string; metrics: { value: string; label: string }[]; href: string; linkLabel: string };
  /** Second hero paragraph, a short question and answer under the H1 intro (content file, 23 Nov 2026). */
  introMore?: { q: string; a: string };
  /** Extra list shown under the process steps (content file, 23 Nov 2026). */
  extra?: { title: string; items: string[] };
  /** Extra content bands after the process (SEO fix plan, 9 Dec 2026). */
  sections?: { eyebrow: string; title: string; body: string[]; ordered?: string[]; items?: string[]; table?: { columns: [string, string, string]; rows: [string, string, string][] }; after?: string[] }[];
  /** Regions and cities covered on a country page (SEO fix plan, 9 Dec 2026). */
  regions?: { title: string; body: string }[];
  /** Hub-card override when the first receipt is not from this industry. */
  hubCard?: { figure: string; detail: string };
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "roofing",
    name: "Roofing",
    partner: {
      site: "RoofingSystems.co",
      url: "https://roofingsystems.co/",
      blurb: "Roofing lead generation, roofing ads and roofing CRM are handled by our sister brand RoofingSystems.co, a team that works only with roofing companies.",
    },
    keyword: "roofing lead generation",
    metaTitle: "Roofing Lead Generation: RoofingSystems.co | MDF™",
    metaDescription:
      "Roofing lead generation with Meta Ads, a roofing funnel and CRM follow-up. Real client dashboards: $111.2K and $77.1K in won jobs in about a month.",
    eyebrow: "Roofing lead generation",
    h1: "Roofing Lead Generation That Turns Homeowners Into Signed Jobs",
    intro:
      "Exclusive homeowner leads from Meta Ads, a roofing funnel that qualifies them, and CRM follow-up that books inspections. You own the ad account, the pipeline and every lead.",
    stats: [
      { value: "$111.2K", label: "Won · Florida roofer · 31 days" },
      { value: "$77.1K", label: "Won · Texas roofer · 32 days" },
      { value: "$11.27", label: "Cost per lead · home services" },
      { value: "100%", label: "Exclusive · leads never resold" },
    ],
    receiptsIntro:
      "These are screenshots from the client CRM and ad accounts, not mock-ups. Click any card to inspect the full screenshot.",
    receipts: [
      {
        id: "roof-fl",
        src: "/workprof/wp-023.webp",
        figure: "$111.2K won",
        label: "Florida roofing company · CRM",
        detail: "26 won jobs from 142 opportunities, $511.2K total pipeline value.",
        period: "Jan 12 to Feb 11, 2026",
        tag: "CRM",
      },
      {
        id: "roof-tx",
        src: "/workprof/wp-024.webp",
        figure: "$77.1K won",
        label: "Texas roofing company · CRM",
        detail: "19 won jobs from 164 opportunities, $582.6K total pipeline value.",
        period: "Jan 10 to Feb 10, 2026",
        tag: "CRM",
      },
      {
        id: "roof-ads",
        src: "/workprof/wp-005.webp",
        figure: "$11.27 per lead",
        label: "Florida home services · Meta Ads",
        detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.",
        period: "May 9 to May 15, 2026",
      },
    ],
    problems: [
      {
        title: "Shared leads",
        body: "Lead marketplaces sell the same homeowner to several roofers, so the job goes to whoever calls first or quotes lowest.",
      },
      {
        title: "Slow follow-up",
        body: "Storm-season leads go cold within hours. Without instant text and call follow-up, most never pick up when the estimator finally rings.",
      },
      {
        title: "No pipeline visibility",
        body: "If you cannot see which ads produced inspections and signed jobs, you cannot tell which spend to raise and which to cut.",
      },
    ],
    steps: [
      {
        title: "Offer & targeting",
        body: "We build the ad offer around what homeowners in your service area actually respond to, such as free inspections, storm damage checks or financing.",
        points: ["Service-area and homeowner targeting", "Offer and creative tested per market", "Separate campaigns for repair and replacement"],
      },
      {
        title: "Roofing funnel",
        body: "A short funnel that qualifies before the lead reaches you: property type, issue, timeline and contact details.",
        points: ["Mobile-first quiz or form", "Qualification questions you choose", "Instant confirmation page with next steps"],
      },
      {
        title: "Speed-to-lead follow-up",
        body: "Every new lead gets an instant text and email, and your team gets an alert to call while the homeowner is still interested.",
        points: ["Instant SMS and email", "Missed-call text back", "Reminder sequence until an inspection is booked"],
      },
      {
        title: "Pipeline & reporting",
        body: "Leads land in a CRM pipeline from new lead to inspection, estimate and won job, so revenue ties back to ad spend.",
        points: ["Opportunity pipeline with job values", "Won revenue per campaign", "Weekly numbers you can check yourself"],
      },
    ],
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "Video, a free audit offer and a booking step for local service businesses. It uses the same structure as our home-service lead funnels: one clear offer, proof, and a short step to book.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 3000, cpl: 11.27, book: 30, close: 15, value: 4200 },
      note: "Cost per lead defaults to the $11.27 home-services receipt above. Average job value defaults to about $4,200, close to the Florida ($111.2K ÷ 26) and Texas ($77.1K ÷ 19) dashboards. Booking and close rates are example inputs, so replace them with yours.",
      valueLabel: "Average roofing job value",
    },
    comparison: {
      heading: "Your own lead system vs buying shared roofing leads",
      intro: "The difference is who owns the asset and how many roofers get the same homeowner.",
      columns: ["", "Shared lead marketplaces", "Your own system (what we build)"],
      rows: [
        ["Exclusivity", "Often sold to several roofers", "Every lead is yours alone"],
        ["Ownership", "You rent access to leads", "You own the ad account, funnel and CRM data"],
        ["Follow-up", "Up to you, usually manual", "Instant text, email and reminders built in"],
        ["Cost visibility", "Price per lead set by the seller", "Real cost per lead and per job in your dashboard"],
      ],
    },
    faq: [
      {
        q: "How much do roofing leads cost with Meta Ads?",
        a: "It depends on market, offer and season. In the Florida home-services account shown above, website leads cost $11.27 on average over the week. We share your real cost per lead from your own ad account every week.",
      },
      {
        q: "Are the roofing leads exclusive?",
        a: "Yes. The ads run in your ad account and leads go into your CRM. Nobody else receives them.",
      },
      {
        q: "Do you work with roofers outside Florida and Texas?",
        a: "Yes. The receipts above are from Florida and Texas, but the same system works anywhere Meta Ads can target homeowners in your service area.",
      },
      {
        q: "How fast can we start getting leads?",
        a: "Once the offer, funnel and follow-up are approved and the ad account is connected, campaigns can go live. Most of the setup time is in getting the offer and follow-up right, not the ads themselves.",
      },
      {
        q: "Do I need a CRM already?",
        a: "No. We can set up the pipeline, follow-up and reporting for you, usually in GoHighLevel, or connect to the CRM you already use.",
      },
    ],
    related: ["/lead-generation/solar", "/services/ai-appointment-setter", "/blog/speed-to-lead", "/work-proof"],
  },
  {
    slug: "mortgage",
    name: "Mortgage",
    keyword: "mortgage lead generation",
    metaTitle: "Mortgage Sales Funnel and Lead Funnel for Brokers",
    metaDescription:
      "Mortgage funnels for brokers and loan officers: Meta Ads, a qualifying funnel and instant follow-up. One funnel: 10,172 leads in a month at $8.06 each.",
    eyebrow: "Funnels for mortgage brokers",
    h1: "Mortgage Lead Funnel for Brokers: Exclusive Mortgage Leads at Your Own Cost per Lead",
    intro:
      "Stop renting pay-per-lead lists. We build your own mortgage lead funnel with Meta Ads, a compliant mortgage sales funnel and automated follow-up, so refinance, purchase and investor leads come to you and only you.",
    stats: [
      { value: "10,172", label: "Mortgage leads · one month" },
      { value: "$8.06", label: "Cost per lead · Apr 2026" },
      { value: "$81,984", label: "Ad spend managed · Apr 2026" },
      { value: "100%", label: "Exclusive · your ad account" },
    ],
    receiptsIntro: "Screenshots from live ad accounts. Click any card to inspect the full receipt.",
    receipts: [
      {
        id: "mort-scale",
        src: "/workprof/wp-008.webp",
        figure: "10,172 leads",
        label: "Mortgage lead generation · Meta Ads",
        detail: "$81,984 spend across 8 campaigns at an $8.06 average cost per lead.",
        period: "Apr 1 to Apr 30, 2026",
        tag: "Scale",
      },
      {
        id: "mort-ppl",
        src: "/workprof/wp-006.webp",
        figure: "$15.26 per lead",
        label: "Mortgage leads for a PPL agency",
        detail: "117 website leads on $1,785.98 in the visible campaign view.",
        period: "May 2026",
      },
    ],
    problems: [
      {
        title: "Recycled PPL leads",
        body: "Pay-per-lead vendors can sell the same borrower to several loan officers, so you are racing competitors from the first call.",
      },
      {
        title: "Leads that never answer",
        body: "Mortgage shoppers fill in a form and move on. Without instant follow-up across text, email and calls, contact rates collapse.",
      },
      {
        title: "No control over cost",
        body: "When someone else runs the ads, you cannot see the real cost per lead or improve it. You only see the invoice.",
      },
    ],
    steps: [
      {
        title: "Loan-type campaigns",
        body: "Separate campaigns for refinance, first-home buyers and investors, each with its own angle and qualifying questions.",
        points: ["Campaigns per loan type", "Compliance-aware ad copy", "Creative tested per audience"],
      },
      {
        title: "Qualifying funnel",
        body: "A short application-style funnel that captures loan purpose, timeline and contact details before a lead reaches your team.",
        points: ["Mobile-first application flow", "VSL or explainer option", "Phone verification if needed"],
      },
      {
        title: "Automated follow-up",
        body: "Instant SMS and email plus a reminder sequence, so borrowers book a call while they are still shopping.",
        points: ["Instant text and email", "Calendar booking for consults", "Re-engagement for cold leads"],
      },
      {
        title: "Pipeline & reporting",
        body: "Every lead tracked from form to booked consult to application in your CRM, with cost per lead per campaign.",
        points: ["Lead source tied to each deal", "Cost per lead and per consult", "Weekly reporting"],
      },
    ],
    showcase: {
      src: "/images/funnels/funnel-01.webp",
      height: 4906,
      title: "AI Mortgage System 2.0, a funnel we built",
      body: "Ads, offer, VSL and booked consult in one connected mortgage acquisition path, with automated consult booking tied to the ad source.",
      href: "/funnels",
      alt: "AI Mortgage System 2.0 mortgage lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 3000, cpl: 15.26, book: 20, close: 20, value: 3000 },
      note: "Cost per lead defaults to the $15.26 receipt above (the more conservative of the two). Booking rate, close rate and average commission are example inputs, so replace them with your own numbers.",
      valueLabel: "Average commission per loan",
    },
    comparison: {
      heading: "Buying PPL mortgage leads vs owning your lead system",
      intro: "Pay-per-lead is quick to start. Owning the system costs more effort up front but keeps the leads, data and margin with you.",
      columns: ["", "Pay-per-lead vendors", "Your own system (what we build)"],
      rows: [
        ["Exclusivity", "Leads may be sold more than once", "Every lead is exclusive to you"],
        ["Cost per lead", "Set by the vendor", "Visible in your own ad account"],
        ["Data", "Stays with the vendor", "Ad account, audiences and CRM data are yours"],
        ["Follow-up", "Not included", "Instant text, email and booking built in"],
      ],
    },
    sections: [
      {
        eyebrow: "Google PPC or Meta funnel",
        title: "PPC for mortgage brokers vs a Meta lead funnel",
        body: ["Mortgage brokers usually choose between Google search ads (PPC) and a Meta ads funnel. They catch borrowers at different moments, and many brokers use both:"],
        table: {
          columns: ["", "Google PPC", "Meta lead funnel"],
          rows: [
            ["Who you reach", "Borrowers already searching for a rate or a loan", "Homeowners and buyers before they start searching"],
            ["Cost per click", "Higher, because mortgage keywords are competitive", "Lower, with more volume per dollar"],
            ["Best for", "Purchase and refinance borrowers ready now", "Building a steady flow of purchase, refinance and investor leads"],
            ["What makes it work", "A fast landing page and an instant call or text", "Funnel forms for loan officers with short qualifying questions"],
          ],
        },
        after: ["Either way, the funnel form and the speed of follow-up decide how many leads turn into applications. Our published Meta result: 10,172 leads in one month at $8.06 each."],
      },
      {
        eyebrow: "Mortgage sales funnel",
        title: "The mortgage sales funnel, step by step",
        body: ["A mortgage sales funnel is the path from an ad to a funded loan. This is the mortgage lead system we build for brokers and loan officers:"],
        ordered: [
          "Loan-type ads: separate campaigns for purchase, refinance and investor loans, each with its own angle.",
          "Qualifying page: the borrower picks the loan type and answers a few short questions, such as timeline, price range and credit range.",
          "Instant follow-up: a text and email within seconds with a link to book a call, plus reminders.",
          "CRM pipeline: every lead tracked from inquiry to application to funded loan, tied to the campaign that produced it.",
          "Reporting: cost per lead, cost per application and cost per funded loan, so you raise the spend that closes loans.",
        ],
        after: ["Already running ads? The follow-up and pipeline are usually where the most loans are lost. See how [speed to lead](/blog/speed-to-lead) changes contact rates."],
      },
      {
        eyebrow: "Mortgage lead cost",
        title: "How much do mortgage leads cost?",
        body: ["Cost per lead depends on loan type, state, offer and creative. These are the mortgage results published on our work proof page:"],
        table: {
          columns: ["Account", "Result", "Cost per lead"],
          rows: [
            ["Mortgage lead generation, Apr 2026", "10,172 leads from 8 campaigns on $81,984", "$8.06"],
            ["Mortgage leads for a PPL agency, May 2026", "117 website leads on $1,785.98", "$15.26"],
          ],
        },
        after: ["Because the ads run in your own account, these leads are exclusive: no other broker receives them. Compare with [exclusive vs shared leads](/blog/exclusive-vs-shared-leads). The same system works for [financial advisor lead generation](/lead-generation/financial-advisors)."],
      },
    ],
    faq: [
      {
        q: "How much do mortgage leads cost on Meta Ads?",
        a: "In the receipts above, mortgage leads cost $8.06 on average across $81,984 of spend in April 2026, and $15.26 in a smaller campaign for a pay-per-lead agency client. Your cost depends on market, loan type and offer.",
      },
      {
        q: "Are these leads exclusive?",
        a: "Yes. Campaigns run in your ad account and leads land in your CRM. We do not resell leads.",
      },
      {
        q: "Do you work with brokers outside the US?",
        a: "Yes. We run campaigns in the US, UK, Canada and Australia, with ads written for each market.",
      },
      {
        q: "Is the advertising compliant?",
        a: "We write ads to Meta's special ad category rules for credit and housing, and you approve every ad and claim before it runs. You remain responsible for your licensing disclosures.",
      },
      {
        q: "Can this plug into my existing CRM or LOS?",
        a: "Usually yes. We build in GoHighLevel by default and can forward leads to most CRMs with a webhook or integration.",
      },
    ],
    related: ["/services/vsl-funnels", "/services/gohighlevel-agency", "/blog/exclusive-vs-shared-leads", "/blog/cost-per-lead-by-industry", "/lead-generation/solar", "/work-proof"],
  },
  {
    slug: "solar",
    name: "Solar",
    keyword: "solar lead generation",
    metaTitle: "Solar Leads: Homeowner Lead Funnels for Installers",
    metaDescription:
      "Solar funnels for installers: Meta Ads, a homeowner qualifying funnel and fast follow-up in your own accounts. Real receipt: 300 leads at $14.71 each.",
    eyebrow: "Funnels for solar companies",
    h1: "Solar Leads From Your Own Funnel, With Cost per Lead Under Control",
    intro:
      "Exclusive homeowner solar leads from your own ad account, a funnel that filters out renters and tire-kickers, and follow-up that books consultations fast.",
    stats: [
      { value: "300", label: "Solar leads · 11 days" },
      { value: "$14.71", label: "Cost per lead" },
      { value: "$4,412", label: "Total ad spend" },
      { value: "100%", label: "Exclusive leads" },
    ],
    receiptsIntro: "Screenshots from live ad accounts. Click to inspect.",
    receipts: [
      {
        id: "solar-300",
        src: "/workprof/wp-039.webp",
        figure: "300 leads · $14.71",
        label: "Solar company · Meta Ads",
        detail: "300 form leads on $4,412.03 spend across 4 ad sets, at an average CPM of $50.57.",
        period: "Apr 10 to Apr 20, 2026",
      },
      {
        id: "solar-home",
        src: "/workprof/wp-005.webp",
        figure: "$11.27 per lead",
        label: "Florida home services incl. solar",
        detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.",
        period: "May 9 to May 15, 2026",
      },
    ],
    problems: [
      {
        title: "Expensive impressions",
        body: "Solar is one of the most competitive categories on Meta. Without strong creative and targeting, you pay high CPMs for clicks that never convert.",
      },
      {
        title: "Unqualified homeowners",
        body: "Renters, shaded roofs and low power bills waste your consultants' time unless the funnel filters them first.",
      },
      {
        title: "Long decision cycles",
        body: "Homeowners compare quotes for weeks. Without nurture, the installer who follows up longest wins.",
      },
    ],
    steps: [
      {
        title: "Angle & creative",
        body: "We test savings, incentive and independence angles with creative built for your region, then scale what lowers cost per lead.",
        points: ["Region-specific angles", "Creative testing per ad set", "Budget moved to winning ad sets"],
      },
      {
        title: "Qualifying funnel",
        body: "Homeowner status, average power bill, roof and timeline questions before the lead hits your calendar.",
        points: ["Homeowner and bill qualifiers", "Mobile-first form", "Disqualification paths that save your team time"],
      },
      {
        title: "Fast follow-up",
        body: "Instant text and email, missed-call text back and a booking link so consultations land on the calendar automatically.",
        points: ["Instant SMS and email", "Consultation booking link", "Nurture for later-stage shoppers"],
      },
      {
        title: "Pipeline & reporting",
        body: "Track lead to consult to signed contract, with cost per lead and per consult for every campaign.",
        points: ["CRM pipeline", "Cost per consult", "Weekly reporting"],
      },
    ],
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "Video, a free audit offer and a booking step. We use the same offer-proof-book structure to qualify solar homeowners before they reach your calendar.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 4000, cpl: 14.71, book: 25, close: 15, value: 8000 },
      note: "Cost per lead defaults to the $14.71 receipt above. Booking rate, close rate and average gross profit per install are example inputs, so replace them with yours.",
      valueLabel: "Average gross profit per install",
    },
    faq: [
      {
        q: "What is a good cost per solar lead on Meta Ads?",
        a: "It varies by state, offer and season. In the receipt above, a solar company paid $14.71 per lead across 300 leads in April 2026. We report your real number from your own ad account.",
      },
      {
        q: "Are the solar leads exclusive?",
        a: "Yes. Ads run in your account, leads go to your CRM, and they are never shared or resold.",
      },
      {
        q: "How do you filter out renters and low bills?",
        a: "The funnel asks qualifying questions such as homeowner status and average monthly bill, and routes non-qualified leads away from your calendar.",
      },
      {
        q: "Can you book appointments for my closers?",
        a: "Yes. Follow-up and booking are automated, and we can add an AI appointment setter that replies and books by text.",
      },
    ],
    related: ["/lead-generation/home-improvement", "/lead-generation/hvac", "/services/ai-appointment-setter", "/work-proof"],
  },
  {
    slug: "personal-injury",
    name: "Personal Injury",
    partner: {
      site: "ScaleWithAds.us",
      url: "https://scalewithads.us/exclusive-mva-leads",
      blurb: "Personal injury, MVA and other legal lead generation is handled by our sister brand Scale With Ads, which runs Meta Ads for law firms.",
    },
    keyword: "personal injury lead generation",
    metaTitle: "Personal Injury Lead Generation for Law Firms | MDF™",
    metaDescription:
      "Personal injury and MVA lead generation for law firms with Meta Ads and intake automation. Real receipts: 530 PI leads in 7 days, 203 leads at $18.69.",
    eyebrow: "Personal injury lead generation",
    h1: "Personal Injury Lead Generation for Law Firms That Want Signed Cases",
    intro:
      "Exclusive accident and injury inquiries from your own Meta Ads account, an intake funnel that screens case details, and follow-up that gets claimants on the phone with your intake team fast.",
    stats: [
      { value: "530", label: "PI leads · 7 days · Texas" },
      { value: "$26.93", label: "Cost per lead · Texas firm" },
      { value: "203", label: "MVA leads · 21 days" },
      { value: "$18.69", label: "Cost per lead · MVA" },
    ],
    receiptsIntro: "Screenshots from live law-firm ad accounts. Click to inspect.",
    receipts: [
      {
        id: "pi-tx",
        src: "/workprof/wp-036.webp",
        figure: "530 leads",
        label: "Texas personal injury law firm · Meta Ads",
        detail: "530 form leads on $14,270.43 spend at a $26.93 average cost per lead.",
        period: "Jun 1 to Jun 7, 2026",
      },
      {
        id: "pi-mva",
        src: "/workprof/wp-030.webp",
        figure: "203 leads · $18.69",
        label: "Motor vehicle accident (MVA) leads",
        detail: "203 leads on $3,793.86 spend across 5 campaigns.",
        period: "Jul 1 to Jul 21, 2026",
      },
    ],
    problems: [
      {
        title: "Shared case leads",
        body: "Many PI lead vendors sell the same claimant to several firms. The firm that calls first usually signs the case.",
      },
      {
        title: "Weak intake screening",
        body: "Without questions on accident date, injuries, fault and representation, intake staff burn hours on cases you cannot take.",
      },
      {
        title: "Missed calls after hours",
        body: "Accidents happen at night and on weekends. Leads that wait until Monday often sign elsewhere.",
      },
    ],
    steps: [
      {
        title: "Case-type campaigns",
        body: "Separate campaigns for motor vehicle accidents and other injury types, written for your state and within Meta's advertising rules.",
        points: ["MVA and injury-specific campaigns", "State and city targeting", "Ad copy you approve before launch"],
      },
      {
        title: "Intake funnel",
        body: "A short intake form that captures accident date, injuries, fault, treatment and whether they already have a lawyer.",
        points: ["Case-screening questions", "Mobile-first form", "Instant routing to intake"],
      },
      {
        title: "24/7 follow-up",
        body: "Instant text and email, missed-call text back and an AI reply option so claimants hear from your firm within minutes, day or night.",
        points: ["Instant SMS and email", "After-hours AI replies", "Call reminders for intake staff"],
      },
      {
        title: "Case pipeline",
        body: "Track every lead from inquiry to qualified to signed in your CRM, with cost per lead and per signed case.",
        points: ["Intake pipeline stages", "Cost per signed case", "Weekly reporting"],
      },
    ],
    showcase: {
      src: "/images/funnels/funnel-02.webp",
      height: 5172,
      title: "A trust-first consultation funnel we built",
      body: "ROWAN Executive Protection: credibility and proof first, then a private consultation request. Law-firm intake works the same way, because claimants need to trust you before they share their case.",
      href: "/funnels",
      alt: "ROWAN Executive Protection consultation funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 5000, cpl: 18.69, book: 20, close: 15, value: 10000 },
      note: "Cost per lead defaults to the $18.69 MVA receipt above. Qualified rate, sign rate and average fee per case are example inputs, so replace them with your firm's numbers.",
      valueLabel: "Average fee per signed case",
    },
    comparison: {
      heading: "Buying PI leads vs running your own intake engine",
      intro: "Vendors are fast to switch on. Your own system gives exclusivity, data and control over cost per signed case.",
      columns: ["", "Lead vendors", "Your own system (what we build)"],
      rows: [
        ["Exclusivity", "Often shared between firms", "Exclusive to your firm"],
        ["Screening", "Vendor's questions", "Your case criteria"],
        ["Speed", "Depends on the vendor's hand-off", "Instant text, email and intake alert"],
        ["Data", "Kept by the vendor", "Ad account and CRM data are yours"],
      ],
    },
    faq: [
      {
        q: "How much do personal injury leads cost on Facebook?",
        a: "In the receipts above, a Texas PI firm paid $26.93 per lead for 530 leads in one week, and an MVA campaign averaged $18.69 across 203 leads. Costs vary by state and case type.",
      },
      {
        q: "Are the leads exclusive to my firm?",
        a: "Yes. Campaigns run in your firm's ad account and leads go straight to your intake pipeline.",
      },
      {
        q: "Is this compliant with attorney advertising rules?",
        a: "We follow Meta's advertising policies, and your firm approves every ad. You remain responsible for your state bar's advertising rules and disclaimers.",
      },
      {
        q: "Can you handle intake after hours?",
        a: "We automate instant replies and can add an AI assistant that answers and qualifies by text, then hands warm cases to your intake team.",
      },
    ],
    related: ["/lead-generation/mortgage", "/services/ai-appointment-setter", "/blog/speed-to-lead", "/work-proof"],
  },
  {
    slug: "chiropractic",
    name: "Chiropractic",
    keyword: "chiropractic marketing",
    metaTitle: "Chiropractor Lead Generation Agency: New Patient Funnels",
    metaDescription:
      "Chiropractic marketing funnels that bring new patients and prepaid consults. One practice booked 44 prepaid consults in six days. See how it works.",
    eyebrow: "Chiropractic marketing",
    h1: "Chiropractor Lead Generation That Fills Your Schedule With New Patients",
    intro:
      "Chiropractic marketing built around a new-patient offer people pay for up front, Meta Ads that reach people in your area, and reminders that get them through the door. Prepaid consults show up far more reliably than free ones.",
    stats: [
      { value: "44", label: "Prepaid consults · 6 days" },
      { value: "$6,153", label: "Revenue from the ads" },
      { value: "3.59×", label: "Return on ad spend" },
      { value: "$1,714", label: "Total ad spend" },
    ],
    receiptsIntro: "A US chiropractor booked 44 prepaid consults in six days from [one funnel](/lead-generation).",
    receipts: [
      {
        id: "chiro",
        src: "/workprof/wp-032.webp",
        figure: "44 prepaid consults",
        label: "US chiropractic clinic · Meta Ads",
        detail: "$6,153.29 in purchases on $1,714.17 spend across 7 campaigns, 3.59 ROAS, $38.96 per purchase.",
        period: "Jun 28 to Jul 3, 2026",
      },
    ],
    caseResult: {
      eyebrow: "Case result",
      title: "44 prepaid consults in six days for a US chiropractor",
      body: "The funnel used a clear new-patient offer, a short video from the doctor, a prepaid booking step and reminders before each visit. Prepaying filtered out no-shows and brought in patients who were ready to start care.",
      metrics: [
        { value: "44", label: "Prepaid consults" },
        { value: "$6,153", label: "Revenue" },
        { value: "3.59×", label: "Return on ad spend" },
        { value: "6", label: "Days" },
      ],
      href: "/work-proof",
      linkLabel: "See the receipt",
    },
    problems: [
      { title: "Generic posts and discounts", body: "Generic social posts and cheap discount offers bring in people who never return." },
      { title: "Target real pain points", body: "Good chiropractic marketing targets real pain points such as back pain, neck pain and sciatica." },
      { title: "Filter and follow up", body: "It filters for commitment and [follows up](/services/missed-call-text-back) until the first visit happens." },
    ],
    steps: [
      { title: "Offer", body: "New-patient exam or consult offer that fits your practice.", points: ["Offer and price point", "Clear what is included", "Compliance-aware wording"] },
      { title: "Ads", body: "Local Facebook and Instagram ads to people with relevant pain points.", points: ["Radius targeting", "Condition-specific angles", "Video and image creative"] },
      { title: "Funnel", body: "[Landing page](/services/done-for-you-sales-funnels), prepaid booking and automated reminders.", points: ["Payment and booking together", "Mobile-first page", "Instant confirmation"] },
      { title: "Reporting", body: "Cost per booked and attended consult.", points: ["Confirmation and reminders", "No-show follow-up", "ROAS reporting"] },
    ],
    showcase: {
      src: "/images/funnels/funnel-05.webp",
      height: 13190,
      title: "A health-program funnel we built",
      body: "A video-led health program funnel with a low-cost offer and checkout, the same structure we use for prepaid chiropractic consults.",
      href: "/funnels",
      alt: "Health program funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 1700, cpl: 38.96, book: 100, close: 40, value: 1500 },
      note: "Cost per lead defaults to the $38.96 cost per prepaid consult in the receipt above, so the booking rate is set to 100%. Close rate into a care plan and care-plan value are example inputs, so replace them with yours.",
      valueLabel: "Average care-plan value",
    },
    sections: [
      {
        eyebrow: "Choosing a partner",
        title: "How to choose a chiropractor lead generation company",
        body: ["Chiropractor lead generation agencies, firms and services all promise new patients. These questions separate the ones that deliver from the ones that sell you a list:"],
        items: [
          "Do they report attended consults, or only leads? Leads that never show up do not pay rent.",
          "Do the ads run in your own ad account, so the leads are exclusive to your practice?",
          "Is there a booking step with reminders, or do they hand you a spreadsheet of names to call?",
          "Can they show a real result from a practice, with the dates and the spend?",
        ],
      },
      {
        eyebrow: "Cost",
        title: "What chiropractic lead generation costs",
        body: ["Ad spend, the offer and how fast the office follows up decide the cost. Our published chiropractic result: a US practice spent $1,714.17 on Meta ads and booked 44 prepaid consults in six days, with $6,153.29 in purchases, a 3.59 return on ad spend. Because the consults were prepaid, the ads paid for themselves before the first visit."],
        after: ["See the [cost per lead by industry](/blog/cost-per-lead-by-industry) guide for other industries, or [book a strategy call](/book) to plan your chiropractor funnel."],
      },
    ],
    faq: [
      { q: "How do I get more chiropractic patients?", a: "Use a clear new-patient offer, run local ads to people with back or neck pain, keep your Google Business Profile and reviews strong, and follow up with every inquiry quickly." },
      { q: "What is the best marketing for chiropractors?", a: "A combination of a strong Google Business Profile, reviews, local SEO and paid social ads with a prepaid or low-cost first-visit offer usually brings the steadiest new-patient flow." },
      { q: "Do Facebook ads work for chiropractors?", a: "Yes. Local Facebook and Instagram ads can reach people with back or neck pain in your area, especially with a simple offer and fast booking." },
      { q: "How do chiropractors reduce no-shows?", a: "Prepaid bookings, reminder texts and emails and a short personal message from the office all reduce no-shows." },
      { q: "What are good chiropractic marketing ideas?", a: "A prepaid or low-cost new-patient offer, local Facebook and Instagram ads about back pain, neck pain and sciatica, a short video from the doctor, a strong Google Business Profile with fresh reviews, reminder texts before every first visit, and fast replies to every inquiry. The prepaid offer is what brought one US practice 44 prepaid consults in six days." },
      { q: "What should I look for in a chiropractic marketing company?", a: "Real results from practices, reporting on attended consults rather than leads, follow-up support and clear pricing." },
    ],
    related: ["/lead-generation/pressure-washing", "/services/landing-page-design", "/blog/chiropractic-marketing-ideas", "/services/missed-call-text-back", "/work-proof"],
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing",
    keyword: "pressure washing leads",
    metaTitle: "Pressure Washing Leads and Marketing | MDF™",
    metaDescription:
      "Exclusive pressure washing leads from your own Meta Ads, quote funnel and instant follow-up. Real receipt: 167 leads at $13.37 each in 30 days.",
    eyebrow: "Pressure washing leads",
    h1: "Pressure Washing Leads That Book Quotes, Not Tire-Kickers",
    intro:
      "Residential and commercial pressure washing leads from your own ad account, a quick quote funnel with photos and job details, and texts that get the quote booked while the customer is still interested.",
    stats: [
      { value: "167", label: "Leads · 30 days" },
      { value: "$13.37", label: "Cost per lead" },
      { value: "$2,232", label: "Total ad spend" },
      { value: "100%", label: "Exclusive leads" },
    ],
    receiptsIntro: "Screenshot from the client's ad account. Click to inspect.",
    receipts: [
      {
        id: "pw",
        src: "/workprof/wp-028.webp",
        figure: "167 leads · $13.37",
        label: "Pressure washing company · Meta Ads",
        detail: "$2,232.11 spend across 5 ad sets, 1,348 link clicks and 993 landing-page views.",
        period: "Jul 1 to Jul 31, 2026",
      },
    ],
    caseResult: {
      eyebrow: "Case result",
      title: "167 pressure washing leads in 30 days at $13.37 each",
      body: "Five Meta Ads ad sets sent homeowners and businesses to a quote funnel with job details up front. In July 2026 that produced 167 leads on $2,232.11 of ad spend, in the client's own ad account.",
      metrics: [
        { value: "167", label: "Leads" },
        { value: "$13.37", label: "Cost per lead" },
        { value: "$2,232", label: "Ad spend" },
        { value: "30", label: "Days" },
      ],
      href: "/work-proof",
      linkLabel: "See the receipt",
    },
    problems: [
      { title: "Shared lead apps", body: "Home-service lead apps send the same job to several companies, so you compete on price from the start." },
      { title: "Quotes without details", body: "Without photos and surface details up front, you drive out to quote jobs that were never a fit." },
      { title: "Slow replies", body: "Homeowners book whoever answers first. A reply the next day is usually too late." },
    ],
    steps: [
      { title: "Seasonal offers", body: "Offers for driveways, house washes, roofs and commercial work, timed to the season in your area.", points: ["Residential and commercial angles", "Before-and-after creative", "Service-area targeting"] },
      { title: "Quote funnel", body: "A short form that collects surface type, size, photos and address before the lead reaches you.", points: ["Photo upload", "Job details up front", "Mobile-first"] },
      { title: "Instant follow-up", body: "Instant text with a booking link, plus missed-call text back for phone leads.", points: ["Instant SMS and email", "Missed-call text back", "Quote reminders"] },
      { title: "Pipeline", body: "Every lead tracked from quote to booked job, with cost per lead and per job.", points: ["CRM pipeline", "Won-job tracking", "Weekly numbers"] },
    ],
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "Video, a free audit offer and a booking step for local service businesses. It uses the same offer-proof-book structure as our home-service quote funnels.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 2200, cpl: 13.37, book: 35, close: 40, value: 450 },
      note: "Cost per lead defaults to the $13.37 receipt above. Booking rate, close rate and average job value are example inputs, so replace them with yours.",
      valueLabel: "Average job value",
    },
    faq: [
      { q: "What makes a good pressure washing ad offer?", a: "A specific, seasonal service with a clear price anchor or bundle, such as a driveway and house wash, shown with your own before-and-after photos. Vague offers attract price shoppers." },
      { q: "How much do pressure washing leads cost on Facebook?", a: "In the receipt above, leads cost $13.37 on average across 167 leads in July 2026. Costs vary by market and season." },
      { q: "Are the leads exclusive?", a: "Yes. Ads run in your account and leads go to your CRM only." },
      { q: "Do you do commercial pressure washing leads too?", a: "Yes. Commercial campaigns use different targeting and offers from residential ones." },
      { q: "What happens in the off-season?", a: "We shift to services and areas with demand, or pause and keep nurturing past customers for repeat work." },
    ],
    related: ["/lead-generation/hvac", "/lead-generation/chiropractic", "/services/missed-call-text-back", "/lead-generation/home-improvement", "/work-proof"],
  },
  {
    slug: "hvac",
    name: "HVAC",
    keyword: "hvac lead generation",
    metaTitle: "HVAC Marketing Agency and Lead Generation | MDF™",
    metaDescription:
      "HVAC marketing and lead generation for replacement and install jobs: Facebook ads, a qualifying funnel and fast follow-up. Exclusive leads, booked jobs.",
    eyebrow: "HVAC lead generation",
    hubCard: { figure: "New", detail: "The same lead system we run for other home-service companies, built for HVAC replacement and install jobs." },
    h1: "HVAC Lead Generation for Replacement and Install Jobs",
    intro:
      "HVAC lead generation with exclusive heating and cooling leads from your own ad account, a funnel that separates high-value replacements from small repairs, and follow-up that books the estimate before a competitor calls back.",
    stats: [
      { value: "100%", label: "Exclusive · your ad account" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "$11.27", label: "CPL · home-services receipt" },
      { value: "4", label: "Parts, one system" },
    ],
    receiptsIntro:
      "Our [home service funnels](/lead-generation/home-improvement) brought 211 home-service leads in 7 days at $11.27 each. We do not have an HVAC-only receipt published yet, and we will add one when an HVAC campaign completes reporting.",
    receipts: [
      {
        id: "hvac-home",
        src: "/workprof/wp-005.webp",
        figure: "$11.27 per lead",
        label: "Florida home services · Meta Ads",
        detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.",
        period: "May 9 to May 15, 2026",
      },
      {
        id: "hvac-pw",
        src: "/workprof/wp-028.webp",
        figure: "167 leads · $13.37",
        label: "Pressure washing company · Meta Ads",
        detail: "$2,232.11 spend across 5 ad sets in one month.",
        period: "Jul 1 to Jul 31, 2026",
      },
    ],
    caseResult: {
      eyebrow: "Closest case result",
      title: "211 home-service leads in 7 days at $11.27 each",
      body: "We have not published an HVAC case yet, so here is the closest one: a Florida home-services company running the same system of exterior-project Meta Ads, a short qualifying funnel and instant follow-up got 211 website leads in one week on $2,377.62 of ad spend.",
      metrics: [
        { value: "211", label: "Website leads" },
        { value: "$11.27", label: "Cost per lead" },
        { value: "$2,377", label: "Ad spend" },
        { value: "7", label: "Days" },
      ],
      href: "/work-proof",
      linkLabel: "See the receipt",
    },
    problems: [
      { title: "Shared lead services", body: "Most HVAC lead services sell the same homeowner to several contractors." },
      { title: "A race to the lowest price", body: "The fastest caller with the lowest price wins, and the rest pay for nothing." },
      { title: "What changes the math", body: "Exclusive leads, a strong offer and follow-up within minutes change the math." },
    ],
    steps: [
      { title: "Offer", body: "System replacement, tune-up or financing offers for your area.", points: ["Replacement and install offers", "Financing angles", "Service-area targeting"] },
      { title: "Funnel", body: "[Landing page](/services/done-for-you-sales-funnels) with a short qualifying form and booking calendar.", points: ["System age and issue", "Homeowner check", "Mobile-first form"] },
      { title: "Follow-up", body: "Instant text, call reminders and [missed call text back](/services/missed-call-text-back).", points: ["Instant SMS and email", "Missed-call text back", "Estimate booking link"] },
      { title: "Reporting", body: "Cost per lead, booked appointment and installed system.", points: ["CRM pipeline", "Sold-job tracking", "Weekly numbers"] },
    ],
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "Video, a free audit offer and a booking step for local service businesses. HVAC funnels use the same offer, proof and book structure.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    extra: {
      title: "HVAC marketing ideas that bring calls",
      items: [
        "Seasonal tune-up offers before summer and winter.",
        "Replacement offers for systems older than 12 years.",
        "Financing messages for high-ticket installs.",
        "Before and after videos from real installs.",
        "[Missed call text back](/services/missed-call-text-back) so no emergency call is lost.",
      ],
    },
    calculator: {
      defaults: { budget: 3000, cpl: 25, book: 30, close: 30, value: 6000 },
      note: "All values are example inputs, because we have no published HVAC receipt yet. Replace cost per lead, booking rate, close rate and average job value with your own numbers.",
      valueLabel: "Average replacement or install value",
    },
    comparison: {
      heading: "Shared HVAC leads vs your own lead system",
      intro: "Shared leads are quick to start but hard to scale profitably. Your [own lead system](/lead-generation) costs more to set up, but every lead is exclusive and the data, pages and ad history stay with your business.",
      columns: ["", "Shared lead services", "Your own system (what we build)"],
      rows: [
        ["Exclusivity", "Often sent to several companies", "Every lead is yours alone"],
        ["Job mix", "Whatever comes in", "Qualified for replacements and installs"],
        ["Speed", "Up to you", "Instant text, email and booking"],
        ["Data", "Kept by the vendor", "Ad account and CRM data are yours"],
      ],
    },
    faq: [
      { q: "How do HVAC companies get leads?", a: "Through Google Business Profile, SEO, Google Ads, Facebook ads, referrals, home service marketplaces and their own lead generation funnels. The most profitable companies combine paid ads with fast follow-up." },
      { q: "How do I get more HVAC leads?", a: "Run a clear seasonal or replacement offer, send traffic to a landing page with a short form, answer every lead within minutes and ask every happy customer for a review." },
      { q: "What are the best HVAC lead generation companies?", a: "Look for exclusive leads, campaigns you own, real reporting on booked jobs and follow-up support. Avoid services that resell the same lead to many contractors." },
      { q: "Are HVAC leads from Facebook any good?", a: "Yes, when the funnel qualifies them on system age, homeownership and timeline. Facebook works especially well for replacement and tune-up offers." },
      { q: "How much do HVAC leads cost?", a: "Costs depend on the market, season and offer. Shared leads are cheaper per lead but close less often. Track cost per installed system to compare sources." },
      { q: "What is HVAC lead generation?", a: "It is the process of attracting homeowners who need heating or cooling work and turning them into booked appointments, using ads, landing pages and follow-up." },
    ],
    related: ["/lead-generation/chiropractic", "/lead-generation/pressure-washing", "/blog/hvac-marketing-ideas", "/services/missed-call-text-back", "/services/landing-page-design", "/lead-generation/home-improvement", "/work-proof"],
  },
  {
    slug: "home-improvement",
    name: "Home Improvement",
    keyword: "home improvement lead generation",
    metaTitle: "Home Improvement Lead Generation and Remodeling Leads",
    metaDescription:
      "Home improvement marketing and lead generation for remodelers and contractors: Meta Ads, photo quote funnels and fast follow-up. 211 leads in 7 days.",
    eyebrow: "Home improvement lead generation",
    h1: "Home Improvement Lead Generation That Books Estimates, Not Tire-Kickers",
    intro:
      "Exclusive homeowner leads for remodeling, exterior and home-service companies: ads in your own account, a quote funnel that collects the job details, and follow-up that books the estimate fast.",
    stats: [
      { value: "211", label: "Leads · 7 days · home services" },
      { value: "$11.27", label: "Cost per lead · same receipt" },
      { value: "Photos", label: "Collected before the estimate" },
      { value: "100%", label: "Exclusive leads" },
    ],
    receiptsIntro: "Screenshot from a Florida home-services client running exterior-project ads. We do not have a remodeling-only receipt published yet. Click to inspect.",
    receipts: [
      {
        id: "hi-home",
        src: "/workprof/wp-005.webp",
        figure: "211 leads · $11.27",
        label: "Florida home services · Meta Ads",
        detail: "$2,377.62 spend across roofing, gutters and solar ads.",
        period: "May 9 to May 15, 2026",
      },
    ],
    problems: [
      { title: "Big projects, long decisions", body: "Kitchens, baths, additions and exteriors are considered purchases. Homeowners collect several estimates over weeks, so a single call is rarely enough." },
      { title: "Budget mismatch", body: "Without asking budget and scope up front, you spend evenings estimating projects the homeowner was never going to fund." },
      { title: "Projects you do not want", body: "Generic ads bring in small repair jobs when your crews are set up for full remodels. The offer has to match the project you want to sell." },
    ],
    steps: [
      { title: "One campaign per project type", body: "Separate campaigns for the projects you want to sell, for example kitchens, bathrooms, siding or decks, each with its own before-and-after creative and offer.", points: ["Project-specific offers", "Your own before-and-after photos", "Service-area and homeowner targeting"] },
      { title: "Photo quote funnel", body: "Homeowners choose the project, upload photos, give rough size, budget range, timeline and financing interest, so you can price or decline before driving out.", points: ["Photo upload", "Budget range and timeline", "Financing interest flag"] },
      { title: "Nurture through the decision", body: "Instant text and email, then a sequence over the following weeks with project examples and reviews, so you stay in the conversation while they compare estimates.", points: ["Instant SMS and email", "Multi-week nurture", "Estimate reminders"] },
      { title: "Pipeline by project value", body: "Every lead tracked from quote request to estimate to signed contract, with project value, so you can see which campaigns bring the profitable work.", points: ["CRM pipeline with job values", "Cost per signed project", "Weekly numbers"] },
    ],
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "Video, a free audit offer and a booking step for local service businesses, the same structure we use for home improvement quote funnels.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 3000, cpl: 11.27, book: 30, close: 25, value: 5000 },
      note: "Cost per lead defaults to the $11.27 home-services receipt above. Booking rate, close rate and average project value are example inputs, so replace them with yours.",
      valueLabel: "Average project value",
    },
    sections: [
      {
        eyebrow: "Home remodeling leads",
        title: "Home service funnels by project type",
        body: ["Home improvement leads convert best when the ad, the form and the follow-up match one project. This is how we set up each home service funnel:"],
        table: {
          columns: ["Project", "What the ad shows", "What the quote form asks"],
          rows: [
            ["Kitchen and bath remodeling", "Before-and-after photos of finished rooms", "Room, size, budget range, timeline, financing interest"],
            ["Exteriors: siding, windows, gutters", "Finished homes in your service area", "Project type, photos, home age, timeline"],
            ["Decks, patios and additions", "Real projects with rough price ranges", "Size, materials, budget range, permit status"],
          ],
        },
        after: ["Every lead gets an instant text and email, then a follow-up sequence while the homeowner compares estimates. Read [how to get home improvement leads](/blog/how-to-get-home-improvement-leads) for the full playbook, or [book a strategy call](/book)."],
      },
      {
        eyebrow: "Exclusive home improvement leads",
        title: "Exclusive home improvement leads or leads for sale?",
        body: [
          "Home improvement leads for sale from lead sellers are often sold to several contractors at once, so you race them to the first call. Leads from your own ads and quote funnel are exclusive: they go only to your company, with the project type, budget range and photos already in the CRM.",
          "Bought leads start faster. Your own funnel takes setup, but you choose the projects, the questions and the follow-up, and every lead stays yours. Compare both in [exclusive vs shared leads](/blog/exclusive-vs-shared-leads). Pest control companies use the same quote funnel: see [pest control lead generation](/lead-generation/pest-control).",
        ],
      },
    ],
    faq: [
      { q: "What does a home improvement lead cost?", a: "In the receipt above, a Florida home-services company paid $11.27 per website lead over one week. Remodeling leads usually cost more than small exterior jobs because the projects are larger; we report your real number from your own ad account." },
      { q: "Are these home improvement leads exclusive?", a: "Yes. The ads run in your own ad account and the quote funnel sends every lead straight to your CRM, so no other contractor receives them." },
      { q: "Do you work with remodelers and kitchen and bath companies?", a: "Yes. Campaigns are built per project type, so a kitchen and bath company and a siding contractor get different offers, creative and qualifying questions. Roofing is handled by our sister brand RoofingSystems.co." },
      { q: "Can you filter out small jobs and low budgets?", a: "Yes. The quote funnel asks project type, size and budget range, and routes leads below your minimum to a different follow-up instead of your estimator's calendar." },
      { q: "Can homeowners ask about financing?", a: "The funnel can ask whether they want financing, so your team knows before the visit and can bring the right options." },
    ],
    related: ["/lead-generation/pressure-washing", "/lead-generation/hvac", "/blog/how-to-get-home-improvement-leads", "/services/missed-call-text-back", "/work-proof"],
  },
  {
    slug: "pest-control",
    name: "Pest Control",
    keyword: "pest control marketing",
    hubCard: { figure: "New", detail: "The home-service lead system, built for one-time treatments and recurring pest control plans." },
    metaTitle: "Pest Control Marketing That Books Recurring Plans | MDF™",
    metaDescription:
      "Pest control marketing with local Facebook ads, a quote funnel and instant follow-up, built to turn one-time treatments into recurring service plans.",
    eyebrow: "Pest control marketing",
    h1: "Pest Control Marketing That Turns One-Time Calls Into Recurring Plans",
    intro:
      "Pest control marketing built around the moment a homeowner sees a pest: local ads in your own account, a short form that asks the pest and the property, and a text within seconds so the inspection is booked before they call a competitor.",
    stats: [
      { value: "100%", label: "Exclusive · your ad account" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "$11.27", label: "CPL · home-services receipt" },
      { value: "4", label: "Parts, one system" },
    ],
    receiptsIntro: "We do not have a published pest control receipt yet. This is the closest one: a home-service business running the same system. Click to inspect.",
    receipts: [
      { id: "pc-home", src: "/workprof/wp-005.webp", figure: "$11.27 per lead", label: "Florida home services · Meta Ads", detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.", period: "May 9 to May 15, 2026" },
    ],
    problems: [
      { title: "Urgent calls go to whoever answers", body: "A homeowner with ants or a wasp nest calls two or three companies. The first one to reply gets the job." },
      { title: "One-time jobs, no plan", body: "Most campaigns stop at the first treatment. The profit is in quarterly or monthly plans, and the funnel has to ask for them." },
      { title: "Seasonal swings", body: "Demand rises and falls with the weather and the pest. Campaigns that run the same all year waste money in the quiet months." },
    ],
    steps: [
      { title: "Pest-specific offers", body: "Separate ads for the pests your area sees most, such as ants, termites, rodents or mosquitoes, with an offer for an inspection or first treatment.", points: ["One campaign per pest", "Seasonal timing", "Service-area targeting"] },
      { title: "Short quote funnel", body: "A form that asks the pest, the property type and the timeline, so your team knows the job before the first call.", points: ["Pest and property questions", "Photo upload", "Mobile-first"] },
      { title: "Instant follow-up", body: "A text and email within seconds with a booking link, plus missed call text back for phone leads.", points: ["Instant SMS and email", "Missed call text back", "Inspection booking"] },
      { title: "Plan conversion", body: "After the first visit, follow-up offers a recurring plan, and every lead is tracked from inquiry to plan sold.", points: ["Recurring plan offer", "CRM pipeline", "Cost per plan sold"] },
    ],
    extra: {
      title: "Pest control marketing ideas that bring calls",
      items: [
        "Run pest-specific ads in season, for example mosquitoes in summer and rodents in fall.",
        "Offer a first treatment that leads into a recurring plan.",
        "Show real photos of your technicians and trucks, not stock images.",
        "Answer every call with [missed call text back](/services/missed-call-text-back) when the team is on a job.",
        "Ask happy plan customers for a Google review after the second visit.",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "An offer, proof and a booking step for local service businesses. Pest control funnels use the same structure with pest and property questions.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 1500, cpl: 15, book: 40, close: 40, value: 400 },
      note: "All values are example inputs, because we have no published pest control receipt yet. Replace them with your own cost per lead, booking rate, close rate and plan value.",
      valueLabel: "Average first-year plan value",
    },
    comparison: {
      heading: "Pest control lead services vs your own lead system",
      intro: "Shared lead services are quick to start. Your own system keeps every lead and the data.",
      columns: ["", "Shared lead services", "Your own system"],
      rows: [
        ["Who gets the lead", "Often several companies", "Only you"],
        ["Speed to the homeowner", "A race", "You reply first, automatically"],
        ["Recurring plan offer", "Not included", "Built into the follow-up"],
        ["Data", "Kept by the vendor", "In your accounts"],
      ],
    },
    faq: [
      { q: "What is pest control marketing?", a: "Pest control marketing is how a pest control company attracts homeowners and businesses with a pest problem and turns them into booked inspections and recurring plans. It usually combines local ads, a Google Business Profile with reviews, a short quote form and fast follow-up by text and phone." },
      { q: "How do pest control companies get more customers?", a: "They run pest-specific local ads in season, answer every inquiry within minutes, keep their Google Business Profile complete with reviews, and offer a recurring plan after the first treatment. The fastest reply usually wins the job, so automatic text follow-up matters." },
      { q: "Do Facebook ads work for pest control?", a: "They can, when the ad names one pest, shows a real photo and sends people to a short form that asks the pest and the property. We have not published a pest control result yet; our closest home-service receipt shows 211 leads at $11.27 each." },
      { q: "How do you turn one-time pest jobs into recurring plans?", a: "Ask for the plan in the follow-up after the first visit, show what the plan includes and what it prevents, and make it easy to say yes by text. Track how many first treatments become plans so you know which ads bring plan customers." },
      { q: "Are the pest control leads exclusive?", a: "Yes. The ads run in your own ad account and every lead goes straight to your CRM. Nothing is shared with or resold to other pest control companies, and the data stays with you if you stop working with us." },
    ],
    related: ["/lead-generation/lawn-care", "/lead-generation/plumbing", "/lead-generation/electricians", "/services/missed-call-text-back", "/lead-generation/home-improvement"],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    keyword: "plumber marketing",
    hubCard: { figure: "New", detail: "The home-service lead system, built for emergency calls, repairs and water heater installs." },
    metaTitle: "Plumbing Lead Generation Services That Book Jobs | MDF™",
    metaDescription:
      "Plumber marketing with local ads, a short job form and instant text follow-up, so emergency calls and water heater installs book with you first.",
    eyebrow: "Plumber marketing",
    h1: "Plumber Lead Generation and Marketing That Books Emergency, Repair and Install Jobs",
    intro:
      "Plumber marketing that answers the two kinds of plumbing buyer: the homeowner with a leak right now, and the one planning a water heater or repipe. Local ads in your own account, a short job form and an instant text keep both from calling the next plumber.",
    stats: [
      { value: "100%", label: "Exclusive · your ad account" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "$11.27", label: "CPL · home-services receipt" },
      { value: "24/7", label: "Missed call text back" },
    ],
    receiptsIntro: "We do not have a published plumbing receipt yet. This is the closest one: a home-service business running the same system. Click to inspect.",
    receipts: [
      { id: "pl-home", src: "/workprof/wp-005.webp", figure: "$11.27 per lead", label: "Florida home services · Meta Ads", detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.", period: "May 9 to May 15, 2026" },
    ],
    problems: [
      { title: "Missed emergency calls", body: "A homeowner with water on the floor does not leave a voicemail. They call the next plumber on the list." },
      { title: "Small jobs crowd out big ones", body: "Without qualifying, the calendar fills with quick fixes while water heater and repipe jobs go elsewhere." },
      { title: "Paying for shared leads", body: "Lead services sell the same homeowner to several plumbers, so every job starts as a price war." },
    ],
    steps: [
      { title: "Two kinds of offers", body: "Emergency and repair ads for urgent problems, and planned-job ads for water heaters, repipes and remodels.", points: ["Emergency angles", "Planned install offers", "Service-area targeting"] },
      { title: "Job form", body: "A short form that asks the problem, the urgency and the property, with photo upload for planned jobs.", points: ["Urgency question", "Photo upload", "Mobile-first"] },
      { title: "Instant follow-up", body: "A text within seconds, missed call text back and a booking link for estimates.", points: ["Instant SMS", "Missed call text back", "Estimate booking"] },
      { title: "Pipeline", body: "Every lead tracked from call to booked job, with cost per job by campaign.", points: ["CRM pipeline", "Job value tracking", "Weekly numbers"] },
    ],
    extra: {
      title: "Plumber marketing ideas that bring calls",
      items: [
        "Separate emergency ads from planned-install ads so each gets the right message.",
        "Turn on [missed call text back](/services/missed-call-text-back) for every number on your trucks and site.",
        "Promote water heater replacement to homes with older units.",
        "Show real before and after photos from your jobs.",
        "Ask for a Google review the day the job is finished.",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "An offer, proof and a booking step for local service businesses. Plumbing funnels use the same structure with urgency and job questions.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 2000, cpl: 20, book: 40, close: 50, value: 900 },
      note: "All values are example inputs, because we have no published plumbing receipt yet. Replace them with your own numbers.",
      valueLabel: "Average job value",
    },
    sections: [
      {
        eyebrow: "Plumber email marketing and direct mail",
        title: "Email marketing and direct mail for plumbers",
        body: ["Ads bring new homeowners. Email and direct mail bring back the ones you have already served, at a much lower cost per job. What works best for a plumbing company:"],
        items: [
          "A seasonal email before winter with a water heater check and pipe freeze tips, linking to online booking.",
          "A reminder email or text when a water heater reaches the age where replacement is due, based on the install date in your CRM.",
          "A review request by text the day after each job, with a direct link to your Google profile.",
          "A postcard to past customers with a fixed-price offer, such as a drain cleaning or a water heater flush.",
          "A postcard to the neighbors around each finished repipe or install, showing that you work in their street.",
        ],
        after: ["Every reply and booking goes into the same CRM pipeline as your ad leads, so you can see the cost per booked job for each channel. Want the ad side too? [Book a strategy call](/book)."],
      },
    ],
    faq: [
      { q: "What is plumber marketing?", a: "Plumber marketing is how a plumbing company attracts homeowners who need a repair or an install and turns them into booked jobs. It combines local ads, a strong Google Business Profile, a short job form and fast follow-up, so urgent callers and planned-job buyers both reach you first." },
      { q: "How do plumbers get more customers?", a: "Answer every call and form within minutes, run separate ads for emergencies and planned installs, keep your Google Business Profile complete with recent reviews, and follow up with every quote. Missed call text back catches the calls that come in while your team is on a job." },
      { q: "Do Facebook ads work for plumbers?", a: "They work best for planned jobs such as water heater replacements and remodels, where homeowners have time to compare. Emergency jobs usually come from search and Google Maps. We have not published a plumbing result yet; our closest home-service receipt shows 211 leads at $11.27 each." },
      { q: "How do plumbers stop losing emergency calls?", a: "Use missed call text back so every unanswered call gets a text within seconds, route after-hours calls to whoever is on call, and keep a short form on your site for people who prefer not to call. Speed decides most emergency jobs." },
      { q: "Does email marketing work for plumbers?", a: "Yes, for past customers. Seasonal emails, water heater reminders and review requests bring repeat jobs at a low cost. New customers still come mostly from ads, Google and referrals." },
      { q: "Are the plumbing leads exclusive?", a: "Yes. Ads run in your own ad account and leads go straight to your CRM, so no other plumber receives the same homeowner. The pages, automations and data stay with your business." },
    ],
    related: ["/lead-generation/electricians", "/lead-generation/hvac", "/lead-generation/pest-control", "/services/missed-call-text-back", "/lead-generation/construction"],
  },
  {
    slug: "electricians",
    name: "Electricians",
    keyword: "electrician marketing",
    hubCard: { figure: "New", detail: "The home-service lead system, built for service calls, panel upgrades and new installs." },
    metaTitle: "Electrician Marketing That Books Service Calls | MDF™",
    metaDescription:
      "Electrician marketing with local ads, a short job form and instant follow-up, built to book panel upgrades, installs and service calls in your area.",
    eyebrow: "Electrician marketing",
    h1: "Electrician Marketing That Books Panel Upgrades, Installs and Service Calls",
    intro:
      "Electrician marketing that separates small service calls from larger jobs like panel upgrades, lighting and new installs. Ads run in your own account, a short form asks the job and the property, and every lead gets a text within seconds.",
    stats: [
      { value: "100%", label: "Exclusive · your ad account" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "$11.27", label: "CPL · home-services receipt" },
      { value: "4", label: "Parts, one system" },
    ],
    receiptsIntro: "We do not have a published electrician receipt yet. This is the closest one: a home-service business running the same system. Click to inspect.",
    receipts: [
      { id: "el-home", src: "/workprof/wp-005.webp", figure: "$11.27 per lead", label: "Florida home services · Meta Ads", detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.", period: "May 9 to May 15, 2026" },
    ],
    problems: [
      { title: "No difference between job sizes", body: "A generic ad brings outlet repairs and panel upgrades into the same inbox, and the big jobs wait." },
      { title: "Referrals only", body: "Many electricians rely on word of mouth and contractors, so slow months have no way to fill the calendar." },
      { title: "Slow quotes", body: "Homeowners comparing electricians book whoever sends a time or a quote first." },
    ],
    steps: [
      { title: "Job-type campaigns", body: "Separate ads for service calls and for larger jobs such as panel upgrades, lighting and new circuits.", points: ["Service and install angles", "Real job photos", "Service-area targeting"] },
      { title: "Job form", body: "A short form that asks the job type, the property and the timeline, so larger jobs are flagged.", points: ["Job type question", "Photo upload", "Mobile-first"] },
      { title: "Instant follow-up", body: "A text and email within seconds with a booking link, and missed call text back.", points: ["Instant SMS and email", "Missed call text back", "Estimate booking"] },
      { title: "Pipeline", body: "Every lead tracked from inquiry to completed job, with cost per job by campaign.", points: ["CRM pipeline", "Job value tracking", "Weekly numbers"] },
    ],
    extra: {
      title: "Electrician marketing ideas that bring larger jobs",
      items: [
        "Run a separate campaign for panel upgrades and new installs.",
        "Show finished work with real photos, such as clean panels and lighting.",
        "Reply to every lead within minutes with a booking link.",
        "Keep your Google Business Profile complete, with the services you offer listed.",
        "Follow up on every estimate that has not been booked after two days.",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "An offer, proof and a booking step for local service businesses. Electrician funnels use the same structure with job-type questions.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 2000, cpl: 20, book: 35, close: 45, value: 1200 },
      note: "All values are example inputs, because we have no published electrician receipt yet. Replace them with your own numbers.",
      valueLabel: "Average job value",
    },
    faq: [
      { q: "What is electrician marketing?", a: "Electrician marketing is how an electrical contractor attracts homeowners and businesses that need electrical work and turns them into booked jobs. It usually combines local ads, a strong Google Business Profile with reviews, a short job form and fast follow-up by text and phone." },
      { q: "How do electricians get more customers?", a: "Ask happy customers for reviews, keep your Google Business Profile complete, run local ads for the jobs you want most, and reply to every lead within minutes. Separating service calls from larger jobs helps you book the work with the best margin first." },
      { q: "Do Facebook ads work for electricians?", a: "They can work for planned jobs, such as panel upgrades and lighting projects, when the ad shows real work and sends people to a short form. We have not published an electrician result yet; our closest home-service receipt shows 211 leads at $11.27 each." },
      { q: "How do electricians get bigger jobs instead of small service calls?", a: "Advertise the larger jobs directly, ask the job type in the form so big jobs are flagged, and follow up on every estimate. A separate campaign for panel upgrades and installs keeps those leads from getting lost among small calls." },
      { q: "Are the electrician leads exclusive?", a: "Yes. Ads run in your own ad account and every lead goes to your CRM only. No other contractor receives the same lead, and the data stays with your business." },
    ],
    related: ["/lead-generation/plumbing", "/lead-generation/hvac", "/lead-generation/construction", "/lead-generation/lawn-care", "/services/missed-call-text-back"],
  },
  {
    slug: "lawn-care",
    name: "Lawn Care",
    keyword: "lawn care marketing",
    hubCard: { figure: "New", detail: "The home-service lead system, built for mowing routes, seasonal cleanups and recurring service." },
    metaTitle: "Lawn Care Marketing That Fills Your Routes | MDF™",
    metaDescription:
      "Lawn care marketing with local ads, a quote form and fast follow-up, built to fill routes with recurring mowing and seasonal service customers.",
    eyebrow: "Lawn care marketing",
    h1: "Lawn Care Marketing That Fills Your Routes With Recurring Customers",
    intro:
      "Lawn care marketing built around routes: ads aimed at the neighborhoods you already serve, a quote form that asks the yard size and service, and fast follow-up so new customers sign up for recurring service before the season starts.",
    stats: [
      { value: "100%", label: "Exclusive · your ad account" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "$11.27", label: "CPL · home-services receipt" },
      { value: "4", label: "Parts, one system" },
    ],
    receiptsIntro: "We do not have a published lawn care receipt yet. This is the closest one: a home-service business running the same system. Click to inspect.",
    receipts: [
      { id: "lc-home", src: "/workprof/wp-005.webp", figure: "$11.27 per lead", label: "Florida home services · Meta Ads", detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.", period: "May 9 to May 15, 2026" },
    ],
    problems: [
      { title: "Customers spread across town", body: "New customers far from your routes eat drive time and cut the profit on every visit." },
      { title: "Starting late in the season", body: "Most homeowners choose a lawn company early in spring. Campaigns that start late miss the sign-up window." },
      { title: "One-time cleanups", body: "Without a recurring offer, a spring cleanup customer often never becomes a weekly or monthly account." },
    ],
    steps: [
      { title: "Route-based targeting", body: "Ads aimed at the neighborhoods and zip codes where you already have routes.", points: ["Zip code targeting", "Seasonal offers", "Real yard photos"] },
      { title: "Quote form", body: "A form that asks the service, the yard size and the address, so you can price fast.", points: ["Service and yard size", "Address for route fit", "Mobile-first"] },
      { title: "Fast follow-up", body: "A text with the next step within seconds, and reminders for quotes that are not accepted yet.", points: ["Instant SMS", "Quote reminders", "Booking link"] },
      { title: "Recurring service", body: "Follow-up that offers a recurring plan after the first visit, with every customer tracked in the CRM.", points: ["Recurring plan offer", "CRM pipeline", "Cost per recurring customer"] },
    ],
    extra: {
      title: "Lawn care marketing ideas for the busy season",
      items: [
        "Start spring campaigns before the first mowing week in your area.",
        "Target the zip codes where your routes already run.",
        "Offer a first cleanup that leads into a recurring plan.",
        "Use real before and after photos of yards you maintain.",
        "Ask long-term customers to refer a neighbor on the same street.",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "An offer, proof and a booking step for local service businesses. Lawn care funnels use the same structure with service and yard size questions.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 1200, cpl: 15, book: 40, close: 45, value: 1000 },
      note: "All values are example inputs, because we have no published lawn care receipt yet. Replace them with your own numbers.",
      valueLabel: "Average yearly customer value",
    },
    faq: [
      { q: "What is lawn care marketing?", a: "Lawn care marketing is how a lawn care company attracts homeowners who want mowing, cleanups or treatments and turns them into recurring customers. It usually combines local ads aimed at your routes, a quote form, fast follow-up and reviews on your Google Business Profile." },
      { q: "How do lawn care companies get more customers?", a: "Start campaigns before the season, target the neighborhoods where your routes already run, reply to every quote request quickly, and offer recurring service after the first visit. Referrals from neighbors on the same street also lower your drive time." },
      { q: "When should lawn care companies start marketing?", a: "Before the busy season. Many homeowners choose a lawn company early in spring, so campaigns, the quote form and follow-up should be live a few weeks before the first mowing week in your area, not after it starts." },
      { q: "Do Facebook ads work for lawn care?", a: "They can, when the ads target your route areas, show real yards and send people to a short quote form. We have not published a lawn care result yet; our closest home-service receipt shows 211 leads at $11.27 each." },
      { q: "Are the lawn care leads exclusive?", a: "Yes. Ads run in your own ad account and every lead goes to your CRM only, so you are not competing with other lawn companies for the same homeowner. The data stays with your business." },
    ],
    related: ["/lead-generation/pest-control", "/lead-generation/pressure-washing", "/lead-generation/home-improvement", "/lead-generation/electricians", "/services/missed-call-text-back"],
  },
  {
    slug: "dental",
    name: "Dental",
    keyword: "dental marketing",
    hubCard: { figure: "New", detail: "The new-patient appointment system we run for healthcare clinics, built for dental practices." },
    metaTitle: "Dental Lead Generation Services That Book New Patients | MDF™",
    metaDescription:
      "Dental marketing with local ads, a new-patient offer, online booking and reminders, built to fill your schedule with new patients who show up.",
    eyebrow: "Dental lead generation services",
    h1: "Dental Lead Generation Services That Fill Your Schedule With New Patients",
    intro:
      "Dental marketing built around new-patient appointments: a clear offer for the treatment you want more of, local ads in your own account, a booking page and reminders before every visit, so more booked patients actually arrive.",
    stats: [
      { value: "44", label: "Prepaid consults · clinic receipt" },
      { value: "6", label: "Days · same receipt" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "100%", label: "Exclusive · your ad account" },
    ],
    receiptsIntro: "We do not have a published dental receipt yet. This is the closest one: a healthcare clinic running the same new-patient system. Click to inspect.",
    receipts: [
      { id: "dn-clinic", src: "/workprof/wp-032.webp", figure: "44 prepaid consults", label: "US chiropractic clinic · Meta Ads", detail: "$6,153.29 in purchases on $1,714.17 spend across 7 campaigns, 3.59 ROAS, $38.96 per purchase.", period: "Jun 28 to Jul 3, 2026" },
    ],
    problems: [
      { title: "Generic ads", body: "Ads that only say new patients welcome blend in. A specific offer for one treatment stands out." },
      { title: "No-shows", body: "Without reminders, a share of booked new patients never arrive, and the chair time is lost." },
      { title: "Slow replies", body: "People who ask about a treatment often book with the first practice that answers." },
    ],
    steps: [
      { title: "New-patient offer", body: "One clear offer per campaign, such as a new-patient exam or a consultation for the treatment you want more of.", points: ["Treatment-specific offers", "Local radius targeting", "Real office photos"] },
      { title: "Booking page", body: "A short page that explains the offer and lets patients pick a time.", points: ["Online booking", "What the visit includes", "Mobile-first"] },
      { title: "Reminders", body: "Confirmation and reminder texts and emails before every visit, plus fast replies to questions.", points: ["Confirmation and reminders", "Missed call text back", "No-show follow-up"] },
      { title: "Reporting", body: "Every lead tracked from inquiry to attended appointment, with cost per new patient.", points: ["CRM pipeline", "Attended appointments", "Cost per new patient"] },
    ],
    extra: {
      title: "Marketing for dentists: what brings new patients",
      items: [
        "One clear offer per campaign, for one treatment.",
        "A Google Business Profile with photos and recent reviews.",
        "Online booking, so patients can pick a time without calling.",
        "Reminder texts before every visit to cut no-shows.",
        "Fast replies to every inquiry, including [missed call text back](/services/missed-call-text-back).",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-05.webp",
      height: 13190,
      title: "A health-program funnel we built",
      body: "A video-led health program funnel with an offer and a booking step. Dental funnels use the same structure for new-patient appointments.",
      href: "/funnels",
      alt: "Health program funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 2500, cpl: 40, book: 50, close: 60, value: 1500 },
      note: "All values are example inputs, because we have no published dental receipt yet. Replace them with your own numbers.",
      valueLabel: "Average new patient value",
    },
    sections: [
      {
        eyebrow: "Sales funnel for dentists",
        title: "The sales funnel for a dental practice",
        body: ["A sales funnel for dentists turns an ad into an attended first visit. Each step has one job and one number to watch:"],
        table: {
          columns: ["Step", "What happens", "What to measure"],
          rows: [
            ["Ad", "One new-patient offer for one treatment, shown to people near the practice", "Cost per inquiry"],
            ["Booking page", "The offer, what the visit includes and online booking", "Share of visitors who book"],
            ["Follow-up", "Instant text and email, answers to questions, a call for anyone who did not book", "Booked appointments"],
            ["Reminders", "Confirmation and reminders before the visit, rebooking for no-shows", "Show rate"],
            ["First visit", "Treatment plan and the next appointment booked in the chair", "Cost per new patient"],
          ],
        },
        after: ["Our dental lead generation services set up every step in your own accounts, so the ads, the booking page and the patient data stay with your practice."],
      },
    ],
    faq: [
      { q: "What is dental marketing?", a: "Dental marketing is how a dental practice attracts people who need dental care and turns them into booked, attended appointments. It usually combines a strong Google Business Profile, reviews, local ads with a clear new-patient offer, online booking and reminders before each visit." },
      { q: "What do dental lead generation services include?", a: "Ours include the new-patient offer, local ads in your own ad account, a booking page, instant text and email follow-up, reminders before every visit and reporting on cost per new patient. Leads go to your practice only." },
      { q: "What is the best marketing for dentists?", a: "For most practices, the steadiest new-patient flow comes from a complete Google Business Profile with recent reviews, plus local ads with one clear offer that send people to online booking. Reminders before each visit protect the appointments you already paid to get." },
      { q: "Do Facebook ads work for dentists?", a: "They can work for treatments people plan ahead, when the ad has one clear offer and links to easy online booking. We have not published a dental result yet; our closest clinic receipt shows 44 prepaid consults in six days for a chiropractic practice." },
      { q: "How do dental practices reduce no-shows?", a: "Confirm every booking right away, send reminders by text and email before the visit, and follow up the same day with anyone who misses an appointment. Online booking also helps, because patients choose a time that works for them." },
      { q: "Are the dental leads exclusive?", a: "Yes. Ads run in your own ad account and inquiries go straight to your practice's CRM, so no other office receives them. The pages, automations and data stay with your practice." },
    ],
    related: ["/lead-generation/chiropractic", "/lead-generation/med-spa", "/services/missed-call-text-back", "/blog/chiropractic-marketing-ideas", "/lead-generation/financial-advisors"],
  },
  {
    slug: "construction",
    name: "Construction",
    keyword: "construction marketing",
    hubCard: { figure: "New", detail: "The project lead system we run for home-service companies, built for builders and contractors." },
    metaTitle: "Sales Funnel for Construction Companies: Project Leads",
    metaDescription:
      "A sales funnel for construction companies, builders and contractors: project-specific ads, a quote funnel with photos and fast follow-up that books site visits.",
    eyebrow: "Construction marketing",
    h1: "Sales Funnel for Construction Companies and Home Builders That Brings Project Leads",
    intro:
      "Construction marketing for builders and contractors who want more of the right projects. We build a sales funnel for your construction company: ads for the work you do best, a quote funnel that asks the scope, budget and timeline, and follow-up that books a site visit while the owner is still choosing.",
    stats: [
      { value: "211", label: "Leads · home-services receipt" },
      { value: "$11.27", label: "Cost per lead · same receipt" },
      { value: "100%", label: "Exclusive · your ad account" },
      { value: "4", label: "Parts, one system" },
    ],
    receiptsIntro: "We do not have a published construction receipt yet. This is the closest one: a home-service contractor running the same system. Click to inspect.",
    receipts: [
      { id: "cn-home", src: "/workprof/wp-005.webp", figure: "211 leads · $11.27", label: "Florida home services · Meta Ads", detail: "211 website leads on $2,377.62 spend across roofing, gutters and solar ads.", period: "May 9 to May 15, 2026" },
    ],
    problems: [
      { title: "Unqualified inquiries", body: "Generic ads bring people with no budget or no timeline, and estimators lose days on site visits that go nowhere." },
      { title: "Feast or famine", body: "Work comes from referrals in waves, so there is no steady way to fill the pipeline between big jobs." },
      { title: "No proof online", body: "Owners want to see finished projects before they call. Without photos and details, they move on." },
    ],
    steps: [
      { title: "Project offers", body: "Ads for the projects you want most, such as additions, custom builds, remodels or commercial work.", points: ["Project-specific angles", "Real project photos", "Service-area targeting"] },
      { title: "Quote funnel", body: "A form that asks the scope, budget range, timeline and location before the site visit.", points: ["Budget and timeline", "Photo or plan upload", "Mobile-first"] },
      { title: "Fast follow-up", body: "A text and email with a booking link for a site visit, and reminders before it.", points: ["Instant SMS and email", "Site visit booking", "Reminders"] },
      { title: "Pipeline", body: "Every lead tracked from inquiry to signed contract, with cost per signed project.", points: ["CRM pipeline", "Contract value tracking", "Weekly numbers"] },
    ],
    extra: {
      title: "How to get construction leads that turn into contracts",
      items: [
        "Advertise the project types you want, with your own finished work.",
        "Ask budget and timeline in the form so estimators see fit before the visit.",
        "Book site visits online with reminders.",
        "Follow up on every estimate within two days.",
        "Ask finished clients for reviews and photos you can show.",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-07.webp",
      height: 10352,
      title: "A local-business lead funnel we built",
      body: "An offer, proof and a booking step for local service businesses. Construction funnels use the same structure with scope, budget and timeline questions.",
      href: "/funnels",
      alt: "Local-business lead funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 3000, cpl: 25, book: 30, close: 20, value: 25000 },
      note: "All values are example inputs, because we have no published construction receipt yet. Replace them with your own numbers.",
      valueLabel: "Average project value",
    },
    sections: [
      {
        eyebrow: "Construction sales funnel",
        title: "The sales funnel for a construction company",
        body: ["A sales funnel for a construction company has fewer steps than an online sale, but each one has a job to do and a number to watch:"],
        table: {
          columns: ["Stage", "What happens", "What to measure"],
          rows: [
            ["Ad", "A real project shown to owners in your service area", "Cost per quote request"],
            ["Quote form", "Scope, budget range, timeline and location asked up front", "Share of leads that fit"],
            ["Follow-up", "Instant text and email with a site-visit booking link", "Site visits booked"],
            ["Site visit and estimate", "Reminders before the visit, estimate sent fast", "Estimates sent"],
            ["Contract", "Follow-up while the owner compares bids", "Cost per signed project"],
          ],
        },
      },
      {
        eyebrow: "Construction paid ads",
        title: "Paid ads for construction companies: what to run",
        body: ["Paid ads bring construction leads between referrals, when each ad matches one project type and sends people to a form that qualifies them."],
        table: {
          columns: ["Ad type", "Works for", "Send people to"],
          rows: [
            ["Google search ads", "People already searching for a builder, remodeler or contractor in your area", "A quote form with scope, budget and timeline"],
            ["Facebook and Instagram ads", "Planned projects such as additions, custom homes and remodels, shown with finished photos", "A short form with photo upload"],
            ["Retargeting ads", "People who visited your project gallery but did not ask for a quote", "The same quote form"],
            ["Google Local Services or map visibility", "Nearby owners ready to call", "Your phone line with missed call text back"],
          ],
        },
        after: ["Judge each campaign by cost per site visit and cost per signed project, not cost per lead. See [cost per lead by industry](/blog/cost-per-lead-by-industry) for why."],
      },
      {
        eyebrow: "Home builders",
        title: "Sales and marketing for home builders",
        body: [
          "A home builder sales funnel works like the construction funnel above, with a longer decision. Ads show finished homes or floor plans to people in your build area. A form asks the lot status, budget range and move-in timeline. Buyers who fit get a call or a model home visit booked, and the rest get regular follow-up until they are ready.",
          "Marketing materials for builders do the most work inside that funnel: photos of finished homes, plans with price ranges and reviews from past buyers. Put them on the page the ad sends people to, not only in a brochure.",
        ],
      },
    ],
    faq: [
      { q: "What is construction marketing?", a: "Construction marketing is how a builder or contractor attracts property owners with a real project and turns them into site visits and signed contracts. It usually combines project photos, local ads, a quote form that asks scope and budget, fast follow-up and reviews from past clients." },
      { q: "What is a home builder sales funnel?", a: "It is the path from an ad to a signed build contract: an ad with finished homes or plans, a form that asks lot status, budget and timeline, a booked call or model home visit, and follow-up until the buyer is ready to sign." },
      { q: "How do construction companies get leads?", a: "Referrals, a strong Google Business Profile, local ads that show real finished projects and a quote form that asks scope, budget and timeline. Fast follow-up and online site-visit booking turn more of those leads into estimates and contracts." },
      { q: "How do you qualify construction leads?", a: "Ask the project type, budget range, timeline and location in the form before anyone visits the site. Leads that fit get a booking link right away; the rest get a helpful reply. This saves estimators from long trips to projects that will not go ahead." },
      { q: "Do Facebook ads work for contractors?", a: "They can, when the ads show real projects and send people to a short form with qualifying questions. We have not published a construction result yet; our closest contractor receipt shows 211 home-service leads at $11.27 each in 7 days." },
      { q: "Are the construction leads exclusive?", a: "Yes. Ads run in your own ad account and leads go straight to your CRM, so no other contractor receives them. The pages, automations and data stay with your company." },
    ],
    related: ["/lead-generation/home-improvement", "/lead-generation/electricians", "/lead-generation/plumbing", "/blog/how-to-get-home-improvement-leads", "/lead-generation/real-estate"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    keyword: "real estate lead generation",
    hubCard: { figure: "New", detail: "The lead funnel and fast follow-up we run for mortgage teams, built for real estate agents." },
    metaTitle: "Real Estate Lead Generation for Agents and Teams | MDF™",
    metaDescription:
      "Real estate lead generation with your own ads, a buyer or seller funnel and instant follow-up, so every lead is exclusive and contacted in seconds.",
    eyebrow: "Real estate lead generation",
    h1: "Real Estate Lead Generation With Exclusive Buyer and Seller Leads",
    intro:
      "Real estate lead generation that runs in your own accounts: separate funnels for buyers and sellers, a few qualifying questions, and a text and email within seconds so agents talk to leads while they are still searching.",
    stats: [
      { value: "10,172", label: "Leads · mortgage receipt" },
      { value: "$8.06", label: "Cost per lead · same receipt" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "100%", label: "Exclusive · your ad account" },
    ],
    receiptsIntro: "We do not have a published real estate receipt yet. This is the closest one: a mortgage lead funnel built on the same system. Click to inspect.",
    receipts: [
      { id: "re-mtg", src: "/workprof/wp-008.webp", figure: "10,172 leads", label: "Mortgage lead generation · Meta Ads", detail: "$81,984 spend across 8 campaigns at an $8.06 average cost per lead.", period: "Apr 1 to Apr 30, 2026" },
    ],
    problems: [
      { title: "Portal leads are shared", body: "Leads from listing portals often go to several agents, so you race others to the first call." },
      { title: "Buyers and sellers mixed", body: "One generic funnel treats a first-time buyer and a homeowner thinking of selling the same way." },
      { title: "Slow first contact", body: "Online leads go cold quickly. An agent who calls back hours later rarely gets the appointment." },
    ],
    steps: [
      { title: "Buyer and seller offers", body: "Separate ads and offers for buyers and sellers in your farm area.", points: ["Buyer angles", "Seller and home value angles", "Area targeting"] },
      { title: "Qualifying funnel", body: "A few questions on timeline, price range and financing, so agents know who to call first.", points: ["Timeline question", "Price range", "Mobile-first"] },
      { title: "Instant follow-up", body: "A text and email within seconds, with a booking link for a call or showing.", points: ["Instant SMS and email", "Booking link", "Long-term nurture"] },
      { title: "Pipeline", body: "Every lead tracked by source and stage, from first contact to closed deal.", points: ["CRM pipeline", "Source tracking", "Agent routing"] },
    ],
    extra: {
      title: "How real estate agents get more leads",
      items: [
        "Run separate funnels for buyers and sellers.",
        "Ask timeline and price range so the hottest leads are called first.",
        "Reply within seconds with an automatic text, then call.",
        "Nurture long-timeline leads with regular, useful updates.",
        "Track which ads bring closed deals, not just leads.",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-01.webp",
      height: 4906,
      title: "A mortgage funnel we built",
      body: "Ads, offer, video and a booked consult in one path. Real estate funnels use the same structure for buyers and sellers.",
      href: "/funnels",
      alt: "Mortgage funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 2000, cpl: 15, book: 20, close: 10, value: 8000 },
      note: "All values are example inputs, because we have no published real estate receipt yet. Replace them with your own numbers.",
      valueLabel: "Average commission per deal",
    },
    sections: [
      {
        eyebrow: "Real estate sales funnel",
        title: "The real estate sales funnel, step by step",
        body: ["A sales funnel for real estate works best as two funnels, one for buyers and one for sellers, because they want different things from an agent:"],
        table: {
          columns: ["Step", "Buyer funnel", "Seller funnel"],
          rows: [
            ["Ad", "New listings or a first-time buyer guide for your area", "A free home value estimate for your farm area"],
            ["Form", "Price range, timeline and whether they are pre-approved", "Address, timeline and reason for selling"],
            ["Instant follow-up", "Text with matching listings and a link to book a showing", "Text confirming the estimate and a link to book a valuation visit"],
            ["Nurture", "New listing alerts by email and text", "Market updates for their street"],
            ["Goal", "Booked showing or buyer consultation", "Listing appointment"],
          ],
        },
        after: ["You can build this on ClickFunnels, GoHighLevel or another platform. The platform matters less than separate offers, fast follow-up and tracking from lead to closed deal. For a mortgage example of the same structure, see [mortgage lead generation](/lead-generation/mortgage)."],
      },
    ],
    faq: [
      { q: "What is real estate lead generation?", a: "Real estate lead generation is how agents and teams attract people who plan to buy or sell a home and turn them into conversations, appointments and closed deals. It usually combines targeted ads, a funnel with qualifying questions, fast follow-up and long-term nurture for people who are not ready yet." },
      { q: "What is a real estate sales funnel?", a: "It is the path from an ad to a booked showing or listing appointment: a buyer or seller offer, a short form, an instant text and email, nurture messages and a booking step. Buyers and sellers each get their own funnel." },
      { q: "How do real estate agents get leads?", a: "Through referrals, their sphere, listing portals, open houses and their own ad funnels. Their own funnels keep every lead exclusive, and fast follow-up by text and phone turns more of those leads into appointments before another agent reaches them." },
      { q: "Are portal leads better than your own leads?", a: "Portal leads are quick to start but are often shared with other agents. Your own ads and funnel take more setup but keep every lead exclusive, and you control the questions, the follow-up and the data." },
      { q: "How fast should agents call a new lead?", a: "Within minutes. Online real estate leads go cold quickly and often contact several agents. An automatic text the moment the lead arrives, followed by a call, gives you the best chance of booking the conversation first." },
      { q: "Do you have real estate results?", a: "Not published yet. The closest receipt on this page is a mortgage lead funnel that brought 10,172 leads in one month at $8.06 each, built on the same system of ads, qualifying questions and instant follow-up." },
    ],
    related: ["/lead-generation/mortgage", "/lead-generation/insurance", "/lead-generation/financial-advisors", "/blog/exclusive-vs-shared-leads", "/lead-generation/construction"],
  },
  {
    slug: "med-spa",
    name: "Med Spa",
    keyword: "med spa marketing",
    hubCard: { figure: "New", detail: "The prepaid appointment system we run for clinics, built for med spas and aesthetics practices." },
    metaTitle: "Med Spa Marketing and Patient Acquisition Funnel | MDF™",
    metaDescription:
      "Med spa marketing with local ads, a treatment-specific offer, online booking and reminders, built to book consultations that show up.",
    eyebrow: "Med spa marketing",
    h1: "Med Spa Marketing and a Patient Acquisition Funnel That Books Consults That Show Up",
    intro:
      "Med spa marketing built around one treatment at a time: a clear offer, local ads in your own account, a booking page with a small deposit if you use one, and reminders before every visit, so more booked clients arrive.",
    stats: [
      { value: "44", label: "Prepaid consults · clinic receipt" },
      { value: "$6,153", label: "Revenue · same receipt" },
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "100%", label: "Exclusive · your ad account" },
    ],
    receiptsIntro: "We do not have a published med spa receipt yet. This is the closest one: a clinic using a prepaid booking offer on the same system. Click to inspect.",
    receipts: [
      { id: "ms-clinic", src: "/workprof/wp-032.webp", figure: "44 prepaid consults", label: "US chiropractic clinic · Meta Ads", detail: "$6,153.29 in purchases on $1,714.17 spend across 7 campaigns, 3.59 ROAS, $38.96 per purchase.", period: "Jun 28 to Jul 3, 2026" },
    ],
    problems: [
      { title: "Discount shoppers", body: "Deep discounts bring people who never return for a second treatment." },
      { title: "No-shows", body: "Free consultations fill the calendar with people who do not arrive." },
      { title: "One ad for everything", body: "A single ad for every treatment speaks to no one. Specific treatments need specific offers." },
    ],
    steps: [
      { title: "Treatment offers", body: "One campaign per treatment you want more of, with your own before and after work where you are allowed to show it.", points: ["Treatment-specific offers", "Local radius targeting", "Your own photos"] },
      { title: "Booking page", body: "A short page that explains the treatment, what the visit includes and lets clients book, with an optional deposit.", points: ["Online booking", "Optional deposit", "Mobile-first"] },
      { title: "Reminders", body: "Confirmation and reminder texts before every visit, and fast replies to questions.", points: ["Reminders", "Missed call text back", "No-show follow-up"] },
      { title: "Rebooking", body: "Follow-up that rebooks clients for their next treatment, with every client tracked in the CRM.", points: ["Rebooking messages", "CRM pipeline", "Cost per booked client"] },
    ],
    extra: {
      title: "What to look for in a med spa marketing agency",
      items: [
        "Real results from client ad accounts, with dates.",
        "Campaigns and data built in your own accounts.",
        "Reporting on attended appointments, not just leads.",
        "Booking and reminders included, not only ads.",
        "Clear pricing before you sign.",
      ],
    },
    showcase: {
      src: "/images/funnels/funnel-05.webp",
      height: 13190,
      title: "A health-program funnel we built",
      body: "A video-led funnel with an offer and a checkout. Med spa funnels use the same structure for treatment bookings.",
      href: "/funnels",
      alt: "Health program funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 2000, cpl: 35, book: 50, close: 50, value: 900 },
      note: "All values are example inputs, because we have no published med spa receipt yet. Replace them with your own numbers.",
      valueLabel: "Average client value",
    },
    faq: [
      { q: "What is med spa marketing?", a: "Med spa marketing is how a med spa attracts people interested in a treatment and turns them into booked, attended appointments and repeat clients. It usually combines local ads with one clear treatment offer, a booking page, reminders, reviews and follow-up that rebooks the next visit." },
      { q: "How do med spas get more clients?", a: "Promote one treatment at a time with a clear offer, make booking easy online, send reminders before every visit, and rebook clients for their next treatment. A complete Google Business Profile with reviews helps new clients choose you." },
      { q: "How do med spas reduce no-shows?", a: "Confirm every booking right away, send reminders by text before the visit, and consider a small deposit at booking. In our closest clinic receipt, a prepaid first visit brought 44 prepaid consults in six days, because people who pay up front are more likely to attend." },
      { q: "What should a med spa marketing agency include?", a: "Ads, a booking page, reminders and follow-up, reporting on attended appointments rather than leads, and campaigns built in your own accounts. Ask for dated results from real client accounts before you sign." },
      { q: "Do you have med spa results?", a: "Not published yet. The closest receipt on this page is a clinic that used a prepaid booking offer: 44 prepaid consults and $6,153 in revenue on $1,714 of ad spend in six days." },
    ],
    related: ["/lead-generation/dental", "/lead-generation/chiropractic", "/blog/chiropractic-marketing-ideas", "/services/missed-call-text-back", "/lead-generation/financial-advisors"],
  },
  {
    slug: "financial-advisors",
    name: "Financial Advisors",
    keyword: "financial advisor marketing",
    metaTitle: "Financial Advisor Marketing That Books Consultations | MDF™",
    metaDescription:
      "Financial advisor marketing with targeted ads, a qualifying funnel and fast follow-up. Real receipt: 1,308 phone-verified wealth leads at $14.67 each.",
    eyebrow: "Financial advisor marketing",
    h1: "Financial Advisor Marketing That Books Qualified Consultations",
    intro:
      "Financial advisor marketing that brings prospects who fit your practice: targeted ads in your own account, a funnel that asks the questions you need before a meeting, phone verification, and follow-up that books the consultation.",
    stats: [
      { value: "1,308", label: "Phone-verified leads · 28 days" },
      { value: "$14.67", label: "Cost per lead" },
      { value: "$19,190", label: "Ad spend" },
      { value: "100%", label: "Exclusive · your ad account" },
    ],
    receiptsIntro: "Screenshot from a wealth management client's ad account. Click to inspect.",
    receipts: [
      { id: "fa-wealth", src: "/workprof/wp-025.webp", figure: "1,308 leads · $14.67", label: "Wealth management · Meta Ads", detail: "1,308 phone-verified wealth leads generated on $19,190 spend in 28 days.", period: "28-day window" },
    ],
    caseResult: {
      eyebrow: "Case result",
      title: "1,308 phone-verified wealth management leads in 28 days",
      body: "Meta Ads sent prospects to a qualifying funnel with phone verification, so every lead had a confirmed number before an advisor called. In 28 days it produced 1,308 leads on $19,190 of ad spend, at $14.67 per lead.",
      metrics: [
        { value: "1,308", label: "Leads" },
        { value: "$14.67", label: "Cost per lead" },
        { value: "$19,190", label: "Ad spend" },
        { value: "28", label: "Days" },
      ],
      href: "/work-proof",
      linkLabel: "See the receipt",
    },
    problems: [
      { title: "Unqualified prospects", body: "Generic ads bring people who do not match your minimums or services, and advisor time is wasted." },
      { title: "Fake numbers", body: "Without phone verification, a share of form leads cannot be reached at all." },
      { title: "Slow follow-up", body: "Prospects who ask for a consultation and hear nothing for a day often move on." },
    ],
    steps: [
      { title: "Targeted offer", body: "An offer for the clients you serve, such as retirement planning or a portfolio review.", points: ["Audience targeting", "Clear offer", "Your approved wording"] },
      { title: "Qualifying funnel", body: "A few questions you choose before the meeting, with phone verification.", points: ["Qualifying questions", "Phone verification", "Mobile-first"] },
      { title: "Fast follow-up", body: "A text and email with a booking link, and reminders before the consultation.", points: ["Instant SMS and email", "Consultation booking", "Reminders"] },
      { title: "Pipeline", body: "Every lead tracked from inquiry to meeting to client, with cost per meeting.", points: ["CRM pipeline", "Source tracking", "Cost per meeting"] },
    ],
    showcase: {
      src: "/images/funnels/funnel-02.webp",
      height: 5172,
      title: "A consult-first funnel we built",
      body: "Credibility, proof and a private consultation booking for high-value buyers. Advisor funnels use the same consult-first structure.",
      href: "/funnels",
      alt: "Consult-first funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 3000, cpl: 14.67, book: 20, close: 20, value: 5000 },
      note: "Cost per lead defaults to the $14.67 receipt above. Booking rate, close rate and client value are example inputs, so replace them with yours.",
      valueLabel: "Average first-year client value",
    },
    faq: [
      { q: "What is financial advisor marketing?", a: "Financial advisor marketing is how an advisor or firm attracts people who fit their services and turns them into booked consultations and clients. It usually combines targeted ads, a qualifying funnel, phone verification, fast follow-up and content that builds trust over time." },
      { q: "How do financial advisors get clients?", a: "Through referrals, seminars and content, and their own lead funnels. A funnel with qualifying questions and phone verification brings prospects who match your services, and fast follow-up turns more of them into consultations." },
      { q: "Do Facebook ads work for financial advisors?", a: "They can. In one wealth management account, Meta Ads with a qualifying funnel and phone verification brought 1,308 leads in 28 days at $14.67 each. Results depend on your offer, audience and follow-up." },
      { q: "What is phone verification and why use it?", a: "Phone verification asks the prospect to confirm their number with a one-time code before the form is submitted. It removes fake and mistyped numbers, so advisors spend their time calling people who can actually be reached." },
      { q: "Who approves the ad wording?", a: "You do. Financial services often have wording rules, so you approve every ad and page before it runs. We build the campaigns and funnel in your own accounts." },
    ],
    related: ["/lead-generation/insurance", "/lead-generation/mortgage", "/lead-generation/real-estate", "/blog/cost-per-lead-by-industry", "/lead-generation/dental"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    keyword: "insurance marketing",
    hubCard: { figure: "Built", detail: "An automated policy acquisition funnel we built for an insurance agency, from first lead to renewal." },
    metaTitle: "Insurance Marketing That Books Quote Calls | MDF™",
    metaDescription:
      "Insurance marketing for agents and agencies: targeted ads, a quote funnel, instant follow-up and renewal reminders built in your own accounts.",
    eyebrow: "Insurance marketing",
    h1: "Insurance Marketing That Turns Quote Requests Into Policies",
    intro:
      "Insurance marketing for agents and agencies: ads for the lines you write, a quote funnel that asks the details you need, a reply within seconds, and follow-up for renewals and referrals, all in your own accounts.",
    stats: [
      { value: "Seconds", label: "Until a new lead gets a text" },
      { value: "100%", label: "Exclusive · your ad account" },
      { value: "$12.57", label: "CPL · form-lead receipt" },
      { value: "4", label: "Parts, one system" },
    ],
    receiptsIntro: "We do not have a published insurance receipt yet. This is the closest one: a form-lead campaign on the same system. Click to inspect.",
    receipts: [
      { id: "in-lead", src: "/workprof/wp-003.webp", figure: "201 leads · $12.57", label: "Lead gen campaign · Meta Ads", detail: "201 qualified form leads generated across 3 campaigns on $2,527 spend.", period: "3 campaigns" },
    ],
    problems: [
      { title: "Shared quote leads", body: "Bought quote leads are often sent to several agents, so you race others on price." },
      { title: "Slow replies", body: "People comparing quotes choose whoever responds first with a real number." },
      { title: "No follow-up after the policy", body: "Without renewal and referral reminders, the value of each new client stops at the first policy." },
    ],
    steps: [
      { title: "Line-specific offers", body: "Separate ads for the lines you write, such as auto, home, life or business insurance.", points: ["One campaign per line", "Audience targeting", "Your approved wording"] },
      { title: "Quote funnel", body: "A short form that asks the details you need to quote, so the first call is useful.", points: ["Quote questions", "Mobile-first", "Instant confirmation"] },
      { title: "Fast follow-up", body: "A text and email within seconds and a booking link for a quote call.", points: ["Instant SMS and email", "Quote call booking", "Missed call text back"] },
      { title: "Renewals and referrals", body: "Reminders before renewals and requests for referrals, with every policy tracked in the CRM.", points: ["Renewal reminders", "Referral requests", "CRM pipeline"] },
    ],
    showcase: {
      src: "/images/funnels/funnel-04.webp",
      height: 8318,
      title: "Pluto Insurance: a funnel we built",
      body: "Insurance CRM and follow-up from first lead to policy sold, renewals and referrals.",
      href: "/funnels",
      alt: "Pluto Insurance funnel built by Million Dollar Funnel",
    },
    calculator: {
      defaults: { budget: 2000, cpl: 15, book: 35, close: 25, value: 1200 },
      note: "All values are example inputs, because we have no published insurance receipt yet. Replace them with your own numbers.",
      valueLabel: "Average first-year commission per client",
    },
    faq: [
      { q: "What is insurance marketing?", a: "Insurance marketing is how agents and agencies attract people who need coverage and turn them into quotes, policies and long-term clients. It usually combines targeted ads by line of insurance, a quote form, fast follow-up, renewal reminders and referral requests." },
      { q: "How do insurance agents get leads?", a: "Through referrals, bought leads and their own ad funnels. Their own funnels keep every lead exclusive and let the agent ask the exact quote questions they need, and fast follow-up turns more of those leads into quote calls." },
      { q: "Are bought insurance leads worth it?", a: "They are quick to start, but they are often shared with other agents, which turns each lead into a price race. Your own ads and funnel take setup work but keep every lead exclusive. Compare both on cost per policy written, not cost per lead." },
      { q: "How fast should agents follow up on quote requests?", a: "Within minutes. People comparing insurance quotes often choose the first agent who replies with a real number. An automatic text with a booking link, followed by a call, gives you the best chance." },
      { q: "Do you have insurance results?", a: "Not as a published receipt yet. We built the Pluto Insurance funnel shown on this page, covering the path from first lead to policy sold, renewals and referrals. The closest published receipt is a form-lead campaign with 201 leads at $12.57 each." },
    ],
    related: ["/lead-generation/financial-advisors", "/lead-generation/real-estate", "/lead-generation/mortgage", "/blog/exclusive-vs-shared-leads", "/funnels"],
  },
];

/** Industries this site owns (excludes keywords handed to sister sites). */
export const ACTIVE_INDUSTRIES = INDUSTRIES.filter((i) => !i.partner);

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
