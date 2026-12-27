import type { Landing } from "@/lib/industries";

/**
 * Keyword pages from the SEO fix plan of 9 Dec 2026:
 *   /sms-marketing             sms marketing for small business
 *   /follow-up-automation      email follow up automation
 *   /clickfunnels-alternative  clickfunnels alternative
 * Prices of outside providers are described in ranges only, because their price lists change.
 */

const CASE_152: NonNullable<Landing["caseResult"]> = {
  eyebrow: "Case result",
  title: "Manual follow-up replaced, $1.52M in 19 months",
  body: "In our documented $1.52M case, leads were leaking because follow-up was manual. We replaced it with automated email and SMS follow-up and lead qualification behind a VSL funnel, and the offer reached $1,520,000 in 19 months.",
  metrics: [
    { value: "$1.52M", label: "Revenue · one offer" },
    { value: "19", label: "Months" },
    { value: "Auto", label: "Email and SMS follow-up" },
    { value: "VSL", label: "Funnel in front" },
  ],
  href: "/cases/1-52m-case-study",
  linkLabel: "Read the $1.52M case study",
};

/** The 10DLC steps, also published as HowTo schema on /sms-marketing. */
export const A2P_STEPS: { name: string; text: string }[] = [
  { name: "Collect your business details", text: "Have your legal business name, tax ID (EIN), registered address, website and an authorised contact ready. They must match your tax registration exactly." },
  { name: "Add consent to your form and privacy policy", text: "Add SMS consent wording to the opt-in form and state in the privacy policy that mobile numbers and opt-in data are not shared with third parties for marketing." },
  { name: "Register the brand", text: "Submit the brand through your SMS provider or CRM, which sends it to The Campaign Registry for verification." },
  { name: "Register the campaign", text: "Describe the use case, how people opt in, and add sample messages that include your business name and opt-out wording." },
  { name: "Wait for carrier review", text: "Carrier review of the campaign can take from a few days to several weeks. If it is rejected, fix the stated reason and resubmit." },
  { name: "Attach numbers and test", text: "Attach your phone numbers to the approved campaign, send a test message and confirm that STOP and HELP replies work." },
];

