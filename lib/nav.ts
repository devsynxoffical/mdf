/**
 * Header mega menu. Kept as small static data (not the full page data files) so the
 * client bundle stays light. Every figure here is published on the site.
 */
export type NavLink = { label: string; href: string; desc?: string };
export type NavCard = { label: string; href: string; figure: string; figureLabel: string; desc: string };

export const NAV_CASES: NavCard[] = [
  {
    label: "$1.52M Case Study",
    href: "/cases/1-52m-case-study",
    figure: "$1.52M",
    figureLabel: "in 19 months",
    desc: "One high-ticket offer, a VSL funnel and automated follow-up.",
  },
  {
    label: "Coaching LTO",
    href: "/cases/coaching-lto",
    figure: "13,630",
    figureLabel: "low ticket sales",
    desc: "$847,307 in revenue at a 3.32 return on ad spend.",
  },
];

export const NAV_PROOF: NavLink[] = [
  { label: "Work Proof", href: "/work-proof", desc: "40 verified ad and CRM receipts" },
  { label: "eCommerce and DTC cases", href: "/cases/ecommerce", desc: "123 brand results with videos" },
  { label: "All case studies", href: "/cases", desc: "Lead generation and eCommerce" },
];

export const NAV_SERVICES: { title: string; links: NavLink[] }[] = [
  {
    title: "Sales funnels",
    links: [
      { label: "Sales Funnel Agency", href: "/sales-funnel-agency", desc: "Built, launched and improved for you" },
      { label: "Done-For-You Sales Funnels", href: "/services/done-for-you-sales-funnels", desc: "Copy, design, build and follow-up" },
      { label: "VSL Funnels", href: "/services/vsl-funnels", desc: "Video sales letter to booked call" },
      { label: "Webinar Funnels", href: "/services/webinar-funnels", desc: "Registrations, show-ups and sales" },
      { label: "Application Funnels", href: "/services/application-funnels", desc: "Qualify before the calendar" },
      { label: "Low Ticket Funnels", href: "/services/low-ticket-funnels", desc: "Offers that help pay for ads" },
      { label: "Sales Funnels for Coaches", href: "/services/sales-funnels-for-coaches", desc: "Webinar, VSL and application" },
      { label: "Landing Page Design", href: "/services/landing-page-design", desc: "Pages built for paid traffic" },
      { label: "ClickFunnels Alternative", href: "/clickfunnels-alternative", desc: "A funnel built for you" },
    ],
  },
  {
    title: "Follow-up and automation",
    links: [
      { label: "Marketing Automation Agency", href: "/services/marketing-automation-agency", desc: "CRM, email and SMS follow-up" },
      { label: "SMS Marketing for Small Business", href: "/sms-marketing", desc: "Text follow-up, registration and costs" },
      { label: "Email Follow Up Automation", href: "/follow-up-automation", desc: "Sequences that book calls" },
      { label: "Missed Call Text Back", href: "/services/missed-call-text-back", desc: "A text within seconds" },
      { label: "AI Follow-Up Inside Your Funnel", href: "/services/ai-appointment-setter", desc: "Qualify and book new leads" },
      { label: "GoHighLevel Funnel Setup", href: "/services/gohighlevel-agency", desc: "Pipelines and workflows" },
      { label: "Client Acquisition System", href: "/services/client-acquisition-system", desc: "Ads, funnel and follow-up" },
      { label: "Meta Ads for Funnels", href: "/services/meta-ads-management", desc: "Traffic built for your funnel" },
    ],
  },
];

export const NAV_INDUSTRIES: NavLink[] = [
  { label: "HVAC", href: "/lead-generation/hvac" },
  { label: "Plumbing", href: "/lead-generation/plumbing" },
  { label: "Electricians", href: "/lead-generation/electricians" },
  { label: "Home Improvement", href: "/lead-generation/home-improvement" },
  { label: "Construction", href: "/lead-generation/construction" },
  { label: "Pressure Washing", href: "/lead-generation/pressure-washing" },
  { label: "Lawn Care", href: "/lead-generation/lawn-care" },
  { label: "Pest Control", href: "/lead-generation/pest-control" },
  { label: "Chiropractic", href: "/lead-generation/chiropractic" },
  { label: "Dental", href: "/lead-generation/dental" },
  { label: "Med Spa", href: "/lead-generation/med-spa" },
  { label: "Mortgage", href: "/lead-generation/mortgage" },
  { label: "Solar", href: "/lead-generation/solar" },
  { label: "Real Estate", href: "/lead-generation/real-estate" },
  { label: "Financial Advisors", href: "/lead-generation/financial-advisors" },
  { label: "Insurance", href: "/lead-generation/insurance" },
];

export const NAV_GUIDES: NavLink[] = [
  { label: "Cost per lead by industry", href: "/blog/cost-per-lead-by-industry", desc: "Real numbers from 15 campaigns" },
  { label: "How much does a sales funnel cost?", href: "/blog/how-much-does-a-sales-funnel-cost", desc: "Published prices from $1,497" },
  { label: "Lead generation funnel", href: "/blog/what-is-a-lead-generation-funnel", desc: "What it is, stages and examples" },
  { label: "Sales funnel examples", href: "/blog/sales-funnel-examples", desc: "8 funnels and their results" },
  { label: "High ticket sales", href: "/blog/high-ticket-sales", desc: "How premium offers are sold" },
];
