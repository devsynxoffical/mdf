/** Shared site copy for subpages */

export const SITE = {
  email: "hello@milliondollarfunnels.us",
  /** Main business phone, US number, also on WhatsApp (given by the owner, 23 Dec 2026). Used by every button. */
  phone: "+13312843670",
  phoneDisplay: "+1 (331) 284-3670",
  whatsapp: "https://wa.me/13312843670",
  /** India phone, also on WhatsApp (given by the owner, 4 Dec 2026). Shown on the contact page, and used by the
   *  buttons for visitors whose device is set to India time. */
  phoneIndia: "+918287782334",
  phoneIndiaDisplay: "+91 82877 82334",
  whatsappIndia: "https://wa.me/918287782334",
  brand: "Million Dollar Funnel™",
};

/** Parent company and its Google Business Profile (given by the owner, 17 Dec 2026). */
export const PARENT = {
  name: "Vaishali Media Productions LLC",
  shortName: "VMPL",
  locality: "Rajouri Garden",
  city: "New Delhi",
  region: "Delhi",
  country: "IN",
  googleProfile: "https://share.google/mzNtE3dN27B7hNJGo",
};

/** Official profiles (given by the owner, 6 Dec 2026). "profile" ones go into Organization sameAs. */
export const SOCIALS = [
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61583427835259", profile: true },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/milliondollarmedia", profile: true },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/milliondollarmediaofficial/", profile: true },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@milliondollarmediaofficial", profile: true },
  { key: "community", label: "Facebook community", href: "https://www.facebook.com/groups/milliondollarmedia", profile: false },
] as const;

export const SITE_FAQ = [
  {
    q: "Who do you help with the Million Dollar Funnel™ System?",
    a: "High-ticket service providers, coaches, consultants, and agencies already generating revenue who need a predictable acquisition system, not referrals and word of mouth. Best fit: teams ready to sell a low-ticket offer consistently so high-ticket can scale on a real foundation.",
  },
  {
    q: "What’s included in your Million Dollar Funnel™ System?",
    a: "Landing architecture, offer & path mapping, A2P compliance, AI automations, SMS & email sequences, voicemail drops, CRM setup, tracking, and launch support, built, launched, and managed by our team so you never touch the tech.",
  },
  {
    q: "Do you handle the technical side of the funnel?",
    a: "All of it. Integrations, pixels, UTMs, deliverability, CRM pipelines, and follow-up logic. You review strategy and creative direction; we own the build.",
  },
  {
    q: "Can you help me get more bookings with ad funnels?",
    a: "Yes, that’s the point. Ads feed the funnel; the funnel qualifies and books. We prefer managing both sides so traffic, offer, and backend are built for each other instead of bolted together later.",
  },
  {
    q: "Do you provide customized funnels on existing platforms?",
    a: "Usually yes. We audit what you have, keep what converts, rebuild what leaks, and wire tracking so you can scale without guessing which step is broken.",
  },
  {
    q: "How fast does it go live?",
    a: "Most installs are live on real traffic in three to four weeks, then tightened week after week. Exact timeline depends on offer clarity, assets, and compliance requirements.",
  },
  {
    q: "Do I need a low-ticket offer first?",
    a: "If you’re stuck in high-ticket hype with inconsistent front-end sales, yes, we usually start by making the low-ticket convert reliably. That volume funds ads and feeds high-ticket closes.",
  },
  {
    q: "What does a strategy call cover?",
    a: "A 15 to 20 minute session: we review your offer, current funnel/stack, where revenue is leaking, and whether Million Dollar Funnel™ is the right fit. Clear next step, only if we’re aligned.",
  },
  {
    q: "Is this performance-backed / risk-free?",
    a: "Engagements are scoped in writing. We stand behind the system architecture and execution standards. Specific guarantees (if any) are defined per agreement, never vague social-media promises.",
  },
  {
    q: "Who is this not for?",
    a: "Complete beginners with no offer, teams that won’t run ads or follow-up, or anyone looking for a “set and forget” course instead of a built acquisition machine.",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Map The Offer",
    body: "Who it’s for, what it promises, and the one action it must cause, before a single page is designed.",
    details: [
      "Ideal client & exclusion criteria",
      "Low-ticket vs high-ticket ladder",
      "Primary conversion event defined",
      "Messaging angles that match the niche",
    ],
  },
  {
    num: "02",
    title: "Architect The Path",
    body: "Mapped in words first. A pretty page on a broken path stays broken.",
    details: [
      "Step-by-step prospect journey",
      "Qualification gates & routing rules",
      "Tracking plan (pixels, UTMs, events)",
      "Leak points identified before build",
    ],
  },
  {
    num: "03",
    title: "Build The Pages",
    body: "Landing architecture that qualifies on entry and pushes the right prospects deeper.",
    details: [
      "Landing / VSL / application structure",
      "Mobile-first conversion layout",
      "Offer clarity above the fold",
      "Speed + compliance-ready setup",
    ],
  },
  {
    num: "04",
    title: "Wire The Follow-Up",
    body: "A2P, SMS, email, voicemail, answering in seconds so revenue stops leaking between clicks.",
    details: [
      "AI + human handoff timing",
      "SMS / email / voicemail sequences",
      "CRM stages that sales can trust",
      "Missed-call & no-show recovery",
    ],
  },
  {
    num: "05",
    title: "Launch & Compound",
    body: "Live on real traffic, measured daily, tightened week after week until the system compounds.",
    details: [
      "Traffic live with clean attribution",
      "Weekly optimization loops",
      "Creative + offer tests that matter",
      "Scale rules once unit economics hold",
    ],
  },
];

export const SERVICES = [
  {
    title: "Landing Architecture",
    body: "High-converting pages built for your offer, traffic source, and ticket size, not generic templates.",
  },
  {
    title: "A2P Compliance & Setup",
    body: "Compliant messaging rails so SMS follow-up actually delivers instead of dying in carrier filters.",
  },
  {
    title: "AI Automations",
    body: "Qualification and routing that responds in under 60 seconds while your calendar stays protected.",
  },
  {
    title: "SMS & Email Sequences",
    body: "Multi-touch nurture that books calls without you personally chasing every lead.",
  },
  {
    title: "Voicemail Drops",
    body: "High-intent touchpoints that cut through inbox noise when email alone isn’t enough.",
  },
  {
    title: "CRM Management",
    body: "Clean pipeline, clear tracking, and stages your team can run, no more guessing where revenue leaked.",
  },
];

export const ABOUT_PRINCIPLES = [
  {
    title: "Foundation before hype",
    body: "High-ticket doesn’t scale on a broken low-ticket front end. We fix the foundation first.",
  },
  {
    title: "Backend is the product",
    body: "Tracking, conversion, and follow-up are one machine, not three disconnected tools.",
  },
  {
    title: "Tight niches win",
    body: "Big 4 markets (US, UK, Canada, Australia) in focused niches beat spray-and-pray spend every time.",
  },
  {
    title: "You don’t touch the tech",
    body: "We build and operate the system. You stay on strategy, delivery, and closing.",
  },
];

export const ABOUT_TIMELINE = [
  {
    year: "11 yrs",
    label: "Paid media",
    body: "$50M+ Facebook ad spend across service businesses and coaching offers.",
  },
  {
    year: "500+",
    label: "Businesses",
    body: "Service businesses scaled with acquisition systems built for their niche.",
  },
  {
    year: "100+",
    label: "Founders",
    body: "Founders mentored on offer, funnel, and scale discipline.",
  },
  {
    year: "Today",
    label: "MDF™",
    body: "Million Dollar Funnel™, the repeatable install for predictable client acquisition.",
  },
];