export const SMS_MARKETING: Landing = {
  slug: "sms-marketing",
  name: "SMS Marketing",
  keyword: "sms marketing for small business",
  metaTitle: "SMS Marketing Services for Small Business, Done For You",
  metaDescription:
    "Done-for-you SMS marketing services for small business: A2P 10DLC registration, text follow-up, templates, costs and consent rules, set up by our team.",
  eyebrow: "SMS marketing for small business",
  h1: "SMS Marketing Services for Small Business: Done-For-You Text Follow-Up That Gets Read",
  intro:
    "SMS marketing for a small business works best as follow-up, not as blasts. A new lead gets a text within seconds, a booking link, reminders before the appointment and a nudge if they go quiet. We register your number, write the messages and connect them to your funnel and CRM.",
  introMore: {
    q: "Is SMS marketing worth it for a small business?",
    a: "Yes, when it is tied to an enquiry. A text reaches the lead on the device they just used to contact you, so it is the fastest way to start the conversation. It needs consent and a registered number to work, and both are part of the setup.",
  },
  stats: [
    { value: "Seconds", label: "From form submit to first text" },
    { value: "160", label: "Characters in one SMS segment" },
    { value: "A2P", label: "10DLC registration handled" },
    { value: "$1.52M", label: "One offer with email and SMS follow-up" },
  ],
  caseResult: CASE_152,
  problemsTitle: "What SMS follow-up does for a small business funnel",
  problems: [
    { title: "It answers before a competitor does", body: "Most leads contact more than one business. An automatic text within seconds starts the conversation while the lead is still looking at their phone. Our guide on [speed to lead](/blog/speed-to-lead) covers why the first reply matters." },
    { title: "It recovers missed calls", body: "A caller who reaches voicemail usually calls the next business. [Missed call text back](/services/missed-call-text-back) sends them a text straight away, so the enquiry continues by message." },
    { title: "It gets people to the appointment", body: "A confirmation text, a reminder the day before and another an hour before reduce no-shows. If someone misses the slot, a rebooking text goes out automatically." },
  ],
  steps: [
    { title: "Consent and registration", body: "We add consent wording to your forms, update the privacy policy and register your brand and campaign for A2P 10DLC.", points: ["Opt-in wording on every form", "Brand and campaign registration", "STOP and HELP replies set up"] },
    { title: "Messages", body: "We write the texts in your voice: first reply, booking, reminders, missed call and reactivation.", points: ["Short, plain messages", "Your business name in each", "One clear next step"] },
    { title: "Workflows", body: "The texts are connected to your funnel and CRM, so each one is sent by an action: a form, a missed call, a booking or a no-show.", points: ["Triggered by lead actions", "Sent inside allowed hours", "Stops when the lead replies"] },
    { title: "Inbox and reporting", body: "Replies arrive in one inbox your team can answer from, and every lead is tracked in the pipeline.", points: ["Two-way SMS inbox", "Team alerts", "Booked calls tracked by source"] },
  ],
  sections: [
    {
      eyebrow: "Direct sales and network marketing",
      title: "Network marketing texts and direct sales SMS that stay compliant",
      body: [
        "Direct sales and network marketing teams text a lot: follow-ups after a party or a call, reminders for a launch, check-ins with customers who ordered before. Texting works for this when every person you text has agreed to hear from you and every message names who it is from.",
        "We set it up so a new contact opts in through a short form or a reply keyword, gets a welcome text, and then a short follow-up sequence. Team members reply from one shared inbox instead of their personal phones, so conversations are not lost when someone leaves.",
      ],
      items: [
        "Opt-in by form or keyword, with consent wording that names your business.",
        "A welcome text, then a follow-up sequence for people who have not ordered or booked yet.",
        "Reminders for launches, events and calls.",
        "STOP handling on every message, so people who opt out are never texted again.",
        "No texting of purchased lists or contacts who never opted in.",
      ],
    },
    {
      eyebrow: "SMS marketing funnel",
      title: "Where texts fit in an SMS marketing funnel",
      body: ["An SMS marketing funnel uses texts at the moments a lead is most likely to act. Each text is sent by something the lead did, not by a blast to a list:"],
      table: {
        columns: ["Funnel step", "Text sent", "What it does"],
        rows: [
          ["Form or quiz filled in", "Instant reply with a booking link", "Starts the conversation before a competitor does"],
          ["Missed call", "Missed call text back", "Turns a voicemail into a text conversation"],
          ["Call or estimate booked", "Confirmation and reminders", "Gets people to the appointment"],
          ["No-show or quiet lead", "Rebooking or follow-up text", "Brings back leads who stopped replying"],
          ["Past customers", "Opt-in offers and review requests", "Repeat work and reviews"],
        ],
      },
    },
    {
      eyebrow: "Done-for-you SMS marketing",
      title: "What our SMS marketing service sets up for you",
      body: ["Most SMS marketing services sell you software and a monthly bundle of messages. Ours is done for you: we set up the texting, write the messages and connect them to your leads, so every enquiry gets a fast reply without your team typing it."],
      items: [
        "Number setup and [A2P 10DLC registration](/blog/a2p-10dlc-registration), so carriers deliver your texts.",
        "An instant text to every new lead, with a link to book a call or an estimate.",
        "Appointment reminders, and a follow-up sequence for leads who go quiet.",
        "[Missed call text back](/services/missed-call-text-back), so a missed call becomes a text conversation.",
        "Consent wording on your forms and opt-out handling in every message.",
        "Two-way texting in one inbox, with every reply tracked in your CRM.",
      ],
      after: ["We set this up for small businesses across the US, including Florida home-service companies. Want it for your business? [Book a strategy call](/book)."],
    },
    {
      eyebrow: "Registration",
      title: "A2P 10DLC registration, step by step",
      body: [
        "US carriers filter business texts sent from unregistered 10-digit numbers, so registration comes before any message is sent. A2P 10DLC means registering your business (the brand) and how you use texting (the campaign) with the carriers through The Campaign Registry. The full background is in our [A2P 10DLC registration guide](/blog/a2p-10dlc-registration).",
      ],
      ordered: A2P_STEPS.map((s) => `${s.name}: ${s.text}`),
      after: [
        "Most rejections come from details that do not match, such as a business name that differs from the tax record, or from an opt-in form that does not show the consent wording. We prepare the form and the privacy policy first, so the reviewer can see them.",
      ],
    },
    {
      eyebrow: "Templates",
      title: "SMS message templates you can adapt",
      body: ["Good follow-up texts are short, name the business and ask for one thing. Replace the names and links with your own."],
      items: [
        "Missed call: \"Hi, this is [Name] from [Business]. Sorry we missed your call. How can we help? Reply here or book a time: [link]. Reply STOP to opt out.\"",
        "New lead: \"Hi [First name], thanks for your request at [Business]. You can pick a time for a quick call here: [link]. Reply STOP to opt out.\"",
        "Booking confirmation: \"You are booked with [Business] on [day] at [time]. Need to change it? Use this link: [link].\"",
        "Reminder: \"Reminder: your call with [Business] is tomorrow at [time]. Reply C to confirm or R to reschedule.\"",
        "No-show: \"Sorry we missed you today, [First name]. Want to pick a new time? [link]\"",
        "Reactivation: \"Hi [First name], it is [Name] from [Business]. Are you still looking for help with [service]? Reply YES and we will call you.\"",
      ],
      after: ["Marketing texts go only to people who agreed to receive them. Reminder and confirmation texts about a booking the person made are treated differently from promotions, but they still need to identify your business."],
    },
    {
      eyebrow: "Costs",
      title: "SMS marketing cost per month and per message",
      body: [
        "The software side of SMS is cheap. A small business pays for three things: registration, a phone number and the messages themselves. Provider price lists change, so treat the figures below as ranges and check your provider's current page.",
      ],
      table: {
        columns: ["Cost", "What it covers", "Typical range"],
        rows: [
          ["Registration", "One-time brand and campaign registration for A2P 10DLC", "Under $50 for a standard brand"],
          ["Campaign fee", "Monthly fee the carriers charge per registered campaign", "A few dollars to about $10 a month"],
          ["Phone number", "A local number to send from", "A few dollars a month"],
          ["Messages", "Charged per segment, plus carrier fees", "Roughly one cent per segment"],
        ],
      },
      after: [
        "A segment is 160 characters. Longer messages are split into several segments, and one emoji switches the message to a format with 70 characters per segment, so a long text with an emoji can cost several times more than a short plain one. For a business sending a few thousand follow-up texts a month, the message bill is usually small next to the value of one recovered job. The setup and the workflows are the main investment.",
      ],
    },
    {
      eyebrow: "Results",
      title: "Results from client funnels with text follow-up",
      body: [
        "We do not publish reply-rate figures, because we only publish numbers that are backed by a dated screenshot. What we can show is what funnels with instant follow-up produced.",
      ],
      items: [
        "A high-ticket offer reached $1,520,000 in 19 months after manual follow-up was replaced with automated email and SMS behind a VSL funnel. See the [$1.52M case study](/cases/1-52m-case-study).",
        "One lead generation funnel with a short form and instant follow-up brought 10,172 mortgage leads in a month at $8.06 per lead. See [mortgage lead generation](/lead-generation/mortgage).",
        "All 40 ad and CRM receipts are on the [work proof](/work-proof) page, with cost per lead by niche.",
      ],
    },
  ],
  calculator: {
    defaults: { budget: 1500, cpl: 13.5, book: 25, close: 20, value: 2000 },
    note: "Cost per lead defaults to the $13.50 median of our published receipts. The other values are example inputs. Faster follow-up mainly changes the share of leads that book, so try the booking slider.",
    valueLabel: "Average customer value",
  },
  comparison: {
    heading: "SMS blasts vs SMS follow-up",
    intro: "Small businesses get more from texts that answer an enquiry than from promotions sent to a whole list.",
    columns: ["", "SMS blasts", "SMS follow-up"],
    rows: [
      ["Sent when", "On your schedule", "When the lead acts"],
      ["Goes to", "The whole list", "One person who just enquired"],
      ["Goal", "A sale today", "A reply or a booked call"],
      ["Opt-out risk", "Higher", "Lower, because the text is expected"],
    ],
  },
  faq: [
    { q: "Can I send network marketing texts to my contacts?", a: "Only to people who agreed to receive texts from you. Texting contacts who never opted in breaks carrier rules and US law, and gets numbers blocked. Use an opt-in form or keyword, name your business in the message and include a way to stop." },
    { q: "How much does SMS marketing cost for a small business?", a: "Expect a one-time registration cost of under $50 for a standard brand, a monthly campaign fee of a few dollars, a few dollars a month for the number and roughly one cent per message segment. Provider prices change, so check the current list. Setup and automation are the larger cost." },
    { q: "What is A2P 10DLC and do I need it?", a: "A2P 10DLC is the US carriers' registration system for business texts sent from ordinary 10-digit numbers. You register your business and your texting use case. If you text customers in the US from a local number, you need it, because carriers filter texts from unregistered numbers." },
    { q: "How many texts can I send a day?", a: "It depends on your registration. Carriers set limits by brand, not by number. On T-Mobile, the lowest standard tier allows about 2,000 message segments a day and higher trust scores allow far more, while sole proprietor registrations are limited to about 1,000. Other carriers limit messages per minute instead." },
    { q: "Is SMS marketing legal without consent?", a: "No. In the US, the Telephone Consumer Protection Act requires prior express written consent before marketing texts are sent, and every message needs a way to opt out. Texts should also stay within daytime hours in the recipient's time zone. This is general information, not legal advice." },
    { q: "What is an SMS marketing funnel?", a: "A funnel where texts are triggered by what a lead does: an instant reply when a form comes in, a text back after a missed call, reminders before a booked call and a follow-up when a lead goes quiet. Every text links to the next step, usually a booking." },
    { q: "Can SMS and email follow-up run together?", a: "Yes, and they should. Text is for the first reply, reminders and short questions. Email carries longer information such as proof, pricing and next steps. See [follow-up automation](/follow-up-automation) for how the two are sequenced." },
  ],
  related: ["/follow-up-automation", "/services/missed-call-text-back", "/blog/a2p-10dlc-registration", "/blog/speed-to-lead", "/services/marketing-automation-agency", "/lead-generation"],
};

