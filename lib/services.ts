/**
 * Service landing pages (/services/[slug]). Each one targets a keyword with
 * measured search demand and is written from what the team actually delivers.
 */

/** Body strings may contain inline links written as [label](/path). */
export type ServiceSection = { heading: string; body: string[]; bullets?: string[]; kind?: "proof" };

/** Side-by-side comparison rendered as a table (answer-engine friendly). */
export type ServiceComparison = { heading: string; intro?: string; columns: [string, string, string]; rows: [string, string, string][] };

export type ServicePage = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  primaryKeyword: string;
  /** Headline facts shown in the hero (all from published proof on this site). */
  stats?: { value: string; label: string }[];
  sections: ServiceSection[];
  comparison?: ServiceComparison;
  faq: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "vsl-funnels",
    name: "VSL Funnels",
    primaryKeyword: "vsl funnel",
    metaTitle: "VSL Agency: Done-For-You Video Sales Letter Funnels",
    metaDescription:
      "A VSL agency that scripts, builds and launches your VSL funnel: video page, application or checkout, CRM and follow-up. One VSL offer hit $1.52M in 19 months.",
    eyebrow: "VSL Funnels",
    h1: "VSL Agency: Done-For-You VSL Funnels That Turn Watch Time Into Booked Calls",
    stats: [
      { value: "$1.52M", label: "VSL case study, 19 months" },
      { value: "3 to 4 wks", label: "Typical time to launch" },
      { value: "40", label: "Verified receipts" },
      { value: "1 team", label: "Script to follow-up" },
    ],
    intro:
      "A VSL funnel puts one video sales letter at the centre of the journey: the video educates and pre-sells, and every step after it (the application, the calendar or the checkout) is built to catch the people the video convinced. We build the whole path, not just the page.",
    sections: [
      {
        heading: "What a VSL funnel is",
        body: [
          "A VSL (video sales letter) funnel is a short sequence of pages built around a single sales video. Traffic from ads, email or content lands on the video page; the video explains the problem, the method and the offer; and a clear call to action sends interested viewers to the next step.",
          "For a high-ticket offer that next step is usually an application or a booked call. For a lower-priced product it is a checkout with an order bump and an upsell: a [low-ticket funnel](/services/low-ticket-funnels). Either way, the funnel only works when the video, the page copy, the next step and the follow-up all say the same thing. New to the format? Start with our guide: [what is a VSL?](/blog/what-is-a-vsl)",
        ],
      },
      {
        heading: "What we build in a VSL funnel install",
        body: ["Every install covers the full path from first click to booked call or purchase:"],
        bullets: [
          "Offer and angle mapping before anything is designed, so the video sells one outcome to one audience",
          "VSL script structure: hook, problem, mechanism, proof, offer and call to action",
          "A mobile-first video page with the call to action timed to the pitch",
          "Application form or calendar booking for high-ticket offers, or checkout with order bump and upsell for low-ticket offers",
          "CRM pipeline, tags and stages so every viewer who opts in is tracked",
          "Email, SMS and reminder sequences for people who watched but did not act, and for booked calls",
          "Pixel, UTM and conversion tracking so you can see where viewers drop off",
        ],
      },
      {
        heading: "What goes on a VSL landing page",
        body: ["The VSL landing page is the step most funnels get wrong. On a done-for-you VSL funnel we build it to keep the viewer watching and make the next step obvious:"],
        bullets: [
          "A headline that names the outcome and who it is for, above the video",
          "The video first on mobile, with captions on and no distracting links",
          "The call to action revealed when the video reaches the offer, then repeated below it",
          "Proof under the video: results, receipts or testimonials that answer the main doubt",
          "A short FAQ for the questions people ask before they apply or buy",
        ],
      },
      {
        heading: "VSL marketing: getting traffic to the video",
        body: [
          "VSL marketing usually runs on paid ads: short ads that tease the problem and send people to the video page, plus retargeting for viewers who watched part of the video. We set up the pixel events so each ad is judged by booked calls or sales, not just clicks. If you already run ads, see our [Meta ads management](/services/meta-ads-management) and [application funnel](/services/application-funnels) pages, or [book a call](/book) to plan your VSL funnel.",
        ],
      },
      {
        heading: "Who a VSL funnel is right for",
        body: [
          "VSL funnels work best when the buyer needs to understand something before they will buy: a coaching programme, a consulting engagement, a done-for-you service or a product with a new mechanism. If your best sales calls all start with you explaining the same thing, a VSL can do that explaining before the call. If your audience prefers a scheduled event, a [webinar funnel](/services/webinar-funnels) does the same job live.",
          "They are a poor fit when the offer is already understood and price-driven, where a short landing page usually converts better and costs less to produce.",
        ],
      },
      {
        heading: "How we measure a VSL funnel",
        body: [
          "We track the funnel step by step instead of judging it on one number: how many visitors press play, where viewers drop off in the video, how many reach the call to action, how many complete the application or checkout, and how many booked calls show up. Fixing the weakest step is almost always cheaper than buying more traffic.",
        ],
      },
      {
        heading: "Results from our own installs",
        kind: "proof",
        body: [
          "One of our documented installs scaled an offer to $1,520,000 in 19 months using a VSL-led funnel and an automated backend. Read the [full $1.52M case study](/cases/1-52m-case-study) for the funnel structure, or see the [verified ad and CRM receipts](/work-proof).",
        ],
      },
    ],
    faq: [
      {
        q: "What is a VSL funnel?",
        a: "A VSL funnel is a short sequence of pages built around one video sales letter: the video page, then an application, a booking calendar or a checkout, with email and SMS follow-up for people who watch but do not act yet.",
      },
      {
        q: "How long should a VSL be?",
        a: "As long as it takes to make the case for the offer and no longer. Short videos of a few minutes suit simple or low-priced offers; high-ticket offers often need longer videos because the viewer has more questions to answer before applying. We decide length from the offer, then use drop-off data to tighten it.",
      },
      {
        q: "Do you write the VSL script?",
        a: "We map the offer and build the script structure with you, then shape the page and follow-up around it. You or your team record the video, because buyers respond to the person they will be working with.",
      },
      {
        q: "Which platform do you build VSL funnels on?",
        a: "We build on the platform that fits your stack, most often GoHighLevel or ClickFunnels, and connect it to your CRM, calendar and payment processor.",
      },
      {
        q: "How long does a VSL funnel take to launch?",
        a: "Most installs are live on real traffic in three to four weeks, depending on how clear the offer is and how quickly the video is recorded.",
      },
    ],
    related: [
      { label: "VSL funnel vs webinar funnel", href: "/blog/vsl-funnel-vs-webinar-funnel" },
      { label: "What is a VSL? Our complete guide", href: "/blog/what-is-a-vsl" },
      { label: "$1.52M in 19 months case study", href: "/cases/1-52m-case-study" },
      { label: "See live funnels we built", href: "/funnels" },
      { label: "Done-for-you sales funnels", href: "/services/done-for-you-sales-funnels" },
    ],
  },
  {
    slug: "gohighlevel-agency",
    name: "GoHighLevel Agency",
    primaryKeyword: "gohighlevel agency",
    metaTitle: "GoHighLevel Setup Service: Funnels, Pipelines, Workflows",
    metaDescription:
      "GoHighLevel setup service done for you: pages, forms, pipelines, workflows, A2P registration and follow-up built inside your Go High Level account.",
    eyebrow: "GoHighLevel",
    h1: "GoHighLevel Setup Service: Funnels, Pipelines and Workflows Built for You",
    stats: [
      { value: "<60s", label: "AI first response" },
      { value: "3 to 4 wks", label: "Typical time to launch" },
      { value: "A2P", label: "Registration included" },
      { value: "0", label: "Software to learn" },
    ],
    intro:
      "GoHighLevel can replace half a dozen tools, funnels, CRM, calendars, SMS, email and automations, but only if it is set up properly. We build the account around how you actually sell, connect every step, and keep it running so you never have to learn the software.",
    sections: [
      {
        heading: "What our GoHighLevel experts set up",
        body: ["A typical HighLevel install covers:"],
        bullets: [
          "Funnels and landing pages: VSL, application, low-ticket and lead-magnet funnels",
          "Pipelines and stages that match your real sales process, with automatic stage changes",
          "Calendars, booking widgets, confirmation and reminder sequences",
          "Workflows for new leads, nurture, no-shows, reactivation and missed calls",
          "SMS and email sequences, including A2P 10DLC brand and campaign registration so texts are delivered",
          "AI follow-up and qualification that answers new leads in under a minute",
          "Tracking: pixels, UTMs and source attribution in the CRM",
        ],
      },
      {
        heading: "Why HighLevel accounts usually underperform",
        body: [
          "Most of the HighLevel accounts we audit have the same problems: a funnel that is not connected to the pipeline, workflows that fire twice or not at all, unregistered SMS numbers whose messages are filtered by carriers (see our [A2P 10DLC registration guide](/blog/a2p-10dlc-registration)), and no reliable way to see which ad produced which booked call. None of these are software problems; they are setup problems.",
          "We start every engagement by mapping the offer and the prospect journey in plain words, then build HighLevel to match it, so the software follows the sales process instead of the other way round.",
        ],
      },
      {
        heading: "Done-for-you, not a course",
        body: [
          "You do not need to learn HighLevel. We build, launch and manage the account; you review the strategy and messaging and focus on delivery and sales calls. When something needs to change, we change it.",
        ],
      },
      {
        heading: "Who we work with",
        body: [
          "Coaches, consultants, agencies and high-ticket service businesses that sell through conversations. If revenue depends on booking qualified calls and following up quickly, HighLevel is usually the right home for the system, and we build it there, often with an [AI appointment setter](/services/ai-appointment-setter) answering new leads in under a minute.",
        ],
      },
    ],
    faq: [
      {
        q: "Can you fix an existing GoHighLevel account instead of starting over?",
        a: "Yes. We audit what is there, keep what converts, rebuild the steps that leak and connect tracking so you can see what is working.",
      },
      {
        q: "Do you handle A2P 10DLC registration in HighLevel?",
        a: "Yes. Unregistered numbers get their texts filtered or blocked by US carriers, so brand and campaign registration is part of every install that uses SMS.",
      },
      {
        q: "Do you also run the ads?",
        a: "We can. We prefer managing both sides so the ads, the funnel and the follow-up are built for each other.",
      },
      {
        q: "How long does a HighLevel build take?",
        a: "Most installs are live on real traffic in three to four weeks. SMS go-live can depend on how quickly carriers approve the A2P campaign.",
      },
    ],
    related: [
      { label: "What is GoHighLevel? A plain guide", href: "/blog/what-is-gohighlevel" },
      { label: "GoHighLevel pricing explained", href: "/blog/gohighlevel-pricing" },
      { label: "A2P 10DLC registration guide", href: "/blog/a2p-10dlc-registration" },
      { label: "AI appointment setter service", href: "/services/ai-appointment-setter" },
      { label: "Verified ad and CRM receipts", href: "/work-proof" },
    ],
  },
  {
    slug: "ai-appointment-setter",
    name: "AI Appointment Setter",
    primaryKeyword: "ai appointment setter",
    metaTitle: "AI Follow-Up Inside Your Funnel: Qualify and Book Leads",
    metaDescription:
      "AI follow-up built into your funnel: new leads get a text or call within a minute, answer your qualifying questions and book a call on your calendar.",
    eyebrow: "AI Appointment Setting",
    h1: "AI Follow-Up Inside Your Funnel That Books Qualified Calls",
    stats: [
      { value: "<60s", label: "First response, 24/7" },
      { value: "~7×", label: "More leads qualified within 1 hour (HBR)" },
      { value: "SMS + voice", label: "Channels" },
      { value: "CRM", label: "Every conversation logged" },
    ],
    intro:
      "Leads go cold in minutes, not days. Our AI appointment setter contacts every new lead by SMS or phone within a minute, asks your qualifying questions, handles the common questions and books the ones who fit straight onto your calendar, with a human handoff when it matters.",
    sections: [
      {
        heading: "What the AI appointment setter does",
        body: ["Once a lead opts in from an ad, a funnel or a form, the setter:"],
        bullets: [
          "Responds by SMS or phone call within a minute, day or night",
          "Asks the qualifying questions your sales team would ask: budget, timeline, fit",
          "Answers common questions about the offer using information you approve",
          "Books qualified leads on your calendar and sends confirmations and reminders",
          "Routes unqualified leads to nurture instead of your calendar",
          "Hands the conversation to a person when the lead asks for one or something unusual comes up",
          "Logs every conversation and outcome in the CRM",
        ],
      },
      {
        heading: "Why response time matters",
        body: [
          "Research published in Harvard Business Review found that companies that contacted online leads within an hour were nearly seven times as likely to qualify them as companies that waited longer, and that many companies took far longer than an hour to respond. Most teams cannot answer every lead in minutes, especially at night and weekends. An AI setter can. More in our guide to [speed to lead](/blog/speed-to-lead).",
        ],
      },
      {
        heading: "Built on your offer, your rules and your calendar",
        body: [
          "The setter only says what you approve. We write its qualification questions, answers and booking rules from your offer and your best sales calls, set the hours and limits it works within, and connect it to your CRM and calendar, usually a [GoHighLevel](/services/gohighlevel-agency) account. SMS is sent from [registered A2P 10DLC numbers](/blog/a2p-10dlc-registration) so messages are delivered.",
        ],
      },
      {
        heading: "Who it is for",
        body: [
          "Coaches, consultants, agencies and service businesses that generate leads faster than their team can call them back, or that lose bookings because leads come in outside office hours.",
        ],
      },
    ],
    faq: [
      {
        q: "Does the AI replace my sales team?",
        a: "No. It handles the first response, qualification and booking so your closers spend their time on qualified calls. It hands off to a person whenever a lead asks for one.",
      },
      {
        q: "Will leads know they are talking to AI?",
        a: "We recommend being transparent. The setter can introduce itself as an assistant, and many leads simply care that they got a fast, useful answer.",
      },
      {
        q: "Can it call leads as well as text them?",
        a: "Yes. It can engage by SMS, by voice call, or both, depending on what your leads respond to and what your compliance requirements allow.",
      },
      {
        q: "What does it connect to?",
        a: "Your CRM, calendar and lead sources, most often GoHighLevel, so every conversation and booking is recorded against the lead.",
      },
    ],
    related: [
      { label: "Speed to lead: why the first minutes decide the sale", href: "/blog/speed-to-lead" },
      { label: "GoHighLevel agency service", href: "/services/gohighlevel-agency" },
      { label: "Book a strategy call", href: "/book" },
    ],
  },
  {
    slug: "webinar-funnels",
    name: "Webinar Funnels",
    primaryKeyword: "webinar funnel",
    metaTitle: "Webinar Funnel Agency: Funnels That Fill Seats and Sell",
    metaDescription:
      "A webinar funnel agency that builds it for you: registration page, ads, reminders, replay and booking. Receipts: 1,515 registrations at $4.50 each.",
    eyebrow: "Webinar Funnels",
    h1: "Webinar Funnel Agency: Funnels That Fill the Room and Book the Calls",
    stats: [
      { value: "$4.34", label: "Lowest cost per registration" },
      { value: "1,515", label: "Registrations, one funnel" },
      { value: "27%", label: "Registration-page opt-in rate" },
      { value: "5", label: "Webinar receipts published" },
    ],
    intro:
      "A webinar funnel turns cold traffic into registrants, registrants into live attendees, and attendees into applications or sales. We build every step, the ads, the registration page, the reminders, the replay and the booking flow, so the webinar is not just watched but acted on.",
    sections: [
      {
        heading: "What a webinar funnel is",
        body: [
          "A webinar funnel is a sequence built around a live, scheduled or on-demand presentation. Ads or emails send people to a registration page; a confirmation and reminder sequence gets them to show up; the webinar teaches and makes an offer; and a follow-up sequence with the replay converts the people who did not act live.",
          "Because the registration is a small ask, webinar funnels usually generate leads more cheaply than a direct call booking, but the real result depends on show-up rate and on what happens after the webinar.",
        ],
      },
      {
        heading: "The steps of a webinar sales funnel",
        body: ["A webinar sales funnel has six steps, and each one has its own number to watch:"],
        bullets: [
          "Ad or email: cost per registration",
          "Registration page: opt-in rate",
          "Confirmation and reminders by email and SMS: show-up rate",
          "The webinar itself, live or automated: share of attendees who apply, book or buy",
          "Replay page: sales or bookings from people who missed it",
          "Follow-up and the sales call: closed deals and revenue per registrant",
        ],
      },
      {
        heading: "What our webinar receipts show",
        kind: "proof",
        body: ["These figures come from client ad accounts shown on our [Work Proof page](/work-proof), where you can open every screenshot. See how they compare with other niches in our [cost-per-lead benchmarks](/work-proof#benchmarks)."],
        bullets: [
          "800 paid registrants ($5 ticket) at $4.34 per registration",
          "835 webinar leads at $4.57 per lead",
          "680 webinar registrations at $5.27 per lead in under three weeks",
          "1,018 registrations at about $4.50 per registrant across 21 ad sets",
          "1,515 registrations at a 27% opt-in rate on a ClickFunnels registration page",
        ],
      },
      {
        heading: "What we build",
        body: ["A webinar funnel install includes:"],
        bullets: [
          "Offer and webinar angle: the one promise the presentation is built to deliver",
          "Registration page and thank-you page designed for opt-in rate",
          "Meta and Google ad campaigns and tracking for registrations",
          "Email and SMS confirmation and reminder sequences to lift show-up rate",
          "Replay page and post-webinar follow-up for people who did not buy or book live",
          "Application or calendar booking for high-ticket offers, or checkout for direct sales",
          "CRM pipeline so every registrant, attendee and buyer is tracked",
        ],
      },
      {
        heading: "Who a webinar funnel suits",
        body: [
          "Coaches, consultants, course creators, agencies and B2B companies with an offer that is easier to sell after teaching something. It is especially effective when buyers need a new way of thinking before they will consider a premium offer. Where a scheduled event is a barrier, an on-demand [VSL funnel](/services/vsl-funnels) often works better, compare the two below or read [VSL funnel vs webinar funnel](/blog/vsl-funnel-vs-webinar-funnel).",
        ],
      },
    ],
    comparison: {
      heading: "Webinar funnel vs. VSL funnel",
      intro: "Both educate before they sell. The difference is format and commitment:",
      columns: ["", "Webinar funnel", "VSL funnel"],
      rows: [
        ["Format", "Live, scheduled or on-demand presentation", "Single on-demand sales video on one page"],
        ["Viewer commitment", "Registers and attends at a set time", "Watches immediately, no registration needed"],
        ["Best for", "Teaching a new idea, launches, events, higher engagement", "Evergreen offers, faster path from click to call or checkout"],
        ["Key numbers", "Cost per registration, show-up rate, attendee conversion", "Play rate, watch-time drop-off, CTA clicks"],
        ["Follow-up", "Reminders before, replay and offer sequence after", "Retargeting and nurture for viewers who did not act"],
      ],
    },
    faq: [
      {
        q: "How much does a webinar registration cost on Meta Ads?",
        a: "It depends on the offer, audience and market. On the webinar receipts we publish, cost per registration ranged from $4.34 to $5.27, with one campaign averaging about $4.50 across 21 ad sets.",
      },
      {
        q: "What is an automated webinar funnel?",
        a: "A webinar funnel where a recorded presentation plays on a schedule or on demand, so people can register and watch any day. Ads, registration page, reminders, replay and follow-up run the same way as a live webinar, without you presenting each time.",
      },
      {
        q: "Should my webinar be live or automated?",
        a: "Live webinars usually convert better and suit launches; automated or on-demand webinars scale more easily. Many clients run live first, then automate the version that converts.",
      },
      {
        q: "How do you improve webinar show-up rates?",
        a: "With a clear confirmation page, calendar invites, and email and SMS reminders before the start time, plus a replay sequence for people who miss it.",
      },
      {
        q: "Which platform do you build webinar funnels on?",
        a: "Usually GoHighLevel or ClickFunnels for the pages and follow-up, connected to your webinar software, CRM and calendar.",
      },
    ],
    related: [
      { label: "VSL funnel vs webinar funnel", href: "/blog/vsl-funnel-vs-webinar-funnel" },
      { label: "See the webinar receipts and cost-per-lead benchmarks", href: "/work-proof#benchmarks" },
      { label: "VSL funnel service", href: "/services/vsl-funnels" },
      { label: "Speed to lead guide", href: "/blog/speed-to-lead" },
    ],
  },
  {
    slug: "low-ticket-funnels",
    name: "Low-Ticket Funnels",
    primaryKeyword: "low ticket funnel",
    metaTitle: "Low Ticket Funnels: Tripwire Offers That Fund Your Ads",
    metaDescription:
      "Low ticket (tripwire) funnels with order bumps and upsells that help pay for ads and feed your main offer. One coaching funnel sold 13,630 times.",
    eyebrow: "Low-Ticket Funnels",
    h1: "Low-Ticket Funnels That Pay for Your Ads and Feed High-Ticket Sales",
    stats: [
      { value: "13,630", label: "Low-ticket sales, one client" },
      { value: "$847K", label: "Revenue in that case study" },
      { value: "3.32", label: "ROAS" },
      { value: "1,650", label: "Buyers in 20 days, another install" },
    ],
    intro:
      "A low-ticket funnel sells an inexpensive front-end offer to cold traffic, then raises the order value with bumps and upsells. Done well, it covers the cost of advertising and builds a list of buyers who are far more likely to take your high-ticket offer.",
    sections: [
      {
        heading: "What a low-ticket funnel is",
        body: [
          "A low-ticket funnel (also called a tripwire funnel) starts with a low-priced product, a mini-course, template, challenge or workshop, sold on a simple sales page. At checkout the buyer is offered an order bump; after purchase, one or more upsells or downsells. Then a follow-up sequence introduces the core or high-ticket offer.",
          "The goal is not profit on the first sale. It is to turn strangers into buyers as cheaply as possible, because a buyer is much easier to sell to again than a lead. In [sales funnel stages](/blog/sales-funnel-stages) terms, the low-ticket offer sits between the top and the bottom of the funnel.",
        ],
      },
      {
        heading: "How a tripwire funnel works, step by step",
        body: ["A tripwire funnel turns a cold click into a first purchase, then offers more to the people who just bought:"],
        bullets: [
          "An ad for one low-priced offer that solves one small problem fast",
          "A short sales page with a single button to buy",
          "Checkout with an order bump, a small add-on ticked on the same page",
          "A one-click upsell after purchase, with a downsell for people who say no",
          "Delivery by email, then a sequence that introduces the core offer",
        ],
      },
      {
        heading: "Results from our low-ticket installs",
        kind: "proof",
        body: [
          "For one coaching client stuck chasing high-ticket sales, we rebuilt the backend and tracking around a low-ticket front end: 13,630 low-ticket sales, $847,307 in revenue and 3.32 ROAS, read the [coaching low-ticket case study](/cases/coaching-lto). Another install closed 1,650 low-ticket buyers in 20 days for $77,460 in revenue, shown on our [Work Proof page](/work-proof).",
        ],
      },
      {
        heading: "What we build",
        body: ["A low-ticket funnel install includes:"],
        bullets: [
          "Front-end offer design: price point, promise and how it leads to the core offer",
          "Sales page and checkout with an order bump",
          "One-click upsell and downsell pages",
          "Ad campaigns and purchase tracking with pixel and conversions API",
          "Delivery, onboarding and ascension sequences by email and SMS",
          "Reporting on cost per purchase, average order value and ROAS",
        ],
      },
      {
        heading: "Low-ticket subscription funnels for creators and coaches",
        body: [
          "A low-ticket offer does not have to be a one-off product. Many creators, influencers and coaches sell a monthly subscription, such as a paid community or membership, through the same funnel: an ad, a short page or video, a checkout, and email and SMS follow-up for people who did not join yet.",
          "We built this for a paid [Skool community](/services/skool-community-funnels) that reached 405 members and $58,108 in sales, and for a low-ticket offer that sold to 1,650 buyers for $77,460 in 20 days. See the [verified receipts](/work-proof).",
        ],
      },
      {
        heading: "When a low-ticket funnel makes sense",
        body: [
          "When cold traffic is too expensive to send straight to a sales call, when high-ticket sales are inconsistent, or when you want ad spend to pay for itself before scaling. It is less useful for offers that can only be sold through a conversation, where an application or [VSL funnel](/services/vsl-funnels) is usually the better front end.",
        ],
      },
    ],
    comparison: {
      heading: "Tripwire vs. self-liquidating offer",
      intro: "The terms overlap, but they describe different goals:",
      columns: ["", "Tripwire offer", "Self-liquidating offer (SLO)"],
      rows: [
        ["Main goal", "Turn a lead into a first-time buyer", "Recover the ad spend used to acquire the buyer"],
        ["Price", "Usually very low to remove friction", "Priced, with bumps and upsells, to cover acquisition cost"],
        ["Success measure", "Conversion rate from lead to buyer", "Front-end ROAS of about 1.0 or better"],
        ["What comes next", "Core offer sold to the new buyer", "Core or high-ticket offer, with ads now paid for"],
      ],
    },
    faq: [
      {
        q: "What is an example of a tripwire offer?",
        a: "A mini-course, a template pack, a short paid challenge or a recorded workshop priced low enough that buying is an easy yes. It solves one small problem and leads to the core offer.",
      },
      {
        q: "What is a low-ticket offer?",
        a: "An inexpensive product, often a mini-course, template, challenge or workshop, sold to cold traffic to turn strangers into buyers before introducing a bigger offer.",
      },
      {
        q: "Is a low ticket funnel the same as a tripwire funnel?",
        a: "Mostly, yes. Both sell an inexpensive first offer to cold traffic and then raise the order value with an order bump and upsells. People say tripwire when the goal is turning a lead into a buyer, and low ticket or self-liquidating when the goal is also paying back the ad spend.",
      },
      {
        q: "What is a self-liquidating offer?",
        a: "A front-end offer, with its order bumps and upsells, priced so that its revenue covers the advertising cost of acquiring the buyer, letting you acquire customers for roughly free.",
      },
      {
        q: "Do I need a low-ticket offer before high-ticket?",
        a: "Not always. It helps most when high-ticket sales are inconsistent or cold traffic is expensive. If your offer can only be sold through a conversation, an application funnel may suit better.",
      },
      {
        q: "What makes a low-ticket funnel profitable?",
        a: "Average order value. Order bumps and upsells usually decide whether the front end breaks even, so we design and track them from day one.",
      },
    ],
    related: [
      { label: "Skool community funnels", href: "/services/skool-community-funnels" },
      { label: "What is a tripwire offer?", href: "/blog/what-is-a-tripwire-offer" },
      { label: "Coaching low-ticket case study: 13,630 sales", href: "/cases/coaching-lto" },
      { label: "Verified receipts", href: "/work-proof" },
      { label: "VSL funnel service", href: "/services/vsl-funnels" },
    ],
  },
];

export const getServiceBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
