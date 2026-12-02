/**
 * AEO answer blocks for landing pages (owner request 29 Nov 2026).
 * Each block: an H2 that repeats the main question, a 40 to 60 word direct answer,
 * and "Key facts" that AI answers can quote. Every number comes from a published
 * receipt or case study on this site; prices are the published funnel packages only.
 */
export type AeoBlock = { q: string; a: string; facts: [string, string][] };

export const AEO_UPDATED = "November 2026";

const AREA: [string, string] = ["Service area", "United States, plus the UK, Canada and Australia"];
const FUNNEL_PRICE: [string, string] = ["Price", "Funnel builds from $1,497 to $4,997 (published packages); ad spend and software are paid separately"];
const LEADGEN_PRICE: [string, string] = ["Price", "Ad spend is paid directly to Meta in your own account; setup is scoped after a short call"];
const FUNNEL_TIME: [string, string] = ["Setup time", "Most funnels launch in about two to four weeks"];
const INSTALL_TIME: [string, string] = ["Setup time", "Most installs are live on real traffic in three to four weeks"];

export const AEO: Record<string, AeoBlock> = {
  "/lead-generation/hvac": {
    q: "What is HVAC lead generation and how does it work?",
    a: "HVAC lead generation is the process of attracting homeowners who need heating or cooling work and turning them into booked estimates. We run Facebook ads in your own account, send them to a short qualifying funnel that asks system age and timeline, and text every new lead within seconds so replacements and installs get booked first.",
    facts: [
      ["Who it is for", "HVAC companies that want replacement and install jobs, not only repairs"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a qualifying landing page, GoHighLevel CRM, missed call text back"],
      ["Closest published result", "211 home-service leads in 7 days at $11.27 each (Florida, May 9 to 15, 2026). No HVAC-only result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/chiropractic": {
    q: "What is the best chiropractic marketing for new patients?",
    a: "The chiropractic marketing that brings the steadiest new patients is a simple prepaid first-visit offer, local Facebook and Instagram ads aimed at back pain, neck pain and sciatica, a pay-and-book page and reminder texts before every visit. Prepaying filters out no-shows, and the ad spend is often covered by the consult revenue.",
    facts: [
      ["Who it is for", "Chiropractic practices that want more new patients who actually show up"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a pay-and-book page, SMS and email reminders, GoHighLevel CRM"],
      ["Published result", "44 prepaid consults and $6,153 in revenue on $1,714 of ad spend in six days (US clinic, Jun 28 to Jul 3, 2026)"],
      AREA,
    ],
  },
  "/lead-generation/home-improvement": {
    q: "How does home improvement lead generation work?",
    a: "Home improvement lead generation uses project-specific ads, such as kitchen, bath or exterior work, to reach homeowners in your area. A short quote funnel collects the job details and photos, and an instant text books the estimate. Every lead is exclusive because the campaigns run in your own ad account.",
    facts: [
      ["Who it is for", "Remodelers and exterior, kitchen, bath and home-service contractors"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a photo quote funnel, instant SMS follow-up, GoHighLevel CRM"],
      ["Published result", "211 website leads in 7 days at $11.27 each on $2,377.62 of ad spend (Florida home services, May 9 to 15, 2026)"],
      AREA,
    ],
  },
  "/lead-generation/pressure-washing": {
    q: "How do pressure washing companies get more leads?",
    a: "Pressure washing companies get the most affordable leads from local Facebook ads with a seasonal offer, a quick quote form that asks for the surface and photos, and a text back within minutes. Running the ads in your own account keeps every lead exclusive, so you are not competing with other washers for the same homeowner.",
    facts: [
      ["Who it is for", "Residential and commercial pressure washing and soft washing companies"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a quote funnel with photos, instant SMS follow-up, GoHighLevel CRM"],
      ["Published result", "167 leads at $13.37 each on $2,232.11 of ad spend (Jul 1 to 31, 2026)"],
      AREA,
    ],
  },
  "/lead-generation/mortgage": {
    q: "What is a mortgage lead generation funnel?",
    a: "A mortgage lead generation funnel is a short path that turns loan shoppers into booked calls: a Meta ad with a clear refinance or purchase offer, a few qualifying questions, and instant follow-up by text and email. Because it runs in the broker's own accounts, every lead is exclusive and never resold.",
    facts: [
      ["Who it is for", "Mortgage brokers and loan officers who want their own lead system"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a qualifying funnel, SMS and email follow-up, GoHighLevel CRM"],
      ["Published result", "10,172 mortgage leads at $8.06 each in one month (Apr 1 to 30, 2026)"],
      AREA,
    ],
  },
  "/lead-generation/solar": {
    q: "How do solar companies get homeowner leads?",
    a: "Solar companies get homeowner leads by running local ads that ask a few qualifying questions, such as homeownership, roof and monthly bill, then texting and calling every lead within minutes. A funnel in the company's own accounts keeps the leads exclusive and shows the true cost per appointment.",
    facts: [
      ["Who it is for", "Solar installers and sales teams that want exclusive homeowner leads"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a homeowner qualifying funnel, instant follow-up, GoHighLevel CRM"],
      ["Published result", "300 homeowner leads at $14.71 each (Apr 10 to 20, 2026)"],
      AREA,
    ],
  },
  "/services/done-for-you-sales-funnels": {
    q: "What is a done-for-you sales funnel?",
    a: "A done-for-you sales funnel is a funnel that a funnel builder team plans, writes, designs, builds and launches for you, with checkout or booking, CRM and email and SMS follow-up already connected. You get a working system instead of software you have to figure out, and every step is tracked so it can be improved.",
    facts: [
      ["Who it is for", "Coaches, consultants and service businesses with a proven offer"],
      FUNNEL_PRICE,
      FUNNEL_TIME,
      ["Tools", "GoHighLevel or ClickFunnels, in your own accounts"],
      ["Published result", "One funnel sold 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend"],
    ],
  },
  "/services/missed-call-text-back": {
    q: "What is missed call text back?",
    a: "Missed call text back is an automation that sends a text within seconds to anyone whose call you miss, so the conversation continues by text instead of ending at voicemail. Replies go to your team inbox or an AI assistant, which can answer questions and book the appointment.",
    facts: [
      ["Who it is for", "Service businesses that miss calls while on jobs, in sessions or after hours"],
      ["How fast", "The text goes out within seconds of the missed call, 24/7"],
      ["Tools", "GoHighLevel phone system, two-way SMS inbox, optional AI replies, calendar booking"],
      ["Requirement", "A2P 10DLC registration for US business texting, handled during setup"],
      AREA,
    ],
  },
  "/services/landing-page-design": {
    q: "What makes a landing page design convert?",
    a: "A landing page converts when the headline matches the ad that brought the visitor, the page asks for one clear action, it loads fast on mobile, and proof sits exactly where people hesitate. Tracking on every step shows what to test next, starting with the headline, the offer and the form.",
    facts: [
      ["Who it is for", "Businesses sending paid traffic to a single offer"],
      FUNNEL_PRICE,
      FUNNEL_TIME,
      ["Tools", "GoHighLevel, ClickFunnels or your platform, with forms, calendar and CRM connected"],
      ["Published result", "1,515 registrations from 5,610 unique visitors, a 27.01% opt-in rate (Apr 1 to May 4, 2026)"],
    ],
  },
  "/services/sales-funnels-for-coaches": {
    q: "What is the best sales funnel for coaches?",
    a: "The best sales funnel for most coaches starts with a low-ticket offer or a webinar that builds trust and buyers, then moves qualified people to an application and a booked call for the main program. Email and SMS reminders keep show-up rates high, and a CRM shows which ads produce clients.",
    facts: [
      ["Who it is for", "Coaches and consultants selling programs or high-ticket offers"],
      FUNNEL_PRICE,
      FUNNEL_TIME,
      ["Tools", "GoHighLevel or ClickFunnels, Meta Ads, email and SMS follow-up"],
      ["Published result", "A coaching low-ticket funnel sold 13,630 times, with $847,307 in revenue at a 3.32 ROAS"],
    ],
  },
  "/services/application-funnels": {
    q: "What is an application funnel?",
    a: "An application funnel is a sales funnel where prospects watch a VSL or read a sales page and then fill in a short application before they can book a call. The answers are scored, qualified applicants book straight away, and the rest get a resource or a lower-priced offer, so closers spend time only on good fits.",
    facts: [
      ["Who it is for", "High-ticket offers sold on a sales call"],
      FUNNEL_PRICE,
      FUNNEL_TIME,
      ["Tools", "VSL or sales page, multi-step application, scoring, calendar booking, CRM"],
      ["Published result", "A VSL funnel with qualification and automated follow-up took one offer to $1,520,000 in 19 months"],
    ],
  },
  "/services/client-acquisition-system": {
    q: "What is a client acquisition system?",
    a: "A client acquisition system is the connected set of ads, funnel, follow-up and CRM that turns strangers into booked calls and clients on a predictable schedule, instead of relying on referrals. Each part is tracked, so you can see which campaign produced which client and scale what works.",
    facts: [
      ["Who it is for", "Service businesses, coaches and agencies that already sell something people want"],
      FUNNEL_PRICE,
      FUNNEL_TIME,
      ["Tools", "Meta Ads, a VSL, application or lead funnel, SMS and email follow-up, GoHighLevel CRM"],
      ["Published result", "One offer reached $1,520,000 in 19 months with this system"],
    ],
  },
  "/services/meta-ads-management": {
    q: "How do Meta ads work with a sales funnel?",
    a: "Meta ads bring the traffic and the funnel turns it into leads and calls. The ads and the funnel should be built together: the ad makes one promise, the landing page keeps it, and the pixel and conversions API tell Meta which leads were real, so the campaigns learn to find more of them.",
    facts: [
      ["Who it is for", "Businesses that want ads built for their funnel and judged on cost per lead and booked call"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, pixel and conversions API, landing page or lead form, CRM"],
      ["Published results", "10,172 mortgage leads at $8.06 (Apr 2026); 1,018 webinar sign-ups at $4.50 (May 2026)"],
      AREA,
    ],
  },
  "/services/vsl-funnels": {
    q: "What is a VSL funnel?",
    a: "A VSL funnel is a short sequence of pages built around one video sales letter. The video explains the problem, the method and the offer, and the next step, an application, a booked call or a checkout, is built to catch the people the video convinced. Follow-up by email and SMS brings back the rest.",
    facts: [
      ["Who it is for", "Coaches, consultants and service businesses with an offer that needs explaining"],
      FUNNEL_PRICE,
      INSTALL_TIME,
      ["Tools", "VSL page, application or checkout, CRM and email and SMS follow-up"],
      ["Published result", "A VSL funnel took one offer to $1,520,000 in 19 months"],
    ],
  },
  "/services/webinar-funnels": {
    q: "What is a webinar funnel?",
    a: "A webinar funnel is a registration page, reminder emails and texts, the live or replay webinar, and a sales or booking step at the end. It works because attendees spend time with you before the offer. The two numbers that matter most are the registration rate and the show-up rate.",
    facts: [
      ["Who it is for", "Coaches, agencies and B2B offers that sell through education"],
      FUNNEL_PRICE,
      INSTALL_TIME,
      ["Tools", "Registration page, email and SMS reminders, replay, booking or checkout, CRM"],
      ["Published results", "1,515 registrations at a 27.01% opt-in rate (Apr to May 2026); 1,018 sign-ups at $4.50 (May 2026)"],
    ],
  },
  "/services/low-ticket-funnels": {
    q: "What is a low ticket funnel?",
    a: "A low ticket funnel sells an inexpensive first offer, often called a tripwire, to cold traffic, then adds an order bump and an upsell at checkout. The revenue helps pay for the ads, and every buyer becomes a warm lead for your main offer. It works best when the first offer solves one small, urgent problem.",
    facts: [
      ["Who it is for", "Coaches, info products and offers with a higher-priced program behind them"],
      FUNNEL_PRICE,
      INSTALL_TIME,
      ["Tools", "Sales page, checkout with order bump, upsell, email follow-up"],
      ["Published result", "A coaching low ticket funnel sold 13,630 times, with $847,307 in revenue at a 3.32 ROAS"],
    ],
  },
  "/services/gohighlevel-agency": {
    q: "What does a GoHighLevel funnel setup include?",
    a: "A GoHighLevel funnel setup includes the pages and forms, the pipeline stages, the workflows that send texts and emails, calendar booking, missed call text back and A2P 10DLC registration, all inside your own HighLevel account. Everything is connected and tested before traffic goes live, so no lead falls between tools.",
    facts: [
      ["Who it is for", "Businesses that use or want to use GoHighLevel for funnels and follow-up"],
      FUNNEL_PRICE,
      INSTALL_TIME,
      ["Includes", "Funnels, forms, pipelines, workflows, calendars, A2P 10DLC registration"],
      AREA,
    ],
  },
  "/services/ai-appointment-setter": {
    q: "How does AI follow-up inside a funnel work?",
    a: "AI follow-up inside a funnel contacts every new lead by text or call within about a minute, asks your qualifying questions, answers common questions and books the call on your calendar. Your team gets the qualified conversations and the CRM records every step, so slow replies stop costing you leads.",
    facts: [
      ["Who it is for", "Businesses with more leads than their team can answer quickly"],
      ["How fast", "New leads are contacted within about a minute, day and night"],
      ["Tools", "AI SMS and voice follow-up, calendar booking, GoHighLevel CRM"],
      ["Requirement", "A2P 10DLC registration for US texting, handled during setup"],
      AREA,
    ],
  },
  "/lead-generation/pest-control": {
    q: "What is pest control marketing and what works?",
    a: "Pest control marketing is how a pest control company turns homeowners with a pest problem into booked inspections and recurring plans. What works is pest-specific local ads in season, a short form that asks the pest and the property, a text within seconds, and follow-up that offers a recurring plan after the first treatment.",
    facts: [
      ["Who it is for", "Pest control companies that want more recurring plan customers"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a quote form, instant SMS follow-up, GoHighLevel CRM"],
      ["Closest published result", "211 home-service leads in 7 days at $11.27 each (Florida, May 9 to 15, 2026). No pest control result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/plumbing": {
    q: "What is plumber marketing and how do plumbers get more jobs?",
    a: "Plumber marketing is how a plumbing company turns homeowners with a leak, a clog or a planned install into booked jobs. Plumbers get more jobs by answering every call within minutes, running separate ads for emergencies and planned installs like water heaters, and following up on every estimate automatically.",
    facts: [
      ["Who it is for", "Plumbing companies that want repair and install jobs, not shared leads"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a job form, missed call text back, GoHighLevel CRM"],
      ["Closest published result", "211 home-service leads in 7 days at $11.27 each (Florida, May 9 to 15, 2026). No plumbing result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/electricians": {
    q: "What is electrician marketing and how do electricians get bigger jobs?",
    a: "Electrician marketing is how an electrical contractor turns homeowners and businesses into booked service calls and larger jobs. Electricians get bigger jobs by advertising panel upgrades, lighting and installs directly, asking the job type in the form so big jobs are flagged, and replying to every lead within minutes.",
    facts: [
      ["Who it is for", "Electrical contractors that want more panel upgrades and installs"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a job form, instant SMS follow-up, GoHighLevel CRM"],
      ["Closest published result", "211 home-service leads in 7 days at $11.27 each (Florida, May 9 to 15, 2026). No electrician result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/lawn-care": {
    q: "What is lawn care marketing and when should it start?",
    a: "Lawn care marketing is how a lawn care company turns homeowners into recurring mowing and treatment customers. It works best when campaigns start before the busy season, target the neighborhoods where your routes already run, use a quote form that asks yard size and service, and offer recurring service after the first visit.",
    facts: [
      ["Who it is for", "Lawn care companies that want full, profitable routes"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads with zip code targeting, a quote form, SMS follow-up, GoHighLevel CRM"],
      ["Closest published result", "211 home-service leads in 7 days at $11.27 each (Florida, May 9 to 15, 2026). No lawn care result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/dental": {
    q: "What is dental marketing and what brings new patients?",
    a: "Dental marketing is how a dental practice turns people who need care into booked, attended appointments. What brings the steadiest new patients is a complete Google Business Profile with reviews, local ads with one clear offer per treatment, online booking, and reminder texts before every visit so fewer booked patients miss their appointment.",
    facts: [
      ["Who it is for", "Dental practices that want more new patients who show up"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a booking page, SMS and email reminders, GoHighLevel CRM"],
      ["Closest published result", "44 prepaid consults in six days for a US chiropractic clinic (Jun 28 to Jul 3, 2026). No dental result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/construction": {
    q: "What is construction marketing and how do contractors get better leads?",
    a: "Construction marketing is how a builder or contractor turns property owners with a real project into site visits and signed contracts. Contractors get better leads by advertising the projects they want with real photos, asking scope, budget and timeline in the form, and booking site visits online with fast follow-up and reminders.",
    facts: [
      ["Who it is for", "Builders and contractors that want qualified project leads"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a quote funnel with budget and timeline, SMS follow-up, GoHighLevel CRM"],
      ["Closest published result", "211 home-service leads in 7 days at $11.27 each (Florida, May 9 to 15, 2026). No construction result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/real-estate": {
    q: "What is real estate lead generation and how does it work?",
    a: "Real estate lead generation is how agents and teams turn people planning to buy or sell into conversations and appointments. It works with separate ads and funnels for buyers and sellers, a few questions on timeline and price range, an automatic text within seconds, and long-term nurture for people who are not ready yet.",
    facts: [
      ["Who it is for", "Real estate agents and teams that want exclusive buyer and seller leads"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, buyer and seller funnels, instant SMS and email, GoHighLevel CRM"],
      ["Closest published result", "10,172 mortgage leads at $8.06 each in one month (Apr 2026). No real estate result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/med-spa": {
    q: "What is med spa marketing and how do med spas reduce no-shows?",
    a: "Med spa marketing is how a med spa turns people interested in a treatment into booked, attended appointments and repeat clients. It works best with one clear offer per treatment, easy online booking, reminders before every visit and an optional deposit, which cuts no-shows because people who pay up front are more likely to attend.",
    facts: [
      ["Who it is for", "Med spas and aesthetics practices that want consults that show up"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a booking page with optional deposit, SMS reminders, GoHighLevel CRM"],
      ["Closest published result", "44 prepaid consults and $6,153 in revenue on $1,714 of ad spend in six days for a clinic (Jun 28 to Jul 3, 2026). No med spa result is published yet"],
      AREA,
    ],
  },
  "/lead-generation/financial-advisors": {
    q: "What is financial advisor marketing and what works?",
    a: "Financial advisor marketing is how an advisor or firm turns prospects who fit their services into booked consultations. What works is a targeted offer, a funnel that asks your qualifying questions, phone verification so every number is real, and fast follow-up with a booking link. One wealth management account got 1,308 leads at $14.67 each.",
    facts: [
      ["Who it is for", "Financial advisors and wealth management firms"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a qualifying funnel with phone verification, SMS and email follow-up, CRM"],
      ["Published result", "1,308 phone-verified wealth management leads at $14.67 each on $19,190 of ad spend in 28 days"],
      AREA,
    ],
  },
  "/lead-generation/insurance": {
    q: "What is insurance marketing and how do agents get more policies?",
    a: "Insurance marketing is how agents and agencies turn people who need coverage into quotes, policies and long-term clients. Agents get more policies with separate ads for each line they write, a quote form that asks the details they need, a reply within minutes, and reminders for renewals and referrals.",
    facts: [
      ["Who it is for", "Insurance agents and agencies that want exclusive quote leads"],
      LEADGEN_PRICE,
      ["Tools", "Meta Ads, a quote funnel, instant SMS follow-up, renewal reminders, CRM"],
      ["Built", "The Pluto Insurance funnel: first lead to policy sold, renewals and referrals. No insurance receipt is published yet"],
      AREA,
    ],
  },
  "/services/marketing-automation-agency": {
    q: "What does a marketing automation agency do?",
    a: "A marketing automation agency builds the follow-up that runs behind your funnel: the CRM pipeline, email and SMS sequences, appointment reminders, no-show recovery and missed call text back. Every lead gets a reply within seconds and moves toward a booked call without anyone chasing it by hand, and every step is tracked in one CRM.",
    facts: [
      ["Who it is for", "Service businesses, coaches and agencies whose leads go cold before anyone calls"],
      ["Price", "Scoped after a short call; ad spend and software are paid separately"],
      INSTALL_TIME,
      ["Tools", "GoHighLevel CRM, email and SMS workflows, calendars, missed call text back"],
      ["Published result", "Automated follow-up behind a VSL funnel helped one offer reach $1,520,000 in 19 months"],
    ],
  },
};