export const FOLLOW_UP_AUTOMATION: Landing = {
  slug: "follow-up-automation",
  name: "Follow-Up Automation",
  keyword: "email follow up automation",
  metaTitle: "Email Follow Up Automation for Leads and Booked Calls",
  metaDescription:
    "Email follow up automation that replies to new leads in seconds, reminds booked calls and reactivates old leads, with SMS alongside. See the sequences.",
  eyebrow: "Email follow up automation",
  h1: "Email Follow Up Automation That Turns Leads Into Booked Calls",
  intro:
    "Email follow up automation sends the right message when a lead acts: a reply within seconds of the form, reminders before the call, a recap after it and a check-in if they go quiet. We write the emails, build the sequences in your CRM and pair them with text messages.",
  introMore: {
    q: "What is email follow up automation?",
    a: "It is a set of emails that send themselves when a lead does something, such as filling in a form, booking a call or missing an appointment. Each email has one job, and the sequence stops as soon as the lead replies or books.",
  },
  stats: [
    { value: "Seconds", label: "From form submit to first email" },
    { value: "5", label: "Core sequences in a funnel" },
    { value: "$1.52M", label: "One offer with email and SMS follow-up" },
    { value: "40", label: "Verified receipts on this site" },
  ],
  caseResult: CASE_152,
  problemsTitle: "Why manual follow-up loses leads",
  problems: [
    { title: "The first reply is late", body: "A lead who waits hours for an answer has usually spoken to someone else. An automatic first email and text close that gap. Our [speed to lead](/blog/speed-to-lead) guide explains why." },
    { title: "Follow-up stops after one try", body: "Most enquiries need several contacts before they book. A person doing it by hand rarely sends the fourth or fifth message. A sequence always does." },
    { title: "Nobody knows what was sent", body: "When follow-up lives in personal inboxes, there is no record of who got what. In a CRM every email, text and reply sits on the lead's record." },
  ],
  steps: [
    { title: "Map the moments", body: "We list the moments that need a message: new lead, booked call, no-show, after the call and gone quiet.", points: ["One goal per sequence", "Triggers agreed with your team", "Stop rules defined"] },
    { title: "Write the emails", body: "Short emails in your voice, each with one next step, plus the matching text messages.", points: ["Plain, personal style", "One call to action", "Proof where it helps"] },
    { title: "Build and connect", body: "The sequences are built in your CRM and connected to your forms, calendar and pipeline.", points: ["CRM workflows", "Calendar and form triggers", "Sending domain set up"] },
    { title: "Measure and improve", body: "We watch opens, replies and bookings per email and rewrite the weakest one first.", points: ["Bookings per sequence", "Reply tracking", "Regular rewrites"] },
  ],
  sections: [
    {
      eyebrow: "Sequences",
      title: "The five follow-up sequences every funnel needs",
      body: ["Each sequence is triggered by one action and ends when the lead takes the next step."],
      items: [
        "New lead: an email and a text within seconds, then a short series over the next days that answers common questions and repeats the booking link.",
        "Booked call: a confirmation with the calendar invite, a reminder the day before and another shortly before the call.",
        "No-show: a friendly message with a link to pick a new time, repeated once or twice.",
        "After the call: a recap with the offer, the proof that matters to this lead and a clear way to start.",
        "Reactivation: a check-in to older leads who never booked, usually a single question that is easy to answer.",
      ],
      after: ["The same structure sits behind every funnel we build, from [VSL funnels](/services/vsl-funnels) to [lead generation funnels](/lead-generation). Only the wording and the offer change."],
    },
    {
      eyebrow: "Deliverability",
      title: "Getting follow-up emails into the inbox",
      body: [
        "An email that lands in spam does nothing. Since February 2024, Gmail and Yahoo require bulk senders to authenticate their mail and make unsubscribing easy, and smaller senders are held to much of the same standard in practice.",
      ],
      items: [
        "Send from your own domain, not a free mailbox address.",
        "Set up SPF, DKIM and DMARC records for the sending domain.",
        "Include a working unsubscribe link, with one-click unsubscribe for marketing email.",
        "Keep spam complaints low by emailing only people who asked to hear from you.",
        "In the US, the CAN-SPAM Act also requires a valid postal address in marketing email and that opt-outs are honoured.",
      ],
      after: ["This is general information, not legal advice. We set up the domain records and the unsubscribe handling as part of the build."],
    },
    {
      eyebrow: "Channels",
      title: "Email and SMS do different jobs",
      body: [
        "Email follow up automation works best with text messages beside it. Text is read quickly and suits the first reply, reminders and short questions. Email has room for the details a buyer needs before a call. See [SMS marketing for small business](/sms-marketing) for the texting side, including registration and costs.",
      ],
      table: {
        columns: ["", "Email", "SMS"],
        rows: [
          ["Best for", "Details, proof, recaps", "First reply, reminders, short questions"],
          ["Length", "A few short paragraphs", "One or two sentences"],
          ["Needs", "Authenticated domain, unsubscribe link", "Consent, registered number, opt-out"],
          ["Cost", "Usually included in the CRM plan", "Charged per message segment"],
        ],
      },
    },
  ],
  calculator: {
    defaults: { budget: 2000, cpl: 13.5, book: 25, close: 20, value: 3000 },
    note: "Cost per lead defaults to the $13.50 median of our published receipts. The other values are example inputs. Follow-up mainly changes the booking and close rates, so move those sliders to see what a few points are worth.",
    valueLabel: "Average customer value",
  },
  comparison: {
    heading: "Manual follow-up vs automated follow-up",
    intro: "Automation does not replace your team. It makes sure the routine messages always go out, so people spend their time on conversations.",
    columns: ["", "Manual follow-up", "Automated follow-up"],
    rows: [
      ["First reply", "When someone is free", "Within seconds"],
      ["Number of contacts", "Often one or two", "The full sequence, every time"],
      ["No-shows", "Chased by hand, if at all", "Rebooking message sent automatically"],
      ["Record", "Spread across inboxes", "On the lead's CRM record"],
    ],
  },
  faq: [
    { q: "How do I automate follow-up emails?", a: "Pick the moments that need a message, write one short email for each, and build them as workflows in a CRM so that a form, a booking or a missed call triggers the right one. Add a rule that stops the sequence when the lead replies or books." },
    { q: "How many follow-up emails should I send?", a: "For a new lead, a short series over the first one to two weeks is common: an instant reply, then a handful of emails that answer questions and repeat the booking link. Stop when the lead books, replies or unsubscribes." },
    { q: "Which software do you use for follow-up automation?", a: "We usually build in GoHighLevel, because it holds the funnel, the CRM, email and SMS in one place. If you already use another CRM with workflows, we can build the sequences there. See our [GoHighLevel setup](/services/gohighlevel-agency) page." },
    { q: "Does email follow-up still work if I also text leads?", a: "Yes. The two work together. Text gets the first reply and the reminders read, and email carries the detail. Using both reaches people who ignore one channel." },
    { q: "How much does follow-up automation cost?", a: "Follow-up emails are part of our Full AC Funnel Suite at $4,997, which includes the full funnel build, integrations and 30 days of post-launch support. Automation for an existing funnel is scoped after a short call. Software is paid separately." },
  ],
  related: ["/sms-marketing", "/services/marketing-automation-agency", "/services/missed-call-text-back", "/services/ai-appointment-setter", "/blog/speed-to-lead", "/services/gohighlevel-agency"],
};

export const CLICKFUNNELS_ALTERNATIVE: Landing = {
  slug: "clickfunnels-alternative",
  name: "ClickFunnels Alternative",
  keyword: "clickfunnels alternative",
  metaTitle: "ClickFunnels Alternative: A Funnel Built and Run for You",
  metaDescription:
    "Looking for a ClickFunnels alternative? Compare building it yourself in a funnel builder with a done-for-you funnel: cost, time, follow-up and ownership.",
  eyebrow: "ClickFunnels alternative",
  h1: "ClickFunnels Alternative: A Done-For-You Funnel Instead of a Builder",
  intro:
    "ClickFunnels is software: you get templates and an editor, and you build the funnel yourself. The alternative we offer is the finished funnel. We write the copy, design and build the pages, connect the follow-up and launch it in your own accounts.",
  introMore: {
    q: "What is the best ClickFunnels alternative?",
    a: "It depends on what was missing. If you want a different tool, an all-in-one platform such as GoHighLevel adds a CRM, email and SMS to the funnel pages. If the tool was never the problem and the funnel simply did not get built or did not convert, the alternative is to have it built for you.",
  },
  stats: [
    { value: "$1,497", label: "Funnel packages from" },
    { value: "2 to 4", label: "Weeks to a typical launch" },
    { value: "13,630", label: "Low ticket sales · one funnel" },
    { value: "$1.52M", label: "One offer · 19 months" },
  ],
  caseResult: {
    eyebrow: "Case result",
    title: "13,630 sales from one low ticket funnel",
    body: "A coaching offer sold 13,630 low ticket products through one funnel, for $847,307 in revenue at a 3.32 return on ad spend. The pages, the offer stack and the follow-up were built as one system.",
    metrics: [
      { value: "13,630", label: "Sales" },
      { value: "$847,307", label: "Revenue" },
      { value: "3.32", label: "Return on ad spend" },
      { value: "1", label: "Funnel" },
    ],
    href: "/cases/coaching-lto",
    linkLabel: "Read the coaching case study",
  },
  problemsTitle: "Why people look for a ClickFunnels alternative",
  problems: [
    { title: "The tool does not write the offer", body: "A funnel builder gives you pages. It does not decide the offer, write the copy or plan the steps, and those decide whether the funnel converts." },
    { title: "Follow-up lives somewhere else", body: "Leads who do not buy or book on the first visit need email and text follow-up and a pipeline. With a page builder alone, that has to be added and connected." },
    { title: "The build never gets finished", body: "Many subscriptions pay for a half-built funnel. The monthly fee continues while the launch keeps moving." },
  ],
  steps: [
    { title: "Offer and plan", body: "We agree on one audience, one offer and the funnel type that fits it.", points: ["Offer and price points", "Funnel type chosen", "Target cost per result"] },
    { title: "Copy and design", body: "We write the copy and design the pages around that offer.", points: ["Sales copy written for you", "Custom design", "Mobile first"] },
    { title: "Build and connect", body: "Pages, checkout or calendar, tracking, CRM and follow-up are built in your accounts.", points: ["Your accounts, your data", "Email and SMS follow-up", "Tracking in place"] },
    { title: "Launch and improve", body: "The funnel goes live and we fix the weakest step first.", points: ["Live on real traffic", "Numbers per step", "30 days of support on the full suite"] },
  ],
  sections: [
    {
      eyebrow: "Options",
      title: "Three kinds of ClickFunnels alternatives",
      body: ["People searching for an alternative usually mean one of three things."],
      items: [
        "Another funnel builder: a different page and checkout tool with its own templates and pricing. The work of planning, writing and building stays with you.",
        "An all-in-one platform: tools such as GoHighLevel combine funnel pages with a CRM, calendars, email and SMS, so follow-up lives in the same place as the pages. See our [GoHighLevel setup](/services/gohighlevel-agency) page.",
        "A done-for-you funnel: an agency plans, writes, designs and builds the funnel and hands it over running. This is what our [done-for-you sales funnels](/services/done-for-you-sales-funnels) are.",
      ],
      after: ["If you are still deciding between doing it yourself and hiring, our guide on [funnel builder vs agency](/blog/funnel-builder-vs-agency) goes through the trade-offs, and [sales funnel examples](/blog/sales-funnel-examples) shows what finished funnels look like."],
    },
    {
      eyebrow: "Ownership",
      title: "You keep the funnel",
      body: [
        "We build inside your own accounts. The pages, the automations, the contact list and the ad data are yours from the first day, and the funnel keeps running if you stop working with us. If you already pay for ClickFunnels and want to stay on it, we can build there too. The software is your choice; the build is our job.",
      ],
    },
    {
      eyebrow: "Fit",
      title: "When a funnel builder is the better choice",
      body: ["A done-for-you funnel is not right for everyone. A builder subscription is the better fit when:"],
      items: [
        "You are still testing whether anyone wants the offer and need a simple page quickly.",
        "You enjoy writing copy and building pages and have the hours to do it.",
        "Your budget does not yet cover a one-time build.",
      ],
      after: ["Once the offer is proven and your time is worth more elsewhere, having the funnel built usually pays for itself faster than another month of doing it yourself."],
    },
  ],
  calculator: {
    defaults: { budget: 2000, cpl: 13.5, book: 25, close: 20, value: 3000 },
    note: "Cost per lead defaults to the $13.50 median of our published receipts. The other values are example inputs. Use your own numbers to see what the funnel has to produce to pay for itself.",
    valueLabel: "Average customer value",
  },
  comparison: {
    heading: "ClickFunnels vs a done-for-you funnel",
    intro: "One is a tool you operate. The other is a finished funnel. ClickFunnels pricing is set by its owner and changes, so check its pricing page for current plans.",
    columns: ["", "ClickFunnels", "Done-for-you funnel"],
    rows: [
      ["What you get", "Software, templates and an editor", "A finished funnel, written, designed and built"],
      ["Who does the work", "You or your team", "Our team"],
      ["Cost", "Monthly subscription", "One-time packages from $1,497 to $4,997"],
      ["Copywriting", "Not included", "Included from the Design + Copy Build package"],
      ["Follow-up", "Set up by you", "Emails and integrations in the Full AC Funnel Suite"],
      ["Time to launch", "Depends on your hours", "About two to four weeks for a focused funnel"],
    ],
  },
  faq: [
    { q: "Is there a cheaper alternative to ClickFunnels?", a: "There are lower-priced funnel builders, and some all-in-one platforms include funnels with a CRM for a similar monthly fee. Compare what each plan includes, because the page builder is only one part of a working funnel. Follow-up, checkout and tracking are the others." },
    { q: "Can you build my funnel in ClickFunnels?", a: "Yes. If you already use ClickFunnels and want to keep it, we can plan, write and build the funnel there. We most often build in GoHighLevel, because it keeps the pages, the CRM and the email and SMS follow-up in one place." },
    { q: "How much does a done-for-you funnel cost?", a: "Our published packages are $1,497 for Design Only, $2,497 for Design + Copy Build and $4,997 for the Full AC Funnel Suite with integrations, follow-up emails and 30 days of post-launch support. Ad spend and software are paid separately." },
    { q: "Do I still need funnel software if you build the funnel?", a: "Yes. The funnel has to be hosted somewhere, so you keep a subscription to the platform it is built on. The difference is that the funnel on it is finished and running." },
    { q: "Are you affiliated with ClickFunnels?", a: "No. ClickFunnels is a trademark of its owner. We are an independent agency and mention it here only to compare a funnel builder with a done-for-you service." },
  ],
  related: ["/services/done-for-you-sales-funnels", "/sales-funnel-agency", "/blog/clickfunnels-pricing", "/blog/samcart-vs-thrivecart", "/blog/funnel-builder-vs-agency", "/blog/sales-funnel-examples", "/blog/how-much-does-a-sales-funnel-cost", "/cases/coaching-lto"],
};

export const MONEY_PAGES: Landing[] = [SMS_MARKETING, FOLLOW_UP_AUTOMATION, CLICKFUNNELS_ALTERNATIVE];
