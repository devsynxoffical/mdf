/**
 * Text in blocks may contain inline links written as [label](/path).
 *
 * Insight articles (/blog/[slug]). Each targets an informational query with
 * measured search demand and links to the matching service page.
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; columns: string[]; rows: string[][] };

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  published: string; // ISO date
  /** Last substantive content update (ISO date). Shown as "Updated" and used as dateModified. */
  updated?: string;
  readMinutes: number;
  summary: string; // short direct answer, shown at the top
  blocks: BlogBlock[];
  faq: { q: string; a: string }[];
  cta: { label: string; href: string };
  /** "We build this for you" box shown under the short answer (keyword plan, 18 Dec 2026). */
  service?: { heading: string; text: string; proof: string[]; href: string; label: string };
};

import EXTRA from "@/lib/data/blogExtra.json";

const BASE_POSTS: BlogPost[] = [
  {
    slug: "what-is-a-vsl",
    title: "What Is a VSL? VSL Meaning and How a VSL Funnel Works",
    metaTitle: "What Is a VSL (Video Sales Letter)? Meaning and VSL Funnel",
    metaDescription:
      "VSL meaning: a video sales letter is a sales video that replaces a written sales page. See how a VSL is structured, how long it should be and how a VSL funnel works.",
    primaryKeyword: "what is a vsl",
    published: "2026-11-16",
    updated: "2026-12-27",
    readMinutes: 8,
    summary:
      "A VSL, or video sales letter, is a sales video that does the job of a written sales page: it grabs attention, explains the problem, presents a solution and makes an offer with a clear call to action. It is usually placed on its own page at the centre of a sales funnel.",
    blocks: [
      {
        type: "p",
        text: "This guide covers the VSL funnel: the pages, steps and metrics around a video sales letter. For a deeper look at the video itself, its script and examples, see [what is a VSL](https://milliondollarmedia.us/what-is-a-vsl/) by our sister brand Million Dollar Media.",
      },
      { type: "h2", text: "VSL meaning" },
      {
        type: "p",
        text: "VSL stands for video sales letter. A traditional sales letter is a long piece of persuasive copy; a VSL delivers the same argument as a video, typically a person talking to camera or a sequence of slides with a voice-over. The goal is the same: move the viewer from interest to a single action, apply, book a call or buy.",
      },
      {
        type: "p",
        text: "Because people will often watch what they would not read, a VSL lets a business explain an offer in depth, show proof and build trust before the prospect ever speaks to a salesperson.",
      },
      { type: "h2", text: "How a VSL is structured" },
      { type: "p", text: "Most effective VSLs follow the same broad sequence, adjusted to the offer:" },
      {
        type: "ol",
        items: [
          "Hook: a specific promise or question that tells the right viewer this video is for them.",
          "Problem: the situation the viewer is in and what it is costing them.",
          "Why the usual fixes fail: the reasons common approaches do not solve it.",
          "Mechanism: the method or system that does solve it, and why it works.",
          "Proof: results, case studies, screenshots or testimonials that make the claim believable.",
          "Offer: exactly what the buyer gets, how it works and what it costs or what happens next.",
          "Call to action: one clear next step, repeated, with a reason to take it now.",
        ],
      },
      { type: "h2", text: "How long should a VSL be?" },
      {
        type: "p",
        text: "There is no single right length. A simple, lower-priced offer can be sold in a few minutes. A high-ticket coaching, consulting or done-for-you offer often needs a longer video, because the buyer has more questions to answer before they will apply. The practical rule: cover everything the buyer needs to make a decision, cut everything they do not, and use drop-off data to find where viewers lose interest.",
      },
      { type: "h2", text: "VSL vs. written sales page" },
      {
        type: "ul",
        items: [
          "A VSL builds trust faster because the viewer sees and hears a real person.",
          "A written page is easier to skim and update, and some buyers prefer to read.",
          "Many high-converting pages use both: the VSL above the fold and written proof and FAQs below it.",
        ],
      },
      { type: "h2", text: "What is a VSL funnel?" },
      {
        type: "p",
        text: "A VSL funnel is the sequence of steps built around the video. A common version for high-ticket offers is: ad or email → VSL page → application or calendar booking → confirmation and reminders → sales call. For lower-priced offers the video page leads to a checkout with an order bump and upsell, followed by a delivery and follow-up sequence.",
      },
      {
        type: "p",
        text: "The video only does part of the work. Viewers who watch but do not act need follow-up by email and SMS, booked calls need reminders so they show up, and every step needs tracking so you can see where people drop off. That is what our [done-for-you VSL funnels](/services/vsl-funnels) include, and how one offer reached [$1.52M in 19 months](/cases/1-52m-case-study).",
      },
      { type: "h2", text: "VSL funnel example: $1.52M from one offer" },
      {
        type: "p",
        text: "In our [$1.52M case study](/cases/1-52m-case-study), a VSL funnel with qualifying questions and automated follow-up took one offer to $1,520,000 in 19 months. Qualification steps filtered and prepared high-ticket prospects, automated follow-up brought back people who watched but did not act, and tracking showed which step to fix first.",
      },
      { type: "h2", text: "Metrics that show whether a VSL is working" },
      {
        type: "ul",
        items: [
          "Play rate: the share of page visitors who start the video.",
          "Retention: where in the video viewers stop watching.",
          "Call-to-action clicks: how many viewers reach and click the next step.",
          "Application or checkout completion rate.",
          "Show-up rate and close rate for booked calls.",
        ],
      },
      {
        type: "p",
        text: "Improving the weakest of these numbers is usually cheaper than buying more traffic. A strong hook raises play rate and retention; a clearer offer raises clicks; reminders raise show-up rates. Where each number sits in the journey is covered in our guide to [sales funnel stages](/blog/sales-funnel-stages).",
      },
      { type: "h2", text: "When a VSL is the right choice" },
      {
        type: "p",
        text: "Use a VSL when buyers need to understand something before they will buy: a new method, a premium price or a service they have not bought before. If your sales calls all start with the same explanation, that explanation probably belongs in a VSL. If your audience responds better to a scheduled event, consider a [webinar funnel](/services/webinar-funnels) instead. If your offer is simple and price-driven, a short landing page will usually convert as well for far less effort.",
      },
    ],
    faq: [
      {
        q: "What does VSL stand for?",
        a: "VSL stands for video sales letter: a sales video that presents an offer and asks the viewer to take one action, such as booking a call or buying.",
      },
      {
        q: "What is a VSL funnel?",
        a: "A VSL funnel is the set of steps around a video sales letter: an ad or email, the video page, then an application, booked call or checkout, followed by email and SMS follow-up. For high-ticket offers it ends in a sales call; for lower-priced offers it ends in a checkout.",
      },
      {
        q: "What is VSL in marketing?",
        a: "In marketing, a VSL is a sales video used in place of a written sales page. It explains a problem, shows the solution and makes one offer, and it usually sits at the centre of a funnel.",
      },
      {
        q: "Is a VSL the same as a webinar?",
        a: "No. A webinar is usually longer, often live or scheduled, and teaches before it sells. A VSL is a focused, on-demand sales video placed on a single page.",
      },
      {
        q: "Do VSLs still work?",
        a: "Yes, when the offer needs explaining. They work best as one part of a funnel with follow-up, not as a standalone video.",
      },
    ],
    service: {
      heading: "Want a VSL funnel built for you?",
      text: "We are a VSL agency: we map the offer, structure the script, build the video page, the application or checkout, and the email and SMS follow-up, then track every step.",
      proof: ["$1,520,000 from one VSL-led offer in 19 months", "Typical launch in 3 to 4 weeks", "Script structure to follow-up, one team"],
      href: "/services/vsl-funnels",
      label: "See our done-for-you VSL funnels",
    },
    cta: { label: "See our done-for-you VSL funnels", href: "/services/vsl-funnels" },
  },
  {
    slug: "a2p-10dlc-registration",
    title: "A2P 10DLC Registration: What It Is and How to Get Approved",
    metaTitle: "A2P 10DLC Registration: Requirements, Steps and Approval",
    metaDescription:
      "A2P 10DLC registration explained: why carriers filter business texts, what you need to register a brand and campaign, and how to avoid rejection.",
    primaryKeyword: "a2p 10dlc registration",
    published: "2026-11-16",
    updated: "2026-12-20",
    readMinutes: 9,
    summary:
      "A2P 10DLC registration is the process of registering your business (the brand) and your texting use case (the campaign) with US mobile carriers through The Campaign Registry before sending business text messages from a standard 10-digit phone number. Unregistered business texts are filtered or blocked by carriers.",
    blocks: [
      { type: "h2", text: "What A2P 10DLC means" },
      {
        type: "p",
        text: "A2P means application-to-person: messages sent by a business system, such as a CRM, to a person's phone. 10DLC means 10-digit long code: an ordinary local US phone number, as opposed to a short code or a toll-free number. A2P 10DLC is the US carriers' framework for business texting from those local numbers.",
      },
      {
        type: "p",
        text: "Under the framework, every business that texts customers from a 10-digit number must identify itself and describe how it uses SMS. Carriers use that information to decide how much traffic to allow and to filter spam.",
      },
      { type: "h2", text: "Why registration matters" },
      {
        type: "p",
        text: "Since 2023, US carriers have blocked SMS sent through unregistered 10DLC numbers. For any business that relies on text follow-up, appointment reminders, lead nurture, no-show recovery or an [AI appointment setter](/services/ai-appointment-setter), an unregistered or rejected campaign means messages silently fail to arrive, which wrecks your [speed to lead](/blog/speed-to-lead).",
      },
      { type: "h2", text: "What you need before you register" },
      { type: "h3", text: "For the brand" },
      {
        type: "ul",
        items: [
          "Legal business name exactly as it appears on your tax registration",
          "Business tax ID (EIN for US businesses, or the equivalent for your country)",
          "Business type, industry and registered address",
          "A working website that matches the business name",
          "An authorised contact's name, email and phone number",
        ],
      },
      { type: "h3", text: "For the campaign" },
      {
        type: "ul",
        items: [
          "The use case, such as customer care, appointment reminders or marketing",
          "A clear description of what messages you send and why",
          "Sample messages that include your business name and opt-out language",
          "A description of how people opt in to receive texts, with the exact wording they agree to",
          "Opt-out handling (STOP) and help handling (HELP)",
          "A privacy policy that states mobile numbers and opt-in data are not shared with third parties for marketing",
        ],
      },
      { type: "h2", text: "The registration steps" },
      {
        type: "ol",
        items: [
          "Register the brand through your SMS provider or CRM, which submits it to The Campaign Registry for verification.",
          "Wait for brand verification. Some brands are verified quickly; others need extra vetting.",
          "Register the campaign: use case, description, sample messages, opt-in and opt-out details.",
          "Wait for carrier review of the campaign. This can take from a few days to several weeks.",
          "Attach your phone numbers to the approved campaign and send a test message.",
        ],
      },
      { type: "h2", text: "Brand registration vs campaign registration" },
      {
        type: "table",
        columns: ["", "Brand registration", "Campaign registration"],
        rows: [
          ["What it identifies", "Your business", "How you use text messages"],
          ["Main details", "Legal name, tax ID, address, website, contact", "Use case, description, sample messages, opt-in and opt-out"],
          ["Reviewed by", "The Campaign Registry (vetting)", "The mobile carriers"],
          ["Common blocker", "Name and tax ID do not match", "Opt-in or sample messages unclear"],
        ],
      },
      { type: "h2", text: "What is A2P verification?" },
      {
        type: "p",
        text: "A2P verification is the review your brand and campaign go through before carriers accept your texts. The registry checks that your business details are real and match each other, and carriers check that your use case, opt-in and sample messages follow their rules. Once both are approved, your numbers can send at the volume your registration allows.",
      },
      { type: "h2", text: "Which A2P campaign use case to choose" },
      {
        type: "p",
        text: "When you register a campaign you pick a use case that describes what you will send. Choosing the wrong one is a common reason for rejection. These are the use cases most businesses need:",
      },
      {
        type: "table",
        columns: ["Use case", "Use it for", "Example"],
        rows: [
          ["Marketing", "Promotions, offers and cross-selling to opted-in contacts", "A seasonal offer or a related product to past customers"],
          ["Mixed or Low Volume Mixed", "A mix of follow-up, reminders and some offers from one number", "Lead follow-up plus appointment reminders"],
          ["Customer Care", "Replies and support conversations", "Answering questions from customers"],
          ["Account Notification", "Updates about an account or appointment", "Booking confirmations and reminders"],
          ["Higher Education", "Messages from colleges, universities and career schools", "Enrollment, admissions and campus updates"],
        ],
      },
      {
        type: "p",
        text: "Colleges and career schools usually register under Higher Education, while a lead generation funnel that sends follow-up, reminders and the occasional offer usually fits Mixed. If you plan to cross-sell, say so in the campaign description and sample messages, because promotional content sent under a non-marketing use case can be filtered.",
      },
            { type: "h2", text: "Common reasons campaigns are rejected" },
      {
        type: "ul",
        items: [
          "The business name, tax ID and website do not match each other",
          "The website is missing, unfinished or does not describe the business",
          "The opt-in process is unclear or does not show consent language",
          "The privacy policy does not cover SMS data sharing",
          "Sample messages do not include the business name or opt-out instructions",
          "The use case selected does not match the sample messages",
        ],
      },
      {
        type: "p",
        text: "Most rejections come from mismatched or incomplete information rather than from the business itself. Fix the specific reason given, update the website or forms if needed, and resubmit.",
      },
      { type: "h2", text: "Do you need 10DLC registration for a lead generation funnel?" },
      {
        type: "p",
        text: "Yes, if the funnel texts leads in the US from a local number. Instant text replies, reminders and [missed call text back](/services/missed-call-text-back) all count as business texting, as does any [SMS marketing for small business](/sms-marketing). Register before launch, because a [lead generation funnel](/blog/what-is-a-lead-generation-funnel) that cannot text loses most of its speed advantage.",
      },
      { type: "h2", text: "A2P registration in GoHighLevel and other CRMs" },
      {
        type: "p",
        text: "If you text through a CRM such as [GoHighLevel](/blog/what-is-gohighlevel), registration is done inside that platform's phone settings, which pass your details to the carrier registry. The same requirements apply: matching business details, a compliant website and opt-in form, a privacy policy with SMS language, and sample messages with your name and opt-out instructions. Build the opt-in form and privacy policy before you submit, so the reviewer can see them. Our [GoHighLevel team](/services/gohighlevel-agency) handles this as part of every install that uses SMS.",
      },
    ],
    faq: [
      {
        q: "What happens if I send texts without A2P 10DLC registration?",
        a: "US carriers filter or block business texts from unregistered 10-digit numbers, so most messages never arrive and your sending number can be flagged.",
      },
      {
        q: "What is the difference between brand and campaign registration?",
        a: "Brand registration identifies your business: legal name, tax ID, address and website. Campaign registration describes how you text: the use case, sample messages, opt-in and opt-out.",
      },
      {
        q: "Do I need A2P 10DLC for missed call text back?",
        a: "Yes. Missed call text back sends business texts from a 10-digit number, so the number must be attached to an approved A2P 10DLC campaign.",
      },
      {
        q: "Is A2P 10DLC registration required?",
        a: "Yes, for businesses sending text messages to US numbers from standard 10-digit numbers. US carriers block SMS from unregistered 10DLC numbers.",
      },
      {
        q: "How long does A2P 10DLC approval take?",
        a: "Brand verification can be quick, but campaign review commonly takes from a few days to several weeks, longer if the campaign is rejected and resubmitted.",
      },
      {
        q: "Can I register as a sole proprietor?",
        a: "Yes. Sole proprietor registration exists for businesses without a tax ID, but it has lower sending limits and fewer numbers than a standard registration.",
      },
    ],
    service: {
      heading: "Want your texting registered and set up for you?",
      text: "Our done-for-you SMS marketing service handles A2P 10DLC registration, writes your messages and connects instant text follow-up to every new lead.",
      proof: ["Brand and campaign registration handled", "Instant text to every new lead", "Missed call text back included"],
      href: "/sms-marketing",
      label: "See our SMS marketing service",
    },
    cta: { label: "Let our GoHighLevel team handle A2P setup", href: "/services/gohighlevel-agency" },
  },
  {
    slug: "speed-to-lead",
    title: "Speed to Lead: Why the First Minutes Decide the Sale",
    metaTitle: "Speed to Lead: What It Is and How to Improve It",
    metaDescription:
      "Speed to lead is how fast you reply to a new lead. See what the research says, why slow follow-up loses sales and how to answer every lead in a minute.",
    primaryKeyword: "speed to lead",
    published: "2026-11-16",
    updated: "2026-11-26",
    readMinutes: 7,
    summary:
      "Speed to lead is the time between a lead's enquiry and your first response. The faster you respond, the more likely you are to reach and qualify the lead; research in Harvard Business Review found that contacting leads within an hour made companies nearly seven times as likely to qualify them.",
    blocks: [
      { type: "h2", text: "What speed to lead means" },
      {
        type: "p",
        text: "Every lead form, booking request or missed call starts a clock. Speed to lead measures how long it takes your business to make its first meaningful contact: a call, a text or a reply that moves the conversation forward. An automated \"thanks, we'll be in touch\" email does not count.",
      },
      { type: "h2", text: "What the research shows" },
      {
        type: "p",
        text: "A study published in Harvard Business Review in 2011, \"The Short Life of Online Sales Leads\", analysed how thousands of US companies responded to web leads. Companies that tried to contact a lead within an hour were nearly seven times as likely to qualify it as companies that waited even an hour longer, and far more likely than those that waited a day. Many companies took much longer than a day to respond at all.",
      },
      {
        type: "p",
        text: "The reason is simple: when someone fills in a form, they are thinking about the problem right now. Minutes later they are back at work, talking to a competitor, or have forgotten they asked.",
      },
      { type: "h2", text: "Why most businesses respond slowly" },
      {
        type: "ul",
        items: [
          "Leads arrive outside office hours, at night and at weekends",
          "Leads land in an inbox or spreadsheet instead of a CRM that alerts someone",
          "Sales staff are on calls or delivering work when the lead comes in",
          "Nobody owns follow-up, so each person assumes someone else replied",
          "Missed calls are never called back",
        ],
      },
      { type: "h2", text: "How to improve speed to lead" },
      {
        type: "ol",
        items: [
          "Measure it: record the time of each enquiry and the time of first contact in your CRM.",
          "Send every lead source into one CRM so nothing waits in an inbox. See [what GoHighLevel is](/blog/what-is-gohighlevel) for one CRM that does this.",
          "Trigger an instant SMS that starts a real conversation, not just an acknowledgement. Our [SMS marketing for small business](/sms-marketing) page covers registration, templates and costs.",
          "Use missed-call text back so a call you could not answer becomes a text conversation within seconds.",
          "Alert the right person immediately and set a target response time.",
          "Use an [AI appointment setter](/services/ai-appointment-setter) to qualify and book leads that arrive when nobody is available.",
          "Follow up several times over the following days: many leads respond on the second or third attempt.",
        ],
      },
      { type: "h2", text: "Missed call text back" },
      {
        type: "p",
        text: "Missed-call text back sends an automatic SMS to anyone whose call goes unanswered, for example: \"Sorry we missed your call, this is (your business). How can we help?\" It turns a lost call into a conversation that you or an assistant can continue by text. In the US, the number sending the text needs to be [registered for A2P 10DLC](/blog/a2p-10dlc-registration) so the message is delivered.",
      },
      { type: "h2", text: "Speed to lead checklist" },
      {
        type: "table",
        columns: ["Moment", "What should happen", "Tool"],
        rows: [
          ["Form submitted", "Text and email within seconds, with a booking link", "CRM workflow"],
          ["Call missed", "Text back within seconds", "Missed call text back"],
          ["No reply in minutes", "A call from the team or an AI assistant", "Call task or AI follow-up"],
          ["Call booked", "Confirmation and reminders before the call", "Calendar and SMS reminders"],
          ["No-show", "Same-day text to rebook", "No-show workflow"],
        ],
      },
      { type: "h2", text: "Speed alone is not enough" },
      {
        type: "p",
        text: "A fast reply that says nothing useful still loses the lead. The first message should acknowledge what the person asked for, ask one easy question that moves toward qualification, and make the next step obvious, usually booking a time to talk. We build exactly this inside [GoHighLevel](/services/gohighlevel-agency) for our clients.",
      },
    ],
    faq: [
      {
        q: "What is speed to lead in sales?",
        a: "Speed to lead is the time between a new lead coming in and your first reply. The shorter it is, the more likely the lead is to answer, book and buy.",
      },
      {
        q: "How do I improve speed to lead without hiring more staff?",
        a: "Automate the first reply: an instant text and email with a booking link when a form comes in, missed call text back for unanswered calls, and reminders for booked calls.",
      },
      {
        q: "What is a good speed to lead?",
        a: "Aim to make meaningful contact within five minutes, and never more than an hour. Automation can respond in seconds, around the clock.",
      },
      {
        q: "How do you measure speed to lead?",
        a: "Subtract the time a lead was created from the time of the first real contact attempt, and track the average and the slowest cases in your CRM.",
      },
      {
        q: "Does AI help with speed to lead?",
        a: "Yes. An AI appointment setter can text or call new leads within a minute, qualify them and book calls, so speed no longer depends on who is free.",
      },
    ],
    cta: { label: "Answer every lead in under 60 seconds", href: "/services/ai-appointment-setter" },
  },
  {
    slug: "sales-funnel-stages",
    title: "Sales Funnel Stages: Top of Funnel, Middle and Bottom Explained",
    metaTitle: "Sales Funnel Stages: Top, Middle and Bottom of the Funnel",
    metaDescription:
      "The 4 sales funnel stages (awareness, consideration, decision, retention), what each stage does and how top of funnel and bottom of funnel metrics differ.",
    primaryKeyword: "sales funnel stages",
    published: "2026-11-18",
    updated: "2026-12-25",
    readMinutes: 8,
    summary:
      "A sales funnel has four main stages: awareness (top of funnel), consideration (middle of funnel), decision (bottom of funnel) and retention. Top-of-funnel work attracts people who have never heard of you; bottom-of-funnel work converts people who are ready to buy.",
    blocks: [
      { type: "h2", text: "What is a sales funnel?" },
      {
        type: "p",
        text: "A sales funnel is the path a buyer takes from first hearing about you to paying you. It usually starts with an ad, a post or a search result, moves through a page that explains one offer, and ends with a purchase or a booked call, followed by automated follow-up. Each step loses some people, so you measure every step and fix the weakest one first.",
      },
      {
        type: "p",
        text: "See real [sales funnel examples](/blog/sales-funnel-examples) with published results, or how a sales funnel differs from a [marketing funnel](/blog/sales-funnel-vs-marketing-funnel).",
      },
      { type: "h2", text: "The four sales funnel stages" },
      {
        type: "ol",
        items: [
          "Awareness (top of funnel, TOFU): a potential buyer notices a problem and discovers you exist, through an ad, a post, a video or a search.",
          "Consideration (middle of funnel, MOFU): they compare ways to solve the problem and decide whether you are credible, through case studies, a webinar, a VSL or a lead magnet.",
          "Decision (bottom of funnel, BOFU): they choose whether to buy from you, through a sales page, an application, a sales call or a checkout.",
          "Retention and expansion: after the first purchase, onboarding, results and follow-up turn customers into repeat buyers and referrers.",
        ],
      },
      {
        type: "p",
        text: "Some models split the stages further, for example interest, evaluation and purchase, but every version describes the same journey from stranger to customer. What matters is that each stage has a clear job and a clear next step.",
      },
      { type: "h2", text: "Top of funnel vs. bottom of funnel" },
      {
        type: "table",
        columns: ["", "Top of funnel (TOFU)", "Bottom of funnel (BOFU)"],
        rows: [
          ["Who is there", "People who may not know they need a solution", "People comparing options and ready to decide"],
          ["Goal", "Attention and first contact", "A purchase, application or booked call"],
          ["Typical content", "Short videos, posts, ads, educational articles", "Case studies, pricing, demos, sales pages, strategy calls"],
          ["Typical offer", "Free content, a lead magnet or a low-cost entry offer", "The core offer itself"],
          ["Main metrics", "Reach, click-through rate, cost per lead", "Conversion rate, show-up rate, close rate, cost per sale"],
        ],
      },
      {
        type: "p",
        text: "Most businesses that struggle with paid traffic are not short of top-of-funnel attention; they are leaking at the bottom. Leads arrive and are not followed up fast enough, calls are booked and not attended, or the sales page does not answer the buyer's last objections.",
      },
      { type: "h2", text: "What the middle of the funnel does" },
      {
        type: "p",
        text: "The middle of the funnel turns attention into trust. For high-ticket service businesses this is usually where a VSL, a webinar, a case study or a qualifying application sits. It filters out people who are not a fit and gives the right people enough proof to want a conversation.",
      },
      { type: "h2", text: "Sales funnel stages for a high-ticket service business" },
      { type: "p", text: "A typical path our [sales funnel agency](/sales-funnel-agency) builds for coaches, consultants and agencies looks like this:" },
      {
        type: "ol",
        items: [
          "Top: Meta or Google ads, or organic content, aimed at one clearly defined buyer.",
          "Middle: a [VSL](/services/vsl-funnels) or [webinar](/services/webinar-funnels) that explains the method and shows proof, or a [low-ticket offer](/services/low-ticket-funnels) that turns strangers into buyers.",
          "Bottom: an application or booking page, followed by instant SMS and email follow-up and reminders so booked calls show up, see [speed to lead](/blog/speed-to-lead).",
          "After the sale: onboarding, results tracking and a follow-up sequence that produces reviews, referrals and repeat purchases.",
        ],
      },
      { type: "h2", text: "How to measure each stage" },
      {
        type: "ul",
        items: [
          "Top: cost per thousand impressions, click-through rate, cost per landing-page view.",
          "Middle: opt-in rate, cost per lead (see our [cost-per-lead benchmarks](/work-proof#benchmarks)), video watch time or webinar attendance.",
          "Bottom: application or booking rate, show-up rate, close rate, cost per acquisition.",
          "Retention: refund rate, repeat purchase rate, referrals.",
        ],
      },
      {
        type: "p",
        text: "Track every stage in one CRM so you can see where people drop out. Fixing the weakest stage is almost always cheaper than buying more traffic at the top.",
      },
    ],
    faq: [
      {
        q: "What is a sales funnel?",
        a: "A sales funnel is the path a buyer takes from first hearing about you to paying you: an ad or post, a page with one offer, a purchase or booked call, and follow-up.",
      },
      {
        q: "Who can build a sales funnel for me?",
        a: "You can build one yourself with funnel builder software, or hire a sales funnel agency to plan, write, build and test it. Our published packages start at $1,497.",
      },
      {
        q: "What are the stages of a sales funnel?",
        a: "Awareness (top of funnel), consideration (middle of funnel), decision (bottom of funnel) and retention. Each stage moves a prospect one step closer to buying, then to buying again.",
      },
      {
        q: "What is the difference between top of funnel and bottom of funnel?",
        a: "Top of funnel reaches people who may not know they need a solution and aims for attention. Bottom of funnel serves people ready to decide and aims for a purchase, application or booked call.",
      },
      {
        q: "What does MOFU mean?",
        a: "MOFU stands for middle of funnel: the consideration stage, where prospects evaluate whether you can solve their problem, often through case studies, webinars, VSLs or lead magnets.",
      },
    ],
    cta: { label: "Get a funnel built for every stage", href: "/services" },
  },
  {
    slug: "funnel-builder-vs-agency",
    title: "Funnel Builder vs. Funnel Agency: Which Do You Need?",
    metaTitle: "Funnel Builder vs Agency: Build It Yourself or Hire Out?",
    metaDescription:
      "Funnel builder vs agency: software lets you build funnels yourself, an agency builds them for you. Compare cost, time, skills and results, then choose.",
    primaryKeyword: "funnel builder vs agency",
    published: "2026-11-23",
    updated: "2027-01-02",
    readMinutes: 7,
    summary:
      "A funnel builder is software, such as GoHighLevel, ClickFunnels or Systeme.io, that lets you create landing pages, checkouts and follow-up yourself. A funnel agency (or freelance funnel builder) uses that software to plan, write, build and launch the funnel for you. Choose software if you have the time and skills to write, design and connect everything; choose an agency if your time is better spent selling and you need it working fast.",
    blocks: [
      { type: "h2", text: "What a funnel builder is" },
      {
        type: "p",
        text: "A funnel builder is a platform for building the pages and steps of a sales funnel without coding: landing pages, opt-in forms, order forms and checkouts, upsells, [thank-you pages](/blog/thank-you-page) and, in most platforms, the email and SMS follow-up that runs after someone signs up. Popular options include GoHighLevel, ClickFunnels ([ClickFunnels pricing](/blog/clickfunnels-pricing)) and Systeme.io; website builders such as Kajabi or Leadpages cover parts of the same job.",
      },
      {
        type: "p",
        text: "The software gives you the tools. It does not give you the offer, the copy, the design decisions, the tracking setup or the follow-up strategy. Those still have to come from someone.",
      },
      { type: "h2", text: "What is a funnel agency?" },
      {
        type: "p",
        text: "A funnel agency (also called a funnel building agency) is a team that plans, writes, builds and launches sales funnels for clients inside funnel software. The phrase \"funnel builder\" is also used for these people, freelancers and agencies alike. A done-for-you funnel agency usually covers the full job (see what our [sales funnel agency](/sales-funnel-agency) includes, with prices):",
      },
      {
        type: "ul",
        items: [
          "Strategy: choosing the funnel type for the offer and price, such as a VSL, webinar, application or low-ticket funnel.",
          "Copy and design: headlines, page copy, proof and a fast, mobile-first layout.",
          "Build and integrations: checkout or calendar, CRM pipeline, tags, and email and SMS follow-up.",
          "Tracking and launch: pixel and analytics on every step, then improving the weakest step after launch.",
        ],
      },
      {
        type: "p",
        text: "That is what our [done-for-you sales funnels](/services/done-for-you-sales-funnels) include, usually built in GoHighLevel or ClickFunnels. If you are comparing tools, see our [ClickFunnels alternative](/clickfunnels-alternative) page.",
      },
      { type: "h2", text: "Funnel builder software vs. a funnel agency" },
      {
        type: "table",
        columns: ["", "Funnel builder software (DIY)", "Freelance funnel builder", "Funnel agency (done for you)"],
        rows: [
          ["Who does the work", "You or your team", "One person, to your brief", "A team: strategy, copy, design, build, follow-up"],
          ["Main cost", "Monthly software subscription plus your time", "A project fee, plus the software", "A project fee or retainer, plus the software"],
          ["Skills you need", "Copywriting, design, automation, tracking and ads", "Writing a clear brief and often the copy", "Knowing your offer and your customer"],
          ["Integrations", "You connect checkout, calendar, CRM and messaging", "Sometimes included", "Connected and tested for you"],
          ["Testing after launch", "Up to you", "Rarely included", "Every step tracked, weakest step improved first"],
          ["Best for", "Simple offers, tight budgets, people who enjoy building", "A single page or a fixed, clear brief", "Busy owners, high-ticket offers, paid traffic at scale"],
        ],
      },
      { type: "h2", text: "What is the best funnel builder?" },
      {
        type: "p",
        text: "There is no single best funnel builder. [GoHighLevel](/blog/what-is-gohighlevel) suits businesses that want funnels, CRM, SMS and booking in one account; ClickFunnels is built around sales funnels and checkouts; Systeme.io is a lower-cost all-in-one. For checkout-only tools, see [SamCart vs ThriveCart](/blog/samcart-vs-thrivecart). Pick the one your team can maintain, then decide whether you build in it yourself or hire someone. Our [sales funnel agency](/sales-funnel-agency) page shows published prices if you want it built for you.",
      },
      { type: "h2", text: "When DIY funnel builder software is the right choice" },
      {
        type: "ul",
        items: [
          "Your offer is simple, such as one lead magnet or one low-priced product.",
          "You are comfortable writing copy and setting up automations and tracking.",
          "You are still testing whether anyone wants the offer and need to spend as little as possible.",
          "You have more time than budget.",
        ],
      },
      { type: "h2", text: "When hiring a funnel agency makes more sense" },
      {
        type: "ul",
        items: [
          "You are spending, or about to spend, real money on ads, so every step that leaks costs you directly.",
          "Your offer is high-ticket and needs a VSL, webinar or application step to qualify buyers before a call.",
          "Leads need fast follow-up by text and email, reminders and a CRM pipeline, not just a page.",
          "Your time is worth more selling and delivering than learning software.",
        ],
      },
      {
        type: "p",
        text: "For example, in one of our client receipts a ClickFunnels webinar registration page reached a 27.01% opt-in rate: 1,515 registrations from 5,610 unique visitors (the screenshot is on our [work proof page](/work-proof)). The software was the same one anyone can buy; the difference was the offer, the copy and the testing.",
      },
      { type: "h2", text: "Questions to ask before hiring a funnel builder" },
      {
        type: "ol",
        items: [
          "Will the funnel, ad account and CRM be in my accounts, so I own them?",
          "Who writes the copy, and is it written for my offer rather than a template?",
          "What is connected at launch: checkout or calendar, CRM, email and SMS, tracking?",
          "Can I see real results from client accounts, with dates?",
          "What happens after launch: who looks at the numbers and fixes the weakest step?",
        ],
      },
      {
        type: "p",
        text: "If you want the whole path built, including ads and follow-up, see our [lead generation funnels by industry](/lead-generation) or our [landing page design](/services/landing-page-design) service for single pages.",
      },
    ],
    faq: [
      {
        q: "What is the best funnel builder?",
        a: "There is no single best one. GoHighLevel suits businesses that want funnels, CRM and SMS in one place; ClickFunnels is built around sales funnels and checkouts; Systeme.io is a lower-cost all-in-one. Choose based on what you need to connect, not on page templates.",
      },
      {
        q: "Is a funnel builder the same as a website builder?",
        a: "Not quite. Website builders are made for multi-page sites. Funnel builders are made for step-by-step paths to one action, with checkouts, upsells and follow-up built in.",
      },
      {
        q: "Can I hire someone to build my funnel?",
        a: "Yes. Freelancers and agencies build funnels inside the software you choose. Check that the work is done in your own accounts and that copy, integrations and tracking are included.",
      },
      {
        q: "How long does it take to build a sales funnel?",
        a: "A single landing page can be quick; a full funnel with copy, checkout or booking, CRM, follow-up and tracking takes longer. The bigger factor is usually how clear the offer is before the build starts.",
      },
    ],
    service: {
      heading: "Looking for a funnel agency?",
      text: "We are a done-for-you funnel agency: strategy, copy, design, checkout or booking, CRM, email and SMS follow-up, and tracking on every step, usually built in GoHighLevel or ClickFunnels.",
      proof: ["One done-for-you funnel sold 13,630 times", "Packages from $1,497, published on our site", "Focused funnels launch in about 2 to 4 weeks"],
      href: "/services/done-for-you-sales-funnels",
      label: "Have your funnel built for you",
    },
    cta: { label: "Have your funnel built for you", href: "/services/done-for-you-sales-funnels" },
  },
  {
    slug: "what-is-a-lead-generation-funnel",
    title: "What Is a Lead Generation Funnel? Stages, Examples and Costs",
    metaTitle: "Lead Generation Funnel (Lead Funnel): Stages and Examples",
    metaDescription:
      "A lead generation funnel turns ad clicks into booked appointments: offer, ads, a qualifying page, instant follow-up and CRM. Stages and real costs.",
    primaryKeyword: "what is a lead generation funnel",
    published: "2026-11-23",
    updated: "2027-01-01",
    readMinutes: 7,
    summary:
      "A lead generation funnel is the connected path that turns strangers into booked appointments: an offer promoted with ads, a short page or form that captures and qualifies the lead, instant follow-up by text and email, and a CRM that tracks each lead back to the ad that produced it. It is built to produce enquiries for a service, not to sell a product online.",
    blocks: [
      { type: "h2", text: "Lead generation funnel meaning" },
      {
        type: "p",
        text: "A lead is someone who has shown interest and shared contact details. A lead generation funnel is the system that produces those leads in a predictable way and moves them to a conversation with your team. Service businesses use it when the sale happens on a call, at an estimate or in a consultation rather than at an online checkout.",
      },
      {
        type: "p",
        text: "A lead funnel, lead gen funnel and lead generation sales funnel all mean the same thing: the front half of a sales funnel that ends with a lead or booked call instead of a purchase. The sale itself then happens on the phone, at an estimate or in a consultation, and the CRM shows which ad brought each lead.",
      },
      { type: "h2", text: "The five stages of a lead generation funnel" },
      {
        type: "ol",
        items: [
          "Offer: a reason to raise a hand now, such as a free inspection, a quote, a consultation or a low-cost first visit.",
          "Traffic: ads on Meta, Google or other channels, aimed at the people who can buy, in the area you serve.",
          "Capture and qualify: a landing page, quiz or form that collects contact details and the answers your team needs, such as job type, budget and timeline.",
          "Follow-up: an instant text and email, a booking link, [missed call text back](/services/missed-call-text-back) for phone enquiries, and reminders before the appointment.",
          "Tracking: a CRM pipeline that shows each lead's source, status and value, so you can see cost per lead, cost per appointment and revenue per campaign.",
        ],
      },
      { type: "h2", text: "Lead generation funnel vs. sales funnel" },
      {
        type: "table",
        columns: ["", "Lead generation funnel", "Sales funnel"],
        rows: [
          ["Goal", "An enquiry or booked appointment", "A purchase"],
          ["Ends with", "A call, estimate or consultation", "A checkout"],
          ["Typical businesses", "Home services, clinics, mortgage, local services", "Courses, products, low-ticket offers"],
          ["Key metric", "Cost per lead and per appointment", "Cost per sale and return on ad spend"],
        ],
      },
      {
        type: "p",
        text: "Many businesses need both: a lead generation funnel for the first conversation and [sales funnel stages](/blog/sales-funnel-stages) behind it to turn the conversation into revenue.",
      },
      { type: "h2", text: "Examples from real client accounts" },
      {
        type: "p",
        text: "These figures come from dated ad-account screenshots on our [work proof page](/work-proof). They show what a working lead generation funnel produced, not what yours will cost; cost per lead depends on industry, market and offer.",
      },
      {
        type: "table",
        columns: ["Industry", "Result", "Cost per lead", "Period"],
        rows: [
          ["Mortgage", "10,172 leads from 8 campaigns", "$8.06", "Apr 2026"],
          ["Solar", "300 homeowner leads", "$14.71", "Apr 10 to 20, 2026"],
          ["Pressure washing", "167 leads", "$13.37", "Jul 2026"],
          ["Home services (Florida)", "211 website leads in 7 days", "$11.27", "May 9 to 15, 2026"],
        ],
      },
      {
        type: "p",
        text: "See how the funnel is built for each industry on our [lead generation funnels](/lead-generation) page, including [HVAC](/lead-generation/hvac), [chiropractic](/lead-generation/chiropractic) and [pressure washing](/lead-generation/pressure-washing).",
      },
      { type: "h2", text: "Top of funnel lead generation: where the leads come from" },
      {
        type: "p",
        text: "Top of funnel lead generation is the traffic step: getting the right people to see your offer for the first time. Each channel suits a different kind of buyer:",
      },
      {
        type: "table",
        columns: ["Channel", "Best for", "What it sends to the funnel"],
        rows: [
          ["Google search ads", "People already looking for the service, such as an emergency repair", "Calls and quote forms with high intent"],
          ["Meta ads (Facebook and Instagram)", "Offers people did not know they needed yet, and planned purchases", "Leads from a short form or landing page, at a lower cost but with more qualifying needed"],
          ["Google Business Profile", "Local services", "Calls and direction requests from people nearby"],
          ["Content and email", "Higher-priced offers with a longer decision", "Warm leads who already trust you"],
          ["Referrals and past customers", "Every business", "The best leads, when someone asks for them"],
        ],
      },
      {
        type: "p",
        text: "Most digital funnels for lead gen start with one paid channel and one offer. Add the next channel only once cost per appointment is known for the first.",
      },
      { type: "h2", text: "Why most lead generation funnels underperform" },
      {
        type: "ul",
        items: [
          "Slow follow-up: leads that wait hours often book with someone else. See [speed to lead](/blog/speed-to-lead).",
          "No qualification: the calendar fills with people who were never a fit.",
          "Shared leads: buying leads that are also sold to competitors turns every call into a price war.",
          "No tracking: without a pipeline tied to each campaign, you cannot tell which spend to raise and which to cut.",
        ],
      },
      { type: "h2", text: "How to build one" },
      {
        type: "p",
        text: "Start with the offer and the qualification questions, then build the page, then the follow-up, then the tracking, and only then turn on ads. You can build it yourself in a funnel builder, or hire a [sales funnel agency](/sales-funnel-agency) to build it for you: our [done-for-you sales funnels](/services/done-for-you-sales-funnels) and [landing page design](/services/landing-page-design) services cover each part.",
      },
      { type: "h2", text: "Done-for-you lead generation funnels" },
      {
        type: "p",
        text: "If you would rather have the lead generation funnel built for you, our team plans the offer and qualifying questions, builds the page and form, connects instant text and email follow-up and a CRM pipeline, and sets up tracking from ad to booked appointment. The receipts in the table above all came from funnels built this way. See the [lead generation funnels by industry](/lead-generation) or [book a strategy call](/book).",
      },
    ],
    faq: [
      {
        q: "What is a lead funnel?",
        a: "A lead funnel is another name for a lead generation funnel: an ad, a page or form that captures and qualifies the lead, instant follow-up by text and email, and a CRM. It ends with a lead or booked call, not a purchase.",
      },
      {
        q: "What is the difference between a lead generation funnel and a landing page?",
        a: "A landing page is one step. A lead generation funnel is the whole path: the offer and ads before the page, and the follow-up, booking and tracking after it.",
      },
      {
        q: "How much does a lead from a lead generation funnel cost?",
        a: "In the client receipts above it ranged from $8.06 to $14.71 per lead, depending on industry and market. Your cost depends on your offer, area and competition.",
      },
      {
        q: "What is top of funnel lead generation?",
        a: "It is the first step of the funnel: bringing new people to your offer through ads, search, your Google profile, content or referrals. The later steps capture, qualify and follow up with the people it brings in.",
      },
      {
        q: "Do I need a CRM for a lead generation funnel?",
        a: "Yes. Without a CRM you cannot follow up automatically or see which campaign produced which appointment and sale.",
      },
      {
        q: "Which businesses benefit most from a lead generation funnel?",
        a: "Businesses that sell through a call, estimate or appointment: home services, clinics, mortgage brokers, solar installers, coaches and consultants.",
      },
    ],
    service: {
      heading: "Want a lead generation funnel built for you?",
      text: "We build the whole lead generation funnel: offer, ads, qualifying page, instant text and email follow-up, CRM and tracking from ad to booked appointment.",
      proof: ["10,172 mortgage leads in one month at $8.06 each", "300 solar homeowner leads at $14.71 each", "44 prepaid chiropractic consults in six days"],
      href: "/lead-generation",
      label: "See lead generation funnels by industry",
    },
    cta: { label: "See lead generation funnels by industry", href: "/lead-generation" },
  },
  {
    slug: "sales-funnel-vs-marketing-funnel",
    title: "Sales Funnel vs. Marketing Funnel: Differences With a Comparison Table",
    metaTitle: "Sales Funnel vs Marketing Funnel: Differences and Table",
    metaDescription:
      "A marketing funnel turns strangers into leads; a sales funnel turns leads into buyers. Compare goals, owners, steps and metrics in one table.",
    primaryKeyword: "sales funnel vs marketing funnel",
    published: "2026-11-24",
    updated: "2026-12-20",
    readMinutes: 6,
    summary:
      "A marketing funnel attracts strangers and turns them into leads, using ads, content and a lead magnet or offer. A sales funnel takes those leads and turns them into paying customers, using a sales page, a call or a checkout, and follow-up. The marketing funnel ends where the sales funnel starts: when someone becomes a lead.",
    blocks: [
      { type: "h2", text: "What is the difference between a sales funnel and a marketing funnel?" },
      {
        type: "p",
        text: "The difference is the job each one does. A marketing funnel creates demand and captures contact details. A sales funnel converts that demand into revenue. Most small businesses need both, connected, so no lead is lost in the hand-off between them.",
      },
      {
        type: "table",
        columns: ["", "Marketing funnel", "Sales funnel"],
        rows: [
          ["Goal", "Turn strangers into leads", "Turn leads into customers"],
          ["Starts with", "An ad, post, video or search result", "A new lead or a booked call"],
          ["Main steps", "Attention, interest, opt-in", "Offer, objection handling, purchase or booking"],
          ["Typical pages", "Landing page, lead magnet, quiz", "Sales page, VSL, application, checkout, calendar"],
          ["Owned by", "Marketing", "Sales, or the funnel itself when it sells online"],
          ["Key metrics", "Cost per lead, opt-in rate", "Booked call rate, close rate, revenue per lead"],
        ],
      },
      { type: "h2", text: "Marketing funnel vs sales funnel at a glance" },
      {
        type: "table",
        columns: ["", "Marketing funnel", "Sales funnel"],
        rows: [
          ["Goal", "Attention and leads", "Booked calls and sales"],
          ["Starts with", "Ads, content, social and search", "A lead who raised a hand"],
          ["Ends with", "A contact who opted in", "A paying customer"],
          ["Main steps", "Awareness, interest, opt-in", "Qualify, follow up, call or checkout, close"],
          ["Owned by", "Marketing", "Sales, or the funnel itself for online offers"],
          ["Measured by", "Cost per lead", "Cost per sale and revenue"],
        ],
      },
            { type: "h2", text: "How the two funnels connect" },
      {
        type: "ol",
        items: [
          "Marketing gets attention with ads, content or search.",
          "A landing page with one offer turns visitors into leads.",
          "Instant follow-up by text and email starts the sales funnel.",
          "The sales funnel presents the offer, answers objections and asks for the purchase or call.",
          "Reminders and follow-up bring back people who did not decide yet.",
        ],
      },
      {
        type: "p",
        text: "The most common leak is between steps 2 and 3. A lead that waits hours for a reply often buys elsewhere, which is why we connect both funnels with [speed to lead](/blog/speed-to-lead) automation and [missed call text back](/services/missed-call-text-back).",
      },
      { type: "h2", text: "Which one do you need first?" },
      {
        type: "ul",
        items: [
          "If you get leads but few of them buy, fix the sales funnel first: the offer, the sales page or call, and follow-up.",
          "If your sales process converts well but you do not get enough leads, build the marketing funnel first: the ads, the offer and the landing page.",
          "If you have neither, start with one focused funnel that does both for one offer, then expand.",
        ],
      },
      { type: "h2", text: "A real example of both working together" },
      {
        type: "p",
        text: "For a mortgage client, eight Meta Ads campaigns sent loan shoppers to a short qualifying funnel with instant follow-up. That marketing funnel brought 10,172 leads in one month at $8.06 each, and the follow-up started the sales process within seconds. See the [mortgage lead generation](/lead-generation/mortgage) page for the receipt.",
      },
      {
        type: "p",
        text: "On the sales side, a coaching client's [done-for-you sales funnel](/services/done-for-you-sales-funnels) sold 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend ([case study](/cases/coaching-lto)).",
      },
      {
        type: "p",
        text: "To go deeper, read [sales funnel stages](/blog/sales-funnel-stages) and [what a lead generation funnel is](/blog/what-is-a-lead-generation-funnel).",
      },
    ],
    faq: [
      {
        q: "What is the difference between a sales funnel and a marketing funnel?",
        a: "A marketing funnel turns strangers into leads with ads, content and an offer. A sales funnel turns those leads into customers with a sales page, call or checkout and follow-up.",
      },
      {
        q: "Is a lead generation funnel a marketing funnel?",
        a: "Yes. A lead generation funnel is a marketing funnel built to capture leads, usually an ad, a landing page with one offer, a short form and instant follow-up.",
      },
      {
        q: "Which comes first, the marketing funnel or the sales funnel?",
        a: "The marketing funnel comes first in the buyer's journey, because it creates the lead. Fix first whichever one leaks most: few leads means marketing, few buyers means sales.",
      },
      {
        q: "Can one funnel do both?",
        a: "Yes. Many online funnels capture the lead and sell in one path, for example an ad, an opt-in page, a VSL and a checkout or booking page.",
      },
      {
        q: "How much does a sales funnel cost?",
        a: "Our published funnel packages are $1,497 for Design Only, $2,497 for Design + Copy Build and $4,997 for the Full AC Funnel Suite. Ad spend and software are paid separately.",
      },
    ],
    cta: { label: "Have your sales funnel built for you", href: "/services/done-for-you-sales-funnels" },
  },
  {
    slug: "sales-funnel-examples",
    title: "Sales Funnel Examples: 8 Funnels and What They Achieved",
    metaTitle: "Sales Funnel Examples: 8 Real Funnels, Ideas and Results",
    metaDescription:
      "Eight sales funnel examples from real client accounts: low ticket, VSL, lead generation, webinar, prepaid consult and quote funnels, with results.",
    primaryKeyword: "sales funnel examples",
    published: "2026-11-25",
    updated: "2026-12-24",
    readMinutes: 8,
    summary:
      "A sales funnel is the set of steps that moves a buyer from first click to purchase or booked call. The best examples are simple: one offer, one page with one action, and fast follow-up. Below are eight funnel types we have built for clients, how each one works and the results published on this site.",
    blocks: [
      { type: "h2", text: "Sales funnel examples at a glance" },
      {
        type: "table",
        columns: ["Funnel type", "Steps", "Published result"],
        rows: [
          ["Low ticket funnel", "Ad, sales page, checkout, upsell, follow-up", "13,630 sales, $847,307 revenue, 3.32 ROAS"],
          ["VSL funnel", "Ad, video sales letter, qualification, booked call", "$1,520,000 for one offer in 19 months"],
          ["Lead generation funnel", "Ad, short qualifying form, instant follow-up", "10,172 mortgage leads in one month at $8.06"],
          ["Webinar funnel", "Registration page, reminders, live or replay, offer", "1,515 registrations at a 27.01% opt-in rate"],
          ["Prepaid consult funnel", "Local ad, pay-and-book page, reminders", "44 prepaid chiropractic consults in six days"],
          ["Quote funnel", "Ad, job details and photos, booking text", "211 home-service leads in 7 days at $11.27"],
          ["Long-form education funnel", "Long sales page, quiz, checkout, upsell", "Live example on our funnels page"],
          ["Consult-first funnel", "Proof page, application, private consult booking", "Live example on our funnels page"],
        ],
      },
      { type: "h2", text: "1. Low ticket funnel: 13,630 sales" },
      {
        type: "p",
        text: "A coaching client was pitching a high-ticket program to cold audiences and it was not working. We built a low ticket front end: an ad, a short sales page, a checkout with an order bump, an upsell and automated follow-up. The funnel sold 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend. Read the [coaching case study](/cases/coaching-lto) or see our [low ticket funnels](/services/low-ticket-funnels).",
      },
      { type: "h2", text: "2. VSL funnel: $1.52M for one offer" },
      {
        type: "p",
        text: "A video sales letter explains the problem, the solution and the offer, then sends qualified viewers to book a call. For one high-ticket offer, a VSL funnel with qualification and automated email and SMS follow-up reached $1,520,000 in 19 months. See the [$1.52M case study](/cases/1-52m-case-study) and our [VSL funnels](/services/vsl-funnels).",
      },
      { type: "h2", text: "3. Lead generation funnel: 10,172 leads in a month" },
      {
        type: "p",
        text: "Eight Meta Ads campaigns sent loan shoppers to a short qualifying funnel, and every lead got a text and email within seconds. In one month that produced 10,172 mortgage leads at $8.06 each. The full breakdown is on the [mortgage lead generation](/lead-generation/mortgage) page, and the general model is explained in [what is a lead generation funnel](/blog/what-is-a-lead-generation-funnel).",
      },
      { type: "h2", text: "4. Webinar funnel: 27.01% opt-in rate" },
      {
        type: "p",
        text: "A webinar registration page in ClickFunnels ([see ClickFunnels pricing](/blog/clickfunnels-pricing)) had 5,610 unique visitors and 1,515 registrations, a 27.01% opt-in rate. A separate agency webinar funnel brought 1,018 sign-ups at $4.50 each on Meta Ads. Both receipts are on the [work proof page](/work-proof). See our [webinar funnels](/services/webinar-funnels).",
      },
      { type: "h2", text: "5. Prepaid consult funnel: 44 consults in six days" },
      {
        type: "p",
        text: "Instead of a free exam, a US chiropractic clinic offered a low-cost prepaid first visit, promoted with local Meta Ads and booked through a pay-and-book page with reminders. In six days it sold 44 prepaid consults worth $6,153 on $1,714 of ad spend. See [chiropractic marketing](/lead-generation/chiropractic).",
      },
      { type: "h2", text: "6. Quote funnel: 211 leads in 7 days" },
      {
        type: "p",
        text: "Home-service buyers want a price, so the funnel asks for the job details and photos, then texts back to book the estimate. A Florida home-services company got 211 website leads in one week at $11.27 each ([how to get home improvement leads](/blog/how-to-get-home-improvement-leads)), and a pressure washing company got 167 leads in a month at $13.37. See [home improvement lead generation](/lead-generation/home-improvement) and [pressure washing leads](/lead-generation/pressure-washing).",
      },
      { type: "h2", text: "7. Long-form education funnel" },
      {
        type: "p",
        text: "For Love My Invention, a long-form page explains the path from idea to drawings to patents, then a quiz qualifies inventors before checkout and an upsell. Long-form works when buyers need education before they trust the offer. You can scroll through it on our [funnels page](/funnels). For online product brands, see our [eCommerce and DTC case studies](/cases/ecommerce).",
      },
      { type: "h2", text: "8. Consult-first funnel" },
      {
        type: "p",
        text: "For ROWAN Executive Protection, the funnel leads with credibility and proof, then a short application and a private consult booking. Pricing is discussed in the consult, after the proof, because high-value buyers want a conversation first. It is also on our [funnels page](/funnels).",
      },
      { type: "h2", text: "Sales funnel ideas you can copy" },
      {
        type: "p",
        text: "The best sales funnel ideas start from how you sell. Sell a low-priced product online with a low ticket funnel. Sell a high-ticket offer with a VSL and a booked call. Sell a local service with a quote form and a text within minutes. Each idea below is taken from a funnel in this guide.",
      },
      {
        type: "ul",
        items: [
          "Low ticket offer: sales page, checkout with an order bump, one upsell. Our example made 13,630 sales.",
          "High-ticket offer: video sales letter, short application, booked call. Our example brought in $1.52M for one offer.",
          "Local service: ad, quote form with job details and photos, instant text. Our example got 211 leads in 7 days at $11.27.",
          "Education or coaching: webinar registration page with reminders. Our example reached a 27.01% opt-in rate.",
          "Clinic: pay-and-book consult page with reminders. Our example booked 44 prepaid consults in six days.",
        ],
      },
      { type: "h2", text: "What the best sales funnel examples have in common" },
      {
        type: "ol",
        items: [
          "One offer for one audience, explained on the first screen.",
          "One action per page: buy, book or apply.",
          "Proof placed where the buyer hesitates.",
          "Follow-up within seconds by text and email, built as [email follow up automation](/follow-up-automation).",
          "Tracking on every step, so the weakest step gets fixed first.",
        ],
      },
      {
        type: "p",
        text: "If you want one of these built for your offer, see our [sales funnel agency](/sales-funnel-agency) page for prices and process.",
      },
    ],
    faq: [
      {
        q: "What are good sales funnel ideas?",
        a: "Match the funnel to how you sell: a low ticket funnel for a cheap product, a VSL and booked call for a high-ticket offer, a quote form with fast text follow-up for a local service, and a webinar for education. Each idea in this guide comes with a real client result.",
      },
      {
        q: "What is an example of a sales funnel?",
        a: "A low ticket funnel is a common example: an ad leads to a short sales page, then a checkout with an order bump, an upsell and automated email follow-up. One we built sold 13,630 times.",
      },
      {
        q: "What are the main types of sales funnels?",
        a: "Low ticket, VSL, webinar, application, lead generation, quote and consult funnels. The right type depends on your price point and how much trust the buyer needs before acting.",
      },
      {
        q: "Which sales funnel is best for service businesses?",
        a: "Local service businesses usually do best with a lead generation or quote funnel and instant follow-up. High-ticket services usually need a VSL or application funnel that ends in a booked call.",
      },
      {
        q: "How many steps should a sales funnel have?",
        a: "As few as the buyer needs. Most working funnels have three to five steps: the ad, the page, the action, the confirmation and the follow-up.",
      },
      {
        q: "How much does it cost to build a sales funnel?",
        a: "Our published funnel packages are $1,497 for Design Only, $2,497 for Design + Copy Build and $4,997 for the Full AC Funnel Suite. Ad spend and software are paid separately.",
      },
    ],
    cta: { label: "See our sales funnel agency", href: "/sales-funnel-agency" },
  },
  {
    slug: "chiropractic-marketing-ideas",
    title: "Chiropractic Marketing Ideas: 10 Ways to Get New Patients",
    metaTitle: "Chiropractic Marketing Ideas: 10 Ways to Get New Patients",
    metaDescription:
      "Ten chiropractic marketing ideas that bring new patients: prepaid first visits, local Facebook ads, reviews, reminders and more, with one real result.",
    primaryKeyword: "chiropractic marketing ideas",
    published: "2026-11-25",
    readMinutes: 7,
    summary:
      "The chiropractic marketing ideas that work best combine a clear new-patient offer, local ads aimed at real pain points, a strong Google Business Profile and fast follow-up. A prepaid first visit is the strongest single idea we have tested: one US clinic sold 44 prepaid consults in six days with it.",
    blocks: [
      { type: "h2", text: "10 chiropractic marketing ideas" },
      {
        type: "ol",
        items: [
          "Offer a prepaid or low-cost first visit instead of a free exam.",
          "Run local Facebook and Instagram ads about back pain, neck pain and sciatica.",
          "Keep your Google Business Profile complete, with photos and fresh reviews.",
          "Ask every happy patient for a review at the right moment.",
          "Use a short video from the doctor in your ads and on the booking page.",
          "Send reminder texts and emails before every first visit.",
          "Reply to every new inquiry within minutes, and text back missed calls.",
          "Build a simple booking page with one offer and one action.",
          "Track cost per booked and attended consult, not just cost per lead.",
          "Follow up with people who booked but did not attend.",
        ],
      },
      { type: "h2", text: "1. A prepaid first visit instead of a free exam" },
      {
        type: "p",
        text: "Free exams fill the calendar with people who never arrive. A small prepaid offer filters for intent and pays for the ads. One US clinic used a low-cost prepaid first visit, local Meta Ads and a pay-and-book page with reminders, and sold 44 prepaid consults worth $6,153 on $1,714 of ad spend in six days. The receipt is on our [chiropractic marketing](/lead-generation/chiropractic) page.",
      },
      { type: "h2", text: "2. Local Facebook and Instagram ads" },
      {
        type: "p",
        text: "Facebook and Instagram let you reach adults in your service radius and speak to specific problems. Ads about one condition, such as sciatica or neck pain from desk work, usually outperform general wellness messages. Keep the claims modest: Meta does not allow ads that imply a person has a medical condition.",
      },
      { type: "h2", text: "3 and 4. Google Business Profile and reviews" },
      {
        type: "p",
        text: "Many new patients search on Google Maps first. A complete profile with your hours, services, photos and recent reviews helps you show up and helps people choose you. Ask for a review after a visit where the patient tells you they feel better, and make it easy with a direct link.",
      },
      { type: "h2", text: "5. A short video from the doctor" },
      {
        type: "p",
        text: "People choose a chiropractor they trust. A one-minute video where the doctor explains who they help and what the first visit includes can be used in ads and on the booking page.",
      },
      { type: "h2", text: "6 and 7. Reminders and fast replies" },
      {
        type: "p",
        text: "Booked patients forget. Confirmation and reminder texts reduce no-shows. Speed matters before the booking too: an inquiry that waits hours often books somewhere else. [Missed call text back](/services/missed-call-text-back) sends a text within seconds when the front desk cannot answer, and our [speed to lead](/blog/speed-to-lead) guide explains why response time matters.",
      },
      { type: "h2", text: "8. A simple booking page" },
      {
        type: "p",
        text: "Send ad traffic to a page with one offer and one action, not to your homepage. Show what the first visit includes, the price, where you are and a calendar. Our [landing page design](/services/landing-page-design) service builds these pages for paid traffic.",
      },
      { type: "h2", text: "9 and 10. Measure attended consults and follow up" },
      {
        type: "p",
        text: "Cost per lead can look good while the schedule stays empty. Track cost per booked consult and per attended consult, then follow up with every no-show by text the same day. These two habits usually decide whether marketing pays for itself.",
      },
      {
        type: "table",
        columns: ["Idea", "Main benefit", "Effort"],
        rows: [
          ["Prepaid first visit", "Fewer no-shows, ads pay for themselves", "Low"],
          ["Local Facebook ads", "New patients in your radius", "Medium"],
          ["Google Business Profile and reviews", "More calls from Maps searches", "Low"],
          ["Doctor video", "Trust before the first visit", "Low"],
          ["Reminders and fast replies", "More booked patients show up", "Low once automated"],
          ["Simple booking page", "Higher conversion from ads", "Medium"],
          ["Tracking attended consults", "Know which ads bring patients", "Low"],
        ],
      },
    ],
    faq: [
      {
        q: "What is the best marketing for chiropractors?",
        a: "A strong Google Business Profile with reviews, plus local Facebook and Instagram ads with a prepaid or low-cost first-visit offer and fast follow-up, usually brings the steadiest flow of new patients.",
      },
      {
        q: "How can a chiropractor get more patients fast?",
        a: "Run a local ad with a clear prepaid first-visit offer, send it to a simple booking page and answer every inquiry within minutes. One clinic sold 44 prepaid consults in six days this way.",
      },
      {
        q: "Do Facebook ads work for chiropractors?",
        a: "Yes, when the offer is specific and the follow-up is fast. Keep ad claims modest, because Meta does not allow ads that imply a person has a medical condition.",
      },
      {
        q: "Should a chiropractor offer a free first visit?",
        a: "We usually recommend a small paid offer instead. People who pay up front are more likely to attend, and the revenue helps cover the ad spend.",
      },
      {
        q: "How do chiropractors reduce no-shows?",
        a: "Prepaid bookings, confirmation and reminder texts, and a same-day follow-up for anyone who misses the appointment.",
      },
    ],
    cta: { label: "See chiropractic marketing", href: "/lead-generation/chiropractic" },
  },
  {
    slug: "how-much-does-a-sales-funnel-cost",
    title: "How Much Does a Sales Funnel Cost? Prices and What You Get",
    metaTitle: "How Much Does a Funnel Cost? $1,497 to $4,997 With Prices",
    metaDescription:
      "What a sales funnel costs to build: published package prices from $1,497 to $4,997, what each includes, what changes the price and the costs to plan.",
    primaryKeyword: "how much does a sales funnel cost",
    published: "2026-11-26",
    updated: "2027-01-01",
    readMinutes: 6,
    summary:
      "A done-for-you sales funnel from our team costs $1,497 for design only, $2,497 for design plus copy and $4,997 for the full build with integrations, follow-up emails and 30 days of support. Ad spend and software are paid separately. The price depends mostly on the number of pages, who writes the copy and how much automation is connected.",
    blocks: [
      { type: "h2", text: "Sales funnel prices at a glance" },
      {
        type: "table",
        columns: ["Package", "Price", "Best for"],
        rows: [
          ["Design Only", "$1,497", "You have copy and a builder, you need strategy and design"],
          ["Design + Copy Build", "$2,497", "You need launch-ready pages and copy written for your offer"],
          ["Full AC Funnel Suite", "$4,997", "You want the whole funnel built, connected and supported after launch"],
        ],
      },
      {
        type: "p",
        text: "These are the published prices on our [sales funnel agency](/sales-funnel-agency) page. Ad spend and software subscriptions are paid directly to the platforms, so you keep ownership of the accounts.",
      },
      { type: "h2", text: "What is included at each price" },
      {
        type: "ul",
        items: [
          "Design Only: market research and offer positioning, funnel strategy and structure, conversion design, custom graphics and mobile layouts.",
          "Design + Copy Build: everything above, plus the sales page and long-form copy, checkout and order bump copy, upsell and VSL copy, booking page and a [thank-you page](/blog/thank-you-page) with a show-up script.",
          "Full AC Funnel Suite: everything above, plus full tech setup and integrations, membership area setup, follow-up email sequences and 30 days of post-launch support.",
        ],
      },
      { type: "h2", text: "What changes the cost of a sales funnel" },
      {
        type: "ol",
        items: [
          "Number of pages: a single landing page costs less than a funnel with checkout, upsells and booking.",
          "Copy: writing a sales page and VSL script for your offer is a large part of the work.",
          "Integrations: checkout, calendar, CRM, email and SMS all need connecting and testing.",
          "Follow-up: email and text sequences, reminders and [missed call text back](/services/missed-call-text-back) add setup time.",
          "Traffic: running the ads that feed the funnel is usually priced separately, because it depends on your market and budget.",
        ],
      },
      { type: "h2", text: "Costs to plan besides the build" },
      {
        type: "ul",
        items: [
          "Funnel builder or CRM software, such as GoHighLevel or ClickFunnels, paid monthly to the provider. See [ClickFunnels pricing](/blog/clickfunnels-pricing) for current plan costs.",
          "Ad spend, paid to Meta or Google.",
          "Checkout software if you sell online. See [SamCart vs ThriveCart](/blog/samcart-vs-thrivecart) for two options and their prices.",
          "Text messaging fees and [A2P 10DLC registration](/blog/a2p-10dlc-registration) if you text leads in the US.",
          "Your team's time to answer leads and run sales calls.",
        ],
      },
      { type: "h2", text: "Example: what a funnel costs in the first year" },
      {
        type: "p",
        text: "The build is paid once, the software every month. Using our published packages and software prices checked on 11 December 2026, the first year looks like this before ad spend:",
      },
      {
        type: "table",
        columns: ["Setup", "Build", "Software for 12 months", "First-year total"],
        rows: [
          ["Build it yourself on ClickFunnels Launch, monthly billing", "$0 plus your time", "$1,164", "$1,164"],
          ["Design + Copy Build on ClickFunnels Launch, annual billing", "$2,497", "$972", "$3,469"],
          ["Full AC Funnel Suite on GoHighLevel Starter", "$4,997", "$1,164", "$6,161"],
        ],
      },
      {
        type: "p",
        text: "Ad spend, payment fees and text messaging fees come on top in every case. From the second year, only the software and ads remain.",
      },
      { type: "h2", text: "Is a sales funnel worth the cost?" },
      {
        type: "p",
        text: "It is worth it when the offer is proven and the funnel is measured. One [done-for-you sales funnel](/services/done-for-you-sales-funnels) we built sold 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend ([case study](/cases/coaching-lto)). Results depend on the offer, the market and the traffic, so judge any funnel on cost per lead, per booked call and per sale. More answers on prices and process are in our [FAQ](/faq) and the other [funnel guides](/blog).",
      },
      {
        type: "p",
        text: "Not sure whether to build it yourself? Compare the options in [funnel builder vs funnel agency](/blog/funnel-builder-vs-agency), or see [sales funnel examples](/blog/sales-funnel-examples).",
      },
    ],
    faq: [
      {
        q: "How much does a sales funnel cost?",
        a: "Our published packages are $1,497 for Design Only, $2,497 for Design + Copy Build and $4,997 for the Full AC Funnel Suite. Ad spend and software are paid separately.",
      },
      {
        q: "How much does a funnel cost per month?",
        a: "The build is a one-time price. Every month you pay for funnel or CRM software such as GoHighLevel or ClickFunnels, your ad spend to Meta or Google, and text messaging fees if you text leads. Those are paid to the platforms directly, not to us.",
      },
      {
        q: "How much does it cost to build a sales funnel yourself?",
        a: "Building it yourself costs the software subscription plus your time to plan, write, design, connect and test every step. The time is usually the larger cost.",
      },
      {
        q: "How much does a funnel cost in the first year?",
        a: "Before ad spend, from $1,164 for software alone if you build it yourself on ClickFunnels Launch, to $3,469 for our Design + Copy Build with a year of ClickFunnels Launch, or $6,161 for the Full AC Funnel Suite with a year of GoHighLevel Starter.",
      },
      {
        q: "Why do sales funnel prices vary so much?",
        a: "Prices depend on the number of pages, whether copy is included, how many tools are connected, how much follow-up is built and whether ads are managed.",
      },
      {
        q: "How long does it take to build a sales funnel?",
        a: "A focused funnel usually launches in about two to four weeks, depending on the offer, the number of pages and the automation needed.",
      },
      {
        q: "Are ad spend and software included in the price?",
        a: "No. Ad spend and software subscriptions are paid directly to the platforms, so the accounts and data stay in your name.",
      },
    ],
    service: {
      heading: "Want a price for your funnel?",
      text: "Our done-for-you funnel packages are published: $1,497 for design only, $2,497 for design plus copy and $4,997 for the full build with integrations, follow-up emails and 30 days of support.",
      proof: ["One done-for-you funnel sold 13,630 times", "Focused funnels launch in about 2 to 4 weeks", "Ad spend and software are paid separately"],
      href: "/services/done-for-you-sales-funnels",
      label: "See done-for-you sales funnels",
    },
    cta: { label: "See the sales funnel agency page", href: "/sales-funnel-agency" },
  },
  {
    slug: "hvac-marketing-ideas",
    title: "HVAC Marketing Ideas: 10 Ways to Get More Customers and Calls",
    metaTitle: "HVAC Marketing Ideas: 10 Ways to Get More Customers",
    metaDescription:
      "Ten HVAC marketing ideas that bring calls and install jobs: seasonal offers, Facebook ads, financing, reviews, missed call text back and more.",
    primaryKeyword: "hvac marketing ideas",
    published: "2026-11-26",
    updated: "2026-12-31",
    readMinutes: 7,
    summary:
      "The HVAC marketing ideas that work best combine a clear seasonal or replacement offer, local Facebook and Google visibility, financing for big installs, strong reviews and instant follow-up so no call is lost. Plan campaigns before the first heat wave or cold snap, not during it.",
    blocks: [
      { type: "h2", text: "10 HVAC marketing ideas" },
      {
        type: "ol",
        items: [
          "Run seasonal tune-up offers before summer and winter.",
          "Promote replacement offers for systems older than 12 years.",
          "Lead with financing for high-ticket installs.",
          "Run local Facebook ads with a short qualifying form.",
          "Keep your Google Business Profile complete, with photos and fresh reviews.",
          "Ask every happy customer for a review on the day of the job.",
          "Share before and after videos from real installs.",
          "Turn on missed call text back so no emergency call is lost.",
          "Answer every web lead within minutes with an automatic text.",
          "Track cost per booked estimate and per installed system, not just cost per lead. Our guide on [home improvement leads](/blog/how-to-get-home-improvement-leads) shows the same approach for remodelers.",
        ],
      },
      { type: "h2", text: "1 and 2. Seasonal and replacement offers" },
      {
        type: "p",
        text: "Demand jumps in the first heat wave and the first cold snap. Campaigns, landing pages and follow-up should be live before then, so you are not paying peak prices while still setting up. Replacement offers aimed at older systems bring higher-value jobs than small repairs.",
      },
      { type: "h2", text: "3. Financing for big installs" },
      {
        type: "p",
        text: "A new system is a large purchase. Showing a monthly payment option in the ad and on the page removes the first objection and brings in homeowners who would otherwise wait.",
      },
      { type: "h2", text: "4. Local Facebook ads with a qualifying form" },
      {
        type: "p",
        text: "Facebook ads reach homeowners in your service area before they search. A short form that asks system age, the problem and the timeline separates replacements from small repairs. Our home-service funnels built this way brought 211 leads in 7 days at $11.27 each for a Florida home-services company. We have not published an HVAC-only result yet. See [HVAC lead generation](/lead-generation/hvac).",
      },
      { type: "h2", text: "5 and 6. Google Business Profile and reviews" },
      {
        type: "p",
        text: "Many homeowners call the first well-reviewed company on Google Maps. Keep your hours, service area, photos and services complete, and ask for a review right after a job goes well, with a direct link.",
      },
      { type: "h2", text: "7. Before and after videos" },
      {
        type: "p",
        text: "Short videos of real installs show the quality of your work better than stock photos. Use them in ads, on your landing page and on your Google profile.",
      },
      { type: "h2", text: "8 and 9. Missed call text back and instant replies" },
      {
        type: "p",
        text: "Emergency callers rarely leave a voicemail; they call the next company. [Missed call text back](/services/missed-call-text-back) sends a text within seconds, and an automatic reply to every web form keeps the lead warm until your team calls. Our [speed to lead](/blog/speed-to-lead) guide explains why the first minutes matter.",
      },
      { type: "h2", text: "HVAC promotion ideas that work, and sales gimmicks to skip" },
      {
        type: "p",
        text: "Promotions work when they give a homeowner a real reason to call now. Gimmicks that hide the price or pressure people on the phone bring calls that do not book, and reviews that hurt you later.",
      },
      {
        type: "table",
        columns: ["Works", "Skip"],
        rows: [
          ["A tune-up price before the season starts", "\"Free\" inspections that turn into a hard sell"],
          ["Monthly financing shown next to the install price", "Prices that only appear after the visit"],
          ["A maintenance plan with priority booking", "Fake countdown timers on the website"],
          ["A referral reward for past customers", "Discounts so deep every job loses money"],
        ],
      },
      {
        type: "p",
        text: "The question behind most of these searches is how to get more customers for an HVAC business. Pair one clear promotion with fast follow-up and a booking step, as in our [HVAC lead generation](/lead-generation/hvac) system.",
      },
      { type: "h2", text: "HVAC advertising ideas by channel" },
      {
        type: "table",
        columns: ["Channel", "Ad idea", "What to send people to"],
        rows: [
          ["Google search", "Emergency repair and replacement ads for your service area", "A call button and a short booking form"],
          ["Facebook and Instagram", "A seasonal tune-up price or a replacement offer with monthly financing", "A form that asks system age, problem and postcode"],
          ["Google Business Profile", "Weekly posts with recent jobs, photos and the current offer", "Call and booking links on the profile"],
          ["Email and text to past customers", "A reminder before each season and a maintenance plan offer", "Online booking"],
          ["Retargeting", "Reviews and before and after videos for people who visited but did not book", "The same offer page"],
        ],
      },
      { type: "h2", text: "A year-round HVAC marketing campaign plan" },
      {
        type: "ul",
        items: [
          "Late winter: heating repair ads, then air conditioning tune-up offers four to six weeks before the heat arrives.",
          "Summer: emergency cooling repair ads and replacement offers with financing.",
          "Autumn: furnace tune-ups and heating system checks before the first cold week.",
          "Winter: no-heat emergency ads, plus maintenance plan sign-ups for next year.",
          "All year: review requests after every job, and missed call text back on every line.",
        ],
      },
            { type: "h2", text: "10. Measure booked estimates and installs" },
      {
        type: "p",
        text: "Cheap leads that never book cost more than expensive leads that do. Track cost per booked estimate and per installed system for each campaign, and move budget to what produces installs.",
      },
      {
        type: "table",
        columns: ["Idea", "Main benefit", "When to start"],
        rows: [
          ["Seasonal tune-up offers", "Fills the schedule before peak", "Four to six weeks before the season"],
          ["Replacement offers", "Higher-value jobs", "Year round"],
          ["Financing message", "More homeowners say yes to big installs", "Year round"],
          ["Facebook ads with a form", "Reaches homeowners before they search", "Before the season"],
          ["Google profile and reviews", "More calls from Maps", "Now, ongoing"],
          ["Missed call text back", "No lost emergency calls", "Now"],
        ],
      },
    ],
    faq: [
      {
        q: "What is the best marketing for HVAC companies?",
        a: "A strong Google Business Profile with reviews, local Facebook or Google ads with a seasonal or replacement offer, and instant follow-up on every call and form usually bring the most booked jobs.",
      },
      {
        q: "How do HVAC companies get more leads in the off season?",
        a: "Promote maintenance plans, replacement offers for older systems and financing for installs, and follow up with past customers before the next season starts.",
      },
      {
        q: "Do Facebook ads work for HVAC companies?",
        a: "Yes, when the ad has a clear offer and the form qualifies system age, homeownership and timeline. Facebook works well for replacement and tune-up offers.",
      },
      {
        q: "How can HVAC companies stop losing calls?",
        a: "Use missed call text back so every unanswered call gets a text within seconds, and answer web leads automatically with a text and booking link.",
      },
      {
        q: "When should HVAC companies start seasonal marketing?",
        a: "Before demand peaks. Campaigns, pages and follow-up should be live before the first heat wave or cold snap in your area.",
      },
    ],
    service: {
      heading: "Want more HVAC calls without doing it yourself?",
      text: "We run local ads in your own account, build a short qualifying form and send every lead an instant text, so homeowners book before they call the next company.",
      proof: ["Home-service receipts from $11.27 per lead", "Missed call text back included", "Every booked estimate tracked"],
      href: "/lead-generation/hvac",
      label: "See HVAC lead generation",
    },
    cta: { label: "See HVAC lead generation", href: "/lead-generation/hvac" },
  },
  {
    slug: "cost-per-lead-by-industry",
    title: "Cost Per Lead by Industry: Real Meta Ads Numbers From 15 Campaigns",
    metaTitle: "Cost Per Lead by Industry: 15 Real Meta Ads Campaigns",
    metaDescription:
      "Real cost per lead from 15 Meta Ads campaigns in our client accounts: webinars from $4.34, mortgage from $8.06, home services $11.27, solar $14.71.",
    primaryKeyword: "cost per lead by industry",
    published: "2026-11-29",
    updated: "2026-12-24",
    readMinutes: 7,
    summary:
      "Across 15 Meta Ads campaigns in our client accounts, cost per lead ranged from $4.34 for paid webinar registrations to $26.93 for personal injury leads, with a median around $13.50. Webinars and mortgage were cheapest; legal leads were the most expensive. These are real receipts, not industry averages.",
    blocks: [
      { type: "h2", text: "How much does a lead cost in each industry?" },
      {
        type: "p",
        text: "In the 15 Meta Ads campaigns in our client accounts, cost per lead ran from $4.34 to $26.93. Webinars cost $4.34 to $5.27, mortgage $8.06 to $15.26, home services $11.27 to $13.37, solar $14.71 and finance $14.67 to $18.92. Personal injury leads cost the most. These are our own campaigns, not industry-wide averages.",
      },
      { type: "h2", text: "Cost per lead by industry: the table" },
      {
        type: "p",
        text: "Every row below comes from a dated ad-account screenshot published on our [work proof page](/work-proof). Cost per lead is ad spend divided by leads, as shown in the account.",
      },
      {
        type: "table",
        columns: ["Industry or campaign", "Cost per lead", "Leads", "Ad spend"],
        rows: [
          ["Paid webinar ($5 ticket)", "$4.34", "800", "$3,472"],
          ["Webinar funnel", "$4.57", "835", "$3,812"],
          ["Wedding photography", "$4.79", "580", "$2,776"],
          ["Webinar scaling", "$5.27", "680", "$3,584"],
          ["Mortgage (US, enterprise)", "$8.06", "10,172", "$81.9K"],
          ["Home services (Florida)", "$11.27", "211", "$2,377"],
          ["Lead gen campaign (form leads)", "$12.57", "201", "$2,527"],
          ["Pressure washing", "$13.37", "167", "$2,232"],
          ["Mortgage (pay-per-lead agency)", "$15.26", "117", "$1,785"],
          ["Mortgage (Australia)", "$14.58", "154", "$2,245"],
          ["Wealth management (phone-verified)", "$14.67", "1,308", "$19,190"],
          ["Solar homeowners", "$14.71", "300", "about $4.4K"],
          ["Personal injury", "$18.69", "203", "$3,793"],
          ["Finance and wealth", "$18.92", "233", "$4.4K"],
          ["Personal injury (Texas)", "$26.93", "530", "about $14.3K"],
        ],
      },
      { type: "h2", text: "What drives the difference in cost per lead?" },
      {
        type: "ol",
        items: [
          "Commitment asked: a free webinar registration is cheaper than a phone-verified financial lead.",
          "Competition: legal and finance advertisers bid for the same people, which raises costs.",
          "Offer: a clear, specific offer lowers cost per lead in every industry.",
          "Form length: more qualifying questions raise cost per lead but improve lead quality.",
          "Audience size: national offers usually cost less per lead than a small local service area.",
        ],
      },
      { type: "h2", text: "Is a cheap lead a good lead?" },
      {
        type: "p",
        text: "Not always. A $4 webinar registration and a $27 legal inquiry are different things. Judge every campaign on cost per booked appointment and cost per sale, not cost per lead alone. For example, a chiropractic clinic paid $38.96 per prepaid consult, far more than a typical lead, yet the consults returned $6,153 on $1,714 of ad spend ([chiropractic marketing](/lead-generation/chiropractic)).",
      },
      { type: "h2", text: "How to lower your cost per lead" },
      {
        type: "ol",
        items: [
          "Test several ad angles and keep the cheapest that still brings qualified leads.",
          "Send ads to a focused [landing page](/services/landing-page-design) with one offer, not a homepage.",
          "Use a short form first, then qualify with follow-up questions.",
          "Pass real lead quality back to Meta with the conversions API.",
          "Reply to every lead within minutes so more leads turn into appointments, which lowers cost per appointment.",
        ],
      },
      {
        type: "p",
        text: "Want these numbers for your business? See our [lead generation funnels](/lead-generation) by industry, or how a [lead generation funnel](/blog/what-is-a-lead-generation-funnel) works.",
      },
    ],
    faq: [
      {
        q: "What is a good cost per lead on Facebook ads?",
        a: "It depends on the industry. In our client accounts, cost per lead ranged from $4.34 for webinar registrations to $26.93 for personal injury leads, with a median around $13.50.",
      },
      {
        q: "What is the average cost per lead by industry?",
        a: "In our 15 published Meta Ads campaigns: webinars $4.34 to $5.27, mortgage $8.06 to $15.26, home services $11.27 to $13.37, solar $14.71, finance $14.67 to $18.92 and personal injury $18.69 to $26.93. They are our campaigns, not averages for every business in each industry.",
      },
      {
        q: "Which industry has the cheapest leads?",
        a: "In our published receipts, webinar registrations were cheapest at $4.34 to $5.27 per lead, followed by mortgage at $8.06 per lead for a large account.",
      },
      {
        q: "Which industry has the most expensive leads?",
        a: "Legal leads were the most expensive in our receipts, at $18.69 to $26.93 per personal injury lead, because many firms compete for the same people.",
      },
      {
        q: "How do you calculate cost per lead?",
        a: "Divide your total ad spend by the number of leads. For example, $2,232 of ad spend that produced 167 leads is $13.37 per lead.",
      },
      {
        q: "Are these numbers industry averages?",
        a: "No. They are real campaigns from our client accounts, each with a dated screenshot on our work proof page. Your results depend on your offer, market and budget.",
      },
    ],
    cta: { label: "See lead generation funnels by industry", href: "/lead-generation" },
  },
  {
    slug: "how-to-create-a-lead-generation-funnel",
    title: "How to Create a Sales Funnel That Generates Leads: 7 Steps",
    metaTitle: "How to Create a Sales Funnel for Leads in 7 Steps",
    metaDescription:
      "How to create a sales funnel that generates leads, step by step: pick the offer, build the page, write the form, set up instant follow-up and track every step.",
    primaryKeyword: "how to create a sales funnel",
    published: "2026-11-29",
    updated: "2026-12-20",
    readMinutes: 7,
    summary:
      "To create a lead generation funnel, choose one audience and one offer, build a landing page that explains it in one screen, add a short form, send an instant text and email to every new lead, let them book a call, then drive traffic and fix the step where most people drop off.",
    blocks: [
      { type: "h2", text: "The 7 steps to create a lead generation funnel" },
      {
        type: "ol",
        items: [
          "Pick one audience and one offer, such as a free estimate, a consultation or a prepaid first visit.",
          "Write an ad that makes one clear promise to that audience.",
          "Build a landing page that keeps the promise on the first screen, with proof and one call to action.",
          "Add a short form that asks only what your team needs to follow up.",
          "Send an instant text and email to every new lead, with a booking link.",
          "Add reminders before booked calls and a follow-up for no-shows.",
          "Track cost per lead, booked call and sale, and fix the weakest step first.",
        ],
      },
      { type: "h2", text: "Step 1: choose one audience and one offer" },
      {
        type: "p",
        text: "The offer decides whether the funnel works. It should be specific and easy to say yes to: a free inspection, a quote, a consultation or a small paid first step. A chiropractic clinic that offered a low-cost prepaid first visit instead of a free exam sold 44 prepaid consults in six days ([see the receipt](/lead-generation/chiropractic)).",
      },
      { type: "h2", text: "Steps 2 and 3: the ad and the landing page" },
      {
        type: "p",
        text: "The ad and the page must say the same thing. Send paid traffic to a page with one offer and one action, not to your homepage. The page needs a clear headline, a few lines on the benefit, proof where people hesitate and one button. Our [landing page design](/services/landing-page-design) work includes a registration page that converted 27.01% of 5,610 visitors.",
      },
      { type: "h2", text: "Step 4: the form" },
      {
        type: "p",
        text: "Short forms bring more leads; longer forms bring better leads. Start short, such as name, email, phone and one qualifying question, then ask more in the follow-up. For home services, asking for the job type and a photo saves your team a call.",
      },
      { type: "h2", text: "Steps 5 and 6: instant follow-up and reminders" },
      {
        type: "p",
        text: "Leads go cold within minutes. Send a text and email the moment a form comes in, include a booking link, and turn on [missed call text back](/services/missed-call-text-back) for callers. Reminders before every booked call cut no-shows. Our [speed to lead](/blog/speed-to-lead) guide explains why the first minutes matter.",
      },
      { type: "h2", text: "Step 7: track and improve" },
      {
        type: "table",
        columns: ["Step", "Metric", "If it is weak"],
        rows: [
          ["Ad", "Click-through rate and cost per click", "Test new angles and creative"],
          ["Landing page", "Opt-in rate", "Sharpen the headline and the offer"],
          ["Form", "Cost per lead", "Shorten the form or test the offer"],
          ["Follow-up", "Booked call rate", "Reply faster, add a booking link"],
          ["Sales", "Close rate", "Qualify better before the call"],
        ],
      },
      {
        type: "p",
        text: "Built this way, one mortgage funnel brought 10,172 leads in a month at $8.06 each. See real [cost per lead by industry](/blog/cost-per-lead-by-industry), the [lead generation funnel](/blog/what-is-a-lead-generation-funnel) basics, or have one built for your industry on our [lead generation](/lead-generation) page.",
      },
    ],
    faq: [
      {
        q: "How do I create a lead generation funnel?",
        a: "Choose one audience and one offer, build a focused landing page with a short form, send an instant text and email to every lead, let them book a call, then drive traffic and fix the weakest step.",
      },
      {
        q: "What do I need to build a lead generation funnel?",
        a: "An offer, an ad account, a landing page builder, a form, a CRM that can send texts and emails, a booking calendar and tracking on every step.",
      },
      {
        q: "How long does it take to build a lead generation funnel?",
        a: "A focused funnel usually launches in about two to four weeks, depending on the offer, the number of pages and how much follow-up is connected.",
      },
      {
        q: "What is the most important part of a lead generation funnel?",
        a: "The offer and the speed of follow-up. A clear offer gets the lead, and a reply within minutes turns the lead into a booked call.",
      },
      {
        q: "Can I build a lead generation funnel in GoHighLevel?",
        a: "Yes. GoHighLevel includes funnels, forms, a CRM, SMS and email workflows, calendars and missed call text back, so the whole funnel can run in one account.",
      },
    ],
    cta: { label: "Get a lead generation funnel built", href: "/lead-generation" },
  },
  {
    slug: "how-to-get-home-improvement-leads",
    title: "How to Get Home Improvement Leads: 8 Ways That Book Estimates",
    metaTitle: "How to Get Home Improvement Leads: 8 Proven Ways",
    metaDescription:
      "How to get home improvement leads that book estimates: project ads, quote funnels, fast follow-up and exclusive leads. Real cost: $11.27 each.",
    primaryKeyword: "home improvement leads",
    published: "2026-11-30",
    updated: "2026-12-24",
    readMinutes: 7,
    summary:
      "The most reliable way to get home improvement leads is to run project-specific ads in your own ad account, send them to a short quote form that asks for the job type and photos, and text every lead within minutes. A Florida home-services company using this system got 211 leads in 7 days at $11.27 each.",
    blocks: [
      { type: "h2", text: "8 ways to get home improvement leads" },
      {
        type: "ol",
        items: [
          "Run project-specific Facebook and Instagram ads, one campaign per job type.",
          "Send ads to a quote funnel, not your homepage.",
          "Ask for the job type, the timeline and photos in the form.",
          "Text and email every lead within minutes, with a link to book the estimate.",
          "Turn on missed call text back so no caller is lost.",
          "Keep your Google Business Profile complete and collect reviews after every job.",
          "Show before and after photos from real projects in ads and on the page.",
          "Track cost per booked estimate and per signed job, not only cost per lead.",
        ],
      },
      { type: "h2", text: "Should you buy home improvement leads?" },
      {
        type: "p",
        text: "Buying home improvement leads works for filling gaps quickly, but shared leads are often sold to several contractors, so you race them to the homeowner. Your own lead system costs what your ads cost, keeps the data in your accounts and gives every lead only to you. Our Florida receipt came to $11.27 per lead.",
      },
      { type: "h2", text: "Shared leads vs your own lead system" },
      {
        type: "table",
        columns: ["", "Shared lead services", "Your own lead system"],
        rows: [
          ["Who gets the lead", "Often several contractors", "Only you"],
          ["Speed to the homeowner", "A race with other companies", "You reply first"],
          ["Cost per lead", "Fixed price per lead", "Depends on your ads; $11.27 in our Florida receipt"],
          ["Data and ad history", "Kept by the vendor", "Stays in your accounts"],
          ["Best for", "Filling gaps quickly", "Steady, scalable estimates"],
        ],
      },
      { type: "h2", text: "What ads work for home improvement leads?" },
      {
        type: "p",
        text: "Ads that name one project and one area work best: a kitchen remodel, a bathroom, a deck, gutters or exterior painting. Use photos of your own finished work, a short caption with the benefit and a clear next step such as a free estimate. Separate campaigns per project let you see which jobs bring the cheapest booked estimates.",
      },
      { type: "h2", text: "Why a quote funnel beats your homepage" },
      {
        type: "p",
        text: "A homepage has ten links and no single action. A quote funnel asks a few questions, collects photos and books the estimate, so your team knows the job before the first call. This is the core of our [home improvement lead generation](/lead-generation/home-improvement) system, and the steps are in our guide on [how to create a lead generation funnel](/blog/how-to-create-a-lead-generation-funnel).",
      },
      { type: "h2", text: "How fast should you call a home improvement lead?" },
      {
        type: "p",
        text: "Within minutes. Homeowners often ask several contractors for quotes, and the first to respond usually gets the visit. Send an automatic text the moment the form comes in, then call. [Missed call text back](/services/missed-call-text-back) covers calls your team cannot answer while on a job.",
      },
      { type: "h2", text: "How much do home improvement leads cost?" },
      {
        type: "p",
        text: "In our published receipt, a Florida home-services company paid $11.27 per lead: 211 website leads on $2,377.62 of ad spend between May 9 and 15, 2026. Your cost depends on the project, the area and the offer. Compare it with other industries in our [cost per lead by industry](/blog/cost-per-lead-by-industry) table.",
      },
    ],
    faq: [
      {
        q: "How do I get home improvement leads?",
        a: "Run project-specific ads in your own ad account, send them to a short quote form that asks for the job type and photos, and text every lead within minutes with a link to book the estimate.",
      },
      {
        q: "Should I buy home improvement leads?",
        a: "Buy shared leads only to fill short gaps. They are often sold to several contractors at once. For steady estimates, run your own ads to a quote form so each lead goes only to you; in our Florida receipt that cost $11.27 per lead.",
      },
      {
        q: "How much do home improvement leads cost?",
        a: "In our published receipt, a Florida home-services company paid $11.27 per lead for 211 leads in 7 days. Costs vary by project, area and offer.",
      },
      {
        q: "Are exclusive home improvement leads better than shared leads?",
        a: "Usually, yes. Exclusive leads go only to you, so you are not racing other contractors on price, and the data and ad history stay in your accounts.",
      },
      {
        q: "What is the best way to follow up with home improvement leads?",
        a: "Send an automatic text and email within minutes with a booking link, call soon after, and use missed call text back for calls you cannot answer.",
      },
      {
        q: "Do Facebook ads work for home improvement contractors?",
        a: "Yes, when the ads show one project with real photos and send people to a short quote form. Separate campaigns per project show which jobs bring the cheapest estimates.",
      },
    ],
    cta: { label: "See home improvement lead generation", href: "/lead-generation/home-improvement" },
  },
  {
    slug: "how-long-does-it-take-to-build-a-sales-funnel",
    title: "How Long Does It Take to Build a Sales Funnel? A Realistic Timeline",
    metaTitle: "How Long Does It Take to Build a Sales Funnel?",
    metaDescription:
      "How long it takes to build a sales funnel, step by step: offer, copy, design, build, follow-up and launch. Most funnels launch in two to four weeks.",
    primaryKeyword: "how long does it take to build a sales funnel",
    published: "2026-11-30",
    readMinutes: 7,
    summary:
      "A focused sales funnel usually takes about two to four weeks to build and launch when a team handles it. The time goes into the offer, the copy, the design, the build and the follow-up. The biggest delay is rarely the pages: it is an unclear offer or slow feedback and approvals.",
    blocks: [
      { type: "h2", text: "Sales funnel timeline at a glance" },
      {
        type: "table",
        columns: ["Stage", "What happens", "What slows it down"],
        rows: [
          ["Offer and plan", "Who it is for, the promise, the steps and the tracking plan", "An offer that is not settled yet"],
          ["Copy", "Headlines, page copy, VSL script, emails and texts", "Slow feedback on drafts"],
          ["Design", "Mobile-first page design in your brand", "Missing logos, photos or proof"],
          ["Build and connect", "Pages, checkout or calendar, CRM, follow-up", "Missing logins to tools"],
          ["Test and launch", "Every form, payment and message tested, then traffic", "A2P 10DLC texting approval"],
        ],
      },
      { type: "p", text: "In our published scope, most focused funnels launch in about two to four weeks, and a full install with traffic and follow-up is usually live on real traffic in three to four weeks." },
      { type: "h2", text: "Who this timeline applies to" },
      {
        type: "p",
        text: "This timeline fits a business with a proven offer that needs one funnel: a VSL, webinar, application, low ticket or lead generation funnel. A brand-new offer with no sales yet usually needs more time on positioning before any page is built. A single landing page is faster than a full funnel with checkout, upsells and booking.",
      },
      { type: "h2", text: "How a sales funnel gets built, step by step" },
      {
        type: "ol",
        items: [
          "Agree the offer, the audience and the one action the funnel must cause.",
          "Map the steps from first click to sale or booked call, and the tracking for each step.",
          "Write the copy for every page, email and text.",
          "Design the pages for mobile first, with proof where buyers hesitate.",
          "Build the pages and connect checkout or calendar, CRM and follow-up.",
          "Test every path, then launch on real traffic and fix the weakest step first.",
        ],
      },
      { type: "h2", text: "What is the fastest way to launch a funnel?" },
      {
        type: "p",
        text: "Decide the offer before the build starts, send your logos, photos and proof on day one, and give the team access to your tools. If you text leads in the US, start [A2P 10DLC registration](/blog/a2p-10dlc-registration) early, because carrier approval can take longer than the build itself.",
      },
      { type: "h2", text: "How much does it cost to build a sales funnel?" },
      {
        type: "p",
        text: "Our published packages are $1,497 for Design Only, $2,497 for Design + Copy Build and $4,997 for the Full AC Funnel Suite. The full breakdown is in our guide on [how much a sales funnel costs](/blog/how-much-does-a-sales-funnel-cost).",
      },
      { type: "h2", text: "DIY vs done-for-you: which is faster?" },
      {
        type: "p",
        text: "Building it yourself can be fast for a simple page, but slower for a full funnel, because you write, design, connect and test everything alone. A [done-for-you sales funnel](/services/done-for-you-sales-funnels) team works on copy, design and build in parallel. Compare both options in [funnel builder vs funnel agency](/blog/funnel-builder-vs-agency).",
      },
      { type: "h2", text: "What happens after launch?" },
      {
        type: "p",
        text: "Launch is the start of the work, not the end. The first weeks show which step leaks: the ad, the page, the form or the follow-up. One coaching funnel we built went on to sell 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend, because each step kept improving ([case study](/cases/coaching-lto)). For a checklist of choosing who builds it, read [how to choose a sales funnel agency](/blog/how-to-choose-a-sales-funnel-agency).",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[VSL funnel vs webinar funnel](/blog/vsl-funnel-vs-webinar-funnel)",
          "[What is a tripwire offer?](/blog/what-is-a-tripwire-offer)",
          "[Lead generation funnel examples](/blog/lead-generation-funnel-examples)",
          "[How to choose a sales funnel agency](/blog/how-to-choose-a-sales-funnel-agency)",
          "[Exclusive vs shared leads](/blog/exclusive-vs-shared-leads)",
          "[About Million Dollar Funnel](/about)",
          "[Sales funnel FAQ](/faq)",
          "[All funnel and lead generation guides](/blog)",
        ],
      },
    ],
    faq: [
      {
        q: "How long does it take to build a sales funnel?",
        a: "A focused sales funnel usually takes about two to four weeks to build and launch when a team handles it. A single landing page is faster, while a full funnel with checkout, upsells, booking, CRM and follow-up takes longer, especially if the offer is not settled yet.",
      },
      {
        q: "What slows down a sales funnel build?",
        a: "The most common delays are an unclear offer, slow feedback on copy, missing logos, photos or proof, missing logins to your tools, and waiting for A2P 10DLC texting approval. Settling the offer and sending assets on day one removes most of these delays.",
      },
      {
        q: "Can a sales funnel be built in one week?",
        a: "A single landing page with a form can sometimes be built in a week if the offer, copy and assets are ready. A complete funnel with copy written from scratch, checkout or booking, CRM, follow-up and testing usually needs two to four weeks to be done properly.",
      },
      {
        q: "How long does it take for a sales funnel to work?",
        a: "Most funnels need a few weeks of real traffic before the numbers are reliable. During that time you watch each step, from the ad to the sale, and fix the step where most people drop off. Results depend on the offer, the market and the traffic you send.",
      },
      {
        q: "Is it faster to build a funnel myself or hire a team?",
        a: "Building it yourself can be quick for a simple page if you already know the software. For a full funnel, a team is usually faster because copy, design and build happen at the same time, and integrations and tracking are connected and tested for you.",
      },
    ],
    cta: { label: "See done-for-you sales funnels", href: "/services/done-for-you-sales-funnels" },
  },
  {
    slug: "how-to-choose-a-sales-funnel-agency",
    title: "How to Choose a Sales Funnel Agency: 8 Questions to Ask",
    metaTitle: "How to Choose a Sales Funnel Agency: 8 Questions",
    metaDescription:
      "How to choose a sales funnel agency: 8 questions to ask about results, ownership, copy, integrations, tracking, pricing and what happens after launch.",
    primaryKeyword: "how to choose a sales funnel agency",
    published: "2026-11-30",
    readMinutes: 7,
    summary:
      "To choose a sales funnel agency, ask for real results from client accounts with dates, confirm the funnel will be built in your own accounts, check that copy, integrations and tracking are included, see published prices, and ask what happens after launch. A good agency improves the funnel after it goes live.",
    blocks: [
      { type: "h2", text: "8 questions to ask a sales funnel agency" },
      {
        type: "ol",
        items: [
          "Can I see real results from client accounts, with dates?",
          "Will the funnel, ad account and CRM be built in my accounts?",
          "Who writes the copy, and is it written for my offer?",
          "What is connected at launch: checkout or calendar, CRM, email and SMS?",
          "How is every step tracked, and who reviews the numbers?",
          "What does it cost, and what is not included?",
          "How long until launch, and what do you need from me?",
          "What happens after launch?",
        ],
      },
      { type: "h2", text: "What good and weak answers look like" },
      {
        type: "table",
        columns: ["Question", "Good answer", "Warning sign"],
        rows: [
          ["Results", "Dated screenshots and case studies", "Only testimonials, no numbers"],
          ["Ownership", "Built in your own accounts", "The agency keeps the funnel and data"],
          ["Copy", "Written for your offer and buyer", "A template with your logo"],
          ["Integrations", "Checkout, CRM and follow-up connected and tested", "You connect them yourself"],
          ["Tracking", "Every step measured, weakest step fixed first", "No reporting after launch"],
          ["Pricing", "Clear packages or a fixed scope", "Price only after a long sales process"],
        ],
      },
      { type: "h2", text: "Who should hire a sales funnel agency?" },
      {
        type: "p",
        text: "An agency makes sense when your offer already sells, your time is better spent selling than building pages, and you want the funnel working within weeks. If your offer is still unproven, or you enjoy building and have the time, [funnel builder software](/blog/funnel-builder-vs-agency) may be the better first step.",
      },
      { type: "h2", text: "How a good agency works with you" },
      {
        type: "ol",
        items: [
          "A short call to understand the offer, the buyer and current results.",
          "A clear scope: funnel type, pages, integrations, timeline and price.",
          "Copy and design drafts you review before the build.",
          "Build, connect and test in your accounts.",
          "Launch on real traffic and a regular review of the numbers.",
        ],
      },
      { type: "h2", text: "How much does a sales funnel agency cost?" },
      {
        type: "p",
        text: "Prices vary widely between agencies. Ours are published: $1,497 for Design Only, $2,497 for Design + Copy Build and $4,997 for the Full AC Funnel Suite, with ad spend and software paid separately. See [how much a sales funnel costs](/blog/how-much-does-a-sales-funnel-cost) for what each includes, and [how long it takes to build a sales funnel](/blog/how-long-does-it-take-to-build-a-sales-funnel) for the timeline.",
      },
      { type: "h2", text: "What proof should an agency show?" },
      {
        type: "p",
        text: "Ask for results tied to a date and a real account. For example, our published results include a coaching funnel that sold 13,630 times at a 3.32 return on ad spend, an offer that reached $1,520,000 in 19 months, and 10,172 mortgage leads in one month at $8.06 each. Every receipt is on our [work proof page](/work-proof). See the full process on our [sales funnel agency](/sales-funnel-agency) page.",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[How long does it take to build a sales funnel?](/blog/how-long-does-it-take-to-build-a-sales-funnel)",
          "[VSL funnel vs webinar funnel](/blog/vsl-funnel-vs-webinar-funnel)",
          "[Exclusive vs shared leads](/blog/exclusive-vs-shared-leads)",
          "[Lead generation funnel examples](/blog/lead-generation-funnel-examples)",
          "[What is a tripwire offer?](/blog/what-is-a-tripwire-offer)",
          "[About Million Dollar Funnel](/about)",
          "[Sales funnel FAQ](/faq)",
          "[All funnel and lead generation guides](/blog)",
        ],
      },
    ],
    faq: [
      {
        q: "How do I choose a sales funnel agency?",
        a: "Ask for real results from client accounts with dates, confirm the funnel is built in your own accounts, check that copy, integrations and tracking are included, compare clear prices, and ask what happens after launch. An agency that cannot answer these clearly is a risk.",
      },
      {
        q: "What should a sales funnel agency include?",
        a: "A full-service agency should include strategy, copy, design, the build, checkout or booking, CRM and email and SMS follow-up, and tracking on every step. Ask whether testing and improvements after launch are included, because that is where most of the results come from.",
      },
      {
        q: "Should I own my sales funnel?",
        a: "Yes. The pages, automations, ad account and CRM data should be in your own accounts, so the funnel keeps working if you stop working with the agency. Ask this before you sign, because some agencies build in their own accounts and keep the data.",
      },
      {
        q: "What are red flags when hiring a funnel agency?",
        a: "Watch for testimonials with no numbers, results without dates, funnels built in the agency's own accounts, templates with your logo instead of copy written for your offer, no tracking after launch, and prices that only appear after a long sales process.",
      },
      {
        q: "Is a funnel agency better than a freelancer?",
        a: "A freelancer can be a good fit for a single page or a clear brief. An agency is usually better for a full funnel, because strategy, copy, design, integrations, follow-up and testing are handled by one team instead of being split between several people.",
      },
    ],
    cta: { label: "See our sales funnel agency", href: "/sales-funnel-agency" },
  },
  {
    slug: "vsl-funnel-vs-webinar-funnel",
    title: "VSL Funnel vs Webinar Funnel: Which Sells Your Offer Better?",
    metaTitle: "VSL Funnel vs Webinar Funnel: Which Should You Use?",
    metaDescription:
      "VSL funnel vs webinar funnel: how each works, costs, show-up rates and which fits your offer, with real results from our client accounts.",
    primaryKeyword: "vsl funnel vs webinar funnel",
    published: "2026-11-30",
    readMinutes: 7,
    summary:
      "A VSL funnel sells with a recorded video people watch any time, so it works around the clock with no show-up problem. A webinar funnel sells through a scheduled or replayed event, which builds more trust but depends on show-up rates. Choose a VSL for simpler offers and a webinar when buyers need more teaching.",
    blocks: [
      { type: "h2", text: "VSL funnel vs webinar funnel at a glance" },
      {
        type: "table",
        columns: ["", "VSL funnel", "Webinar funnel"],
        rows: [
          ["How it sells", "One recorded video sales letter", "A live or replayed teaching session"],
          ["When people watch", "Any time, right after the click", "At a set time, or a replay"],
          ["Main risk", "Viewers leave before the offer", "Registrants do not show up"],
          ["Key numbers", "Watch time, click to the next step", "Registration rate, show-up rate"],
          ["Best for", "Clear offers, cold traffic at scale", "Offers that need teaching and trust"],
          ["Next step", "Application, call or checkout", "Call, application or checkout after the event"],
        ],
      },
      { type: "h2", text: "How does a VSL funnel work?" },
      {
        type: "ol",
        items: [
          "An ad sends people to a page with one video sales letter.",
          "The video explains the problem, the method and the offer.",
          "Interested viewers apply, book a call or buy.",
          "Email and text follow-up brings back people who did not act.",
        ],
      },
      {
        type: "p",
        text: "One offer we worked on reached $1,520,000 in 19 months with a VSL funnel, qualification and automated follow-up ([case study](/cases/1-52m-case-study)). See our [VSL funnel](/services/vsl-funnels) service for how we build them.",
      },
      { type: "h2", text: "How does a webinar funnel work?" },
      {
        type: "ol",
        items: [
          "An ad sends people to a registration page.",
          "Reminder emails and texts bring registrants to the event.",
          "The webinar teaches, builds trust and makes the offer.",
          "A replay and follow-up catch people who missed it.",
        ],
      },
      {
        type: "p",
        text: "Registration pages can convert well: one ClickFunnels page in our receipts reached a 27.01% opt-in rate, 1,515 registrations from 5,610 unique visitors (Apr 1 to May 4, 2026). See our [webinar funnel](/services/webinar-funnels) service.",
      },
      { type: "h2", text: "Which one should you choose?" },
      {
        type: "ul",
        items: [
          "Choose a VSL funnel if your offer can be explained in one video and you want to scale cold traffic without scheduling events.",
          "Choose a webinar funnel if buyers need teaching and trust before they act, or your offer is new to the market.",
          "Use both when it fits: a webinar to learn which message sells, then a VSL built from the best parts.",
        ],
      },
      { type: "h2", text: "What does each one cost to build?" },
      {
        type: "p",
        text: "Both use the same building blocks: pages, copy, checkout or booking and follow-up. Our published funnel packages run from $1,497 to $4,997. See [how much a sales funnel costs](/blog/how-much-does-a-sales-funnel-cost) and [how long it takes to build a sales funnel](/blog/how-long-does-it-take-to-build-a-sales-funnel).",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[What is a tripwire offer?](/blog/what-is-a-tripwire-offer)",
          "[How to choose a sales funnel agency](/blog/how-to-choose-a-sales-funnel-agency)",
          "[Sales funnel examples](/blog/sales-funnel-examples)",
          "[How long does it take to build a sales funnel?](/blog/how-long-does-it-take-to-build-a-sales-funnel)",
          "[All funnel and lead generation guides](/blog)",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between a VSL funnel and a webinar funnel?",
        a: "A VSL funnel sells with one recorded video that people can watch any time, then sends them to apply, book or buy. A webinar funnel sells through a scheduled or replayed teaching session, which builds more trust but needs reminders to get registrants to show up.",
      },
      {
        q: "Which converts better, a VSL or a webinar?",
        a: "Neither wins every time. A VSL often works better for clear offers and cold traffic because there is no show-up step. A webinar often works better when buyers need teaching and trust first. Test with your own offer and judge by cost per sale, not by opt-ins alone.",
      },
      {
        q: "How long should a VSL be compared with a webinar?",
        a: "A VSL is usually shorter, long enough to explain the problem, the method and the offer. A webinar is longer because it teaches before it sells. The right length is the shortest one that answers the buyer's main questions and objections.",
      },
      {
        q: "Can I turn a webinar into a VSL?",
        a: "Yes. Many businesses run a webinar first to learn which message, stories and objections matter most, then build a VSL from the parts that sold. The VSL can then run around the clock without scheduling live events, and the webinar can stay as a deeper option for warm leads.",
      },
      {
        q: "Do VSL and webinar funnels need follow-up?",
        a: "Yes. Most people do not buy on the first visit. Email and text follow-up, reminders before calls and events, and a replay or second chance to watch bring back many of the people who were interested but did not act right away, which lowers your cost per sale.",
      },
    ],
    cta: { label: "See VSL funnels", href: "/services/vsl-funnels" },
  },
  {
    slug: "lead-generation-funnel-examples",
    title: "Lead Generation Funnel Examples: 5 Real Funnels With Results",
    metaTitle: "Lead Generation Funnel Examples: 5 Real Funnels",
    metaDescription:
      "Five lead generation funnel examples from real client accounts: mortgage, home services, solar, pressure washing and chiropractic, with cost per lead.",
    primaryKeyword: "lead generation funnel examples",
    published: "2026-11-30",
    readMinutes: 7,
    summary:
      "Good lead generation funnel examples share one pattern: a clear offer in the ad, a short page or form that asks only what is needed, and a text or email within minutes. Below are five real funnels from our client accounts, from 10,172 mortgage leads at $8.06 to 44 prepaid chiropractic consults in six days.",
    blocks: [
      { type: "h2", text: "5 lead generation funnel examples at a glance" },
      {
        type: "table",
        columns: ["Industry", "Offer and steps", "Published result", "Period"],
        rows: [
          ["Mortgage", "Loan offer, qualifying funnel, instant follow-up", "10,172 leads at $8.06", "Apr 2026"],
          ["Home services", "Project ads, quote form with photos, text back", "211 leads at $11.27", "May 9 to 15, 2026"],
          ["Solar", "Homeowner questions, fast follow-up", "300 leads at $14.71", "Apr 10 to 20, 2026"],
          ["Pressure washing", "Seasonal offer, quote form, text back", "167 leads at $13.37", "Jul 2026"],
          ["Chiropractic", "Prepaid first visit, pay-and-book page, reminders", "44 prepaid consults", "Jun 28 to Jul 3, 2026"],
        ],
      },
      { type: "h2", text: "1. Mortgage lead generation funnel" },
      {
        type: "p",
        text: "Eight Meta Ads campaigns sent loan shoppers to a short qualifying funnel, and every lead got a text and email within seconds. In one month it produced 10,172 leads at $8.06 each in the client's own ad account. See [funnels for mortgage brokers](/lead-generation/mortgage).",
      },
      { type: "h2", text: "2. Home services quote funnel" },
      {
        type: "p",
        text: "Project-specific ads sent homeowners to a quote form that asked for the job and photos, then a text booked the estimate. A Florida home-services company got 211 leads in 7 days at $11.27 each. More in [how to get home improvement leads](/blog/how-to-get-home-improvement-leads).",
      },
      { type: "h2", text: "3. Solar homeowner funnel" },
      {
        type: "p",
        text: "Local ads asked a few qualifying questions about the home and the bill, and fast follow-up booked the consultation. The campaign brought 300 homeowner leads at $14.71 each. See [funnels for solar companies](/lead-generation/solar).",
      },
      { type: "h2", text: "4. Pressure washing quote funnel" },
      {
        type: "p",
        text: "A seasonal offer and a quick quote form with photos brought 167 residential and commercial leads at $13.37 each in 30 days. See [pressure washing leads](/lead-generation/pressure-washing).",
      },
      { type: "h2", text: "5. Chiropractic prepaid consult funnel" },
      {
        type: "p",
        text: "Instead of a free exam, the clinic sold a low-cost prepaid first visit through a pay-and-book page with reminders: 44 prepaid consults and $6,153 in revenue on $1,714 of ad spend in six days. See [chiropractic marketing](/lead-generation/chiropractic).",
      },
      { type: "h2", text: "What do these lead generation funnels have in common?" },
      {
        type: "ol",
        items: [
          "One specific offer per funnel.",
          "A short page or form that asks only what the team needs.",
          "A text and email to every lead within minutes.",
          "Campaigns in the client's own ad account, so every lead is exclusive.",
          "Tracking on every step, from cost per lead to booked appointment.",
        ],
      },
      {
        type: "p",
        text: "To build one, follow [how to create a lead generation funnel](/blog/how-to-create-a-lead-generation-funnel), compare [cost per lead by industry](/blog/cost-per-lead-by-industry), or see our [lead generation funnels](/lead-generation) by industry.",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[Exclusive vs shared leads](/blog/exclusive-vs-shared-leads)",
          "[HVAC marketing ideas](/blog/hvac-marketing-ideas)",
          "[Chiropractic marketing ideas](/blog/chiropractic-marketing-ideas)",
          "[How to choose a sales funnel agency](/blog/how-to-choose-a-sales-funnel-agency)",
          "[All funnel and lead generation guides](/blog)",
        ],
      },
    ],
    faq: [
      {
        q: "What is an example of a lead generation funnel?",
        a: "A common example is a Meta ad with a clear offer, a short form that asks a few qualifying questions, and an instant text and email to every lead. One mortgage funnel built this way brought 10,172 leads in one month at $8.06 each.",
      },
      {
        q: "What makes a lead generation funnel work?",
        a: "A specific offer, a short page or form, follow-up within minutes, and tracking on every step. Funnels that run in the business's own ad account also keep every lead exclusive, so the business is not competing with others for the same person.",
      },
      {
        q: "Which industries use lead generation funnels?",
        a: "Mortgage, home services, solar, pressure washing, chiropractic, coaching and many B2B services use them. The structure stays the same: an offer, a short page or form and fast follow-up. What changes is the offer, the qualifying questions and the follow-up script for each industry and buyer.",
      },
      {
        q: "How much does a lead from a funnel cost?",
        a: "It depends on the industry, the offer and the area. In our published examples, cost per lead ranged from $8.06 for mortgage to $14.71 for solar. Judge every funnel on cost per booked appointment and per sale, not cost per lead alone.",
      },
      {
        q: "Is a lead form better than a landing page?",
        a: "A lead form inside the ad can be cheaper per lead, while a landing page usually brings better-informed leads because people read the offer first. Many businesses test both and keep the one with the lowest cost per booked appointment.",
      },
    ],
    cta: { label: "See lead generation funnels by industry", href: "/lead-generation" },
  },
  {
    slug: "what-is-a-tripwire-offer",
    title: "What Is a Tripwire Offer? How Low Ticket Offers Fund Your Ads",
    metaTitle: "What Is a Tripwire Offer? Low Ticket Offers Explained",
    metaDescription:
      "A tripwire offer is a low-priced first purchase that turns cold traffic into buyers and helps pay for ads. How it works, examples and real results.",
    primaryKeyword: "what is a tripwire offer",
    published: "2026-11-30",
    readMinutes: 6,
    summary:
      "A tripwire offer is a low-priced first purchase, such as a short course, template or paid workshop, that turns a cold visitor into a buyer. The revenue helps pay for the ads, and every buyer becomes a warm lead for your main offer. It sits at the front of a low ticket funnel.",
    blocks: [
      { type: "h2", text: "How does a tripwire offer work?" },
      {
        type: "ol",
        items: [
          "An ad promotes one small, specific result at a low price.",
          "A short sales page explains the offer.",
          "Checkout adds an order bump, a small extra at a low price. See [SamCart vs ThriveCart](/blog/samcart-vs-thrivecart) for two checkout tools.",
          "An upsell offers the next step right after purchase.",
          "Follow-up moves buyers toward your main offer or a call.",
        ],
      },
      { type: "h2", text: "Tripwire offer examples from our client accounts" },
      {
        type: "table",
        columns: ["Offer", "Published result", "Source"],
        rows: [
          ["Coaching low ticket funnel", "13,630 sales, $847,307 revenue, 3.32 ROAS", "Coaching case study"],
          ["Paid webinar with a $5 ticket", "800 paid registrants at $4.34 each on $3,472 ad spend", "Work proof receipt"],
        ],
      },
      {
        type: "p",
        text: "The coaching client had been pitching a high-ticket program to cold audiences. A low ticket front end turned cold traffic into buyers first ([case study](/cases/coaching-lto)). The paid webinar asked people to pay $5 to register, which filtered for intent ([work proof](/work-proof)).",
      },
      { type: "h2", text: "Who is a tripwire offer for?" },
      {
        type: "p",
        text: "It fits coaches, course creators and service businesses with a bigger offer behind it, and enough traffic to make small sales add up. It is a poor fit when there is no main offer to move buyers toward, because the low price alone rarely pays the bills.",
      },
      { type: "h2", text: "Tripwire offer vs free lead magnet" },
      {
        type: "table",
        columns: ["", "Tripwire offer", "Free lead magnet"],
        rows: [
          ["Price", "Low, paid at checkout", "Free"],
          ["Who you get", "Buyers", "Subscribers"],
          ["Cost per lead", "Higher", "Lower"],
          ["Helps pay for ads", "Yes", "No"],
          ["Best for", "Offers with a main program behind them", "Building a list quickly"],
        ],
      },
      { type: "h2", text: "How do you build a tripwire funnel?" },
      {
        type: "p",
        text: "You need a sales page, a checkout with an order bump, one upsell and email follow-up. Our [low ticket funnel](/services/low-ticket-funnels) service builds all of it. See [how long it takes to build a sales funnel](/blog/how-long-does-it-take-to-build-a-sales-funnel) and [sales funnel examples](/blog/sales-funnel-examples) for other funnel types.",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[VSL funnel vs webinar funnel](/blog/vsl-funnel-vs-webinar-funnel)",
          "[How to choose a sales funnel agency](/blog/how-to-choose-a-sales-funnel-agency)",
          "[How much does a sales funnel cost?](/blog/how-much-does-a-sales-funnel-cost)",
          "[Sales funnel vs marketing funnel](/blog/sales-funnel-vs-marketing-funnel)",
          "[Sales funnel FAQ](/faq)",
          "[All funnel and lead generation guides](/blog)",
        ],
      },
    ],
    faq: [
      {
        q: "What is a tripwire offer?",
        a: "A tripwire offer is a low-priced first purchase, such as a short course, a template or a paid workshop, that turns a cold visitor into a buyer. It sits at the front of a low ticket funnel, helps pay for the ads and creates warm leads for your main offer.",
      },
      {
        q: "How much should a tripwire offer cost?",
        a: "Low enough that people buy without much thought, and high enough to filter for real intent. In one of our client accounts, a $5 paid webinar ticket brought 800 paid registrants at $4.34 each. The right price depends on your audience and your main offer.",
      },
      {
        q: "Is a tripwire the same as a low ticket offer?",
        a: "Mostly, yes. Both describe an inexpensive first purchase. Tripwire usually refers to the first offer someone sees, while low ticket funnel describes the whole path around it: the sales page, the checkout, the order bump, the upsell and the email follow-up that moves buyers toward the main offer.",
      },
      {
        q: "Do tripwire offers still work?",
        a: "They work when the offer solves one small, urgent problem and there is a main program behind it. One coaching low ticket funnel we built sold 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend, because buyers kept moving to the next offer.",
      },
      {
        q: "What is an order bump?",
        a: "An order bump is a small extra offered on the checkout page with one click, such as a checklist or a bonus training. It raises the average order value without adding a step, which helps the funnel pay for more of its ad spend.",
      },
    ],
    cta: { label: "See low ticket funnels", href: "/services/low-ticket-funnels" },
  },
  {
    slug: "exclusive-vs-shared-leads",
    title: "Exclusive vs Shared Leads: Which Is Worth the Money?",
    metaTitle: "Exclusive vs Shared Leads: Which Is Worth Paying For?",
    metaDescription:
      "Exclusive vs shared leads: what each costs, who else gets the lead, close rates and data ownership, plus how to build your own exclusive lead system.",
    primaryKeyword: "exclusive vs shared leads",
    published: "2026-11-30",
    readMinutes: 6,
    summary:
      "Shared leads are sold to several businesses at once, so you race competitors on speed and price. Exclusive leads go to you alone, which usually means better close rates. The most exclusive option is your own lead system: ads in your account, your funnel and your follow-up, so the leads and data stay yours.",
    blocks: [
      { type: "h2", text: "Exclusive vs shared leads at a glance" },
      {
        type: "table",
        columns: ["", "Shared leads", "Exclusive leads", "Your own lead system"],
        rows: [
          ["Who gets the lead", "Several businesses", "Only you", "Only you"],
          ["Price", "Lower per lead", "Higher per lead", "Your ad spend; cost per lead varies"],
          ["Competition", "A race on speed and price", "None for that lead", "None for that lead"],
          ["Data and ad history", "Kept by the vendor", "Usually kept by the vendor", "Stays in your accounts"],
          ["Control over volume", "Limited", "Limited", "You scale the ads"],
        ],
      },
      { type: "h2", text: "Who are shared leads for?" },
      {
        type: "p",
        text: "Shared leads can fill gaps in the calendar quickly and suit teams that can call every lead within minutes and win on speed. They are a weak fit when your price is higher than competitors', because the homeowner hears several quotes at once.",
      },
      { type: "h2", text: "How do you build your own exclusive lead system?" },
      {
        type: "ol",
        items: [
          "Pick one offer for one service and one area.",
          "Run ads in your own ad account.",
          "Send them to a short funnel that asks only what your team needs.",
          "Text and email every lead within minutes.",
          "Track cost per booked appointment and per sale.",
        ],
      },
      { type: "h2", text: "What does an exclusive lead cost?" },
      {
        type: "p",
        text: "With your own system, cost per lead depends on your ads, offer and area. In our published receipts, a Florida home-services company paid $11.27 per lead (May 2026), a pressure washing company $13.37 (Jul 2026) and a mortgage account $8.06 (Apr 2026). Compare more in [cost per lead by industry](/blog/cost-per-lead-by-industry).",
      },
      { type: "h2", text: "Which is worth the money?" },
      {
        type: "p",
        text: "Judge both on cost per signed job, not cost per lead. A cheap shared lead that three companies call is often more expensive per sale than an exclusive lead you reach first. See real funnels in [lead generation funnel examples](/blog/lead-generation-funnel-examples), learn [how to get home improvement leads](/blog/how-to-get-home-improvement-leads), or see our [lead generation funnels](/lead-generation) by industry.",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[Lead generation funnel examples](/blog/lead-generation-funnel-examples)",
          "[HVAC marketing ideas](/blog/hvac-marketing-ideas)",
          "[Chiropractic marketing ideas](/blog/chiropractic-marketing-ideas)",
          "[How to choose a sales funnel agency](/blog/how-to-choose-a-sales-funnel-agency)",
          "[About Million Dollar Funnel](/about)",
          "[All funnel and lead generation guides](/blog)",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between exclusive and shared leads?",
        a: "A shared lead is sold to several businesses at the same time, so each one races to call first and often competes on price. An exclusive lead goes to one business only. With your own lead system, the ads, the funnel and the data are also in your accounts.",
      },
      {
        q: "Are exclusive leads worth the higher price?",
        a: "Often, yes, because you are not competing with other companies for the same person. The fair test is cost per signed job: a cheaper shared lead can cost more per sale if you rarely win it. Track both sources for a few weeks before deciding.",
      },
      {
        q: "Why are shared leads cheaper?",
        a: "The vendor sells the same lead to several businesses, so each one pays only part of the cost of getting it. The trade-off is competition: the homeowner or buyer hears from several companies within minutes and often chooses on price or speed.",
      },
      {
        q: "How do I get exclusive leads?",
        a: "Buy from a vendor that sells each lead once, or build your own system with ads in your own account, a short funnel and fast follow-up. Your own system costs more to set up but keeps every lead, the data and the ad history with your business.",
      },
      {
        q: "How fast should I call a shared lead?",
        a: "Within minutes. With shared leads, the first company to reach the person often wins the appointment. An automatic text the moment the lead arrives, followed by a call and a booking link, gives you the best chance before competitors reach them. Missed call text back covers calls you cannot answer.",
      },
    ],
    cta: { label: "See lead generation funnels by industry", href: "/lead-generation" },
  },
  {
    slug: "high-ticket-sales",
    title: "High Ticket Sales: Meaning, Process and the Funnel That Sells",
    metaTitle: "High Ticket Sales: Meaning, Process and Funnel",
    metaDescription:
      "What high ticket sales are, how the process works from first click to closed deal, the funnel behind it and how to qualify buyers before the call.",
    primaryKeyword: "high ticket sales",
    published: "2026-12-02",
    updated: "2026-12-31",
    readMinutes: 8,
    summary:
      "High ticket sales means selling premium offers, such as coaching programs, consulting or done-for-you services, where each sale is worth thousands of dollars. Because the price is high, buyers need trust and a conversation first, so the process usually runs from content or ads to a qualifying step, a sales call and follow-up.",
    blocks: [
      { type: "h2", text: "What is high ticket sales?" },
      {
        type: "p",
        text: "High ticket sales is the process of selling an offer with a high price, where one sale can be worth as much as many small ones. The buyer takes more time to decide, wants proof, and usually needs to speak with someone before paying. That is why most high ticket offers are sold on a call rather than through a checkout page.",
      },
      { type: "h2", text: "How the high ticket sales process works" },
      {
        type: "ol",
        items: [
          "Attention: ads, content or referrals bring the right people to your offer.",
          "Education: a VSL, webinar or long page explains the problem, the method and the result.",
          "Qualification: an application asks budget, timeline and fit before anyone books.",
          "Sales call: a closer or the owner has a conversation with qualified applicants only.",
          "Follow-up: reminders before the call and follow-up after it bring back people who need time.",
        ],
      },
      { type: "h2", text: "High ticket vs low ticket sales" },
      {
        type: "table",
        columns: ["", "Low ticket sales", "High ticket sales"],
        rows: [
          ["Price", "Low, often an impulse buy", "Thousands of dollars"],
          ["Where the sale happens", "Checkout page", "Sales call"],
          ["Time to decide", "Minutes", "Days or weeks"],
          ["Main funnel", "Sales page, order bump, upsell", "VSL or webinar, application, booked call"],
          ["Key number", "Conversion rate at checkout", "Close rate on qualified calls"],
        ],
      },
      { type: "p", text: "Many businesses use both: a [low ticket funnel](/services/low-ticket-funnels) to turn cold traffic into buyers, then a high ticket offer for the buyers who want more." },
      { type: "h2", text: "What funnel sells high ticket offers?" },
      {
        type: "p",
        text: "Most high ticket offers use a VSL or webinar to educate, then an [application funnel](/services/application-funnels) that qualifies people before they reach the calendar. For one high ticket offer, a VSL funnel with qualification and automated follow-up reached $1,520,000 in 19 months ([case study](/cases/1-52m-case-study)). Our [sales funnel agency](/sales-funnel-agency) builds the whole path.",
      },
      { type: "h2", text: "The high ticket sales funnel, step by step" },
      {
        type: "ol",
        items: [
          "Ads or content that speak to one buyer with one expensive problem.",
          "A [VSL](/blog/what-is-a-vsl) or webinar that explains the method and the offer before any call.",
          "An [application](/services/application-funnels) with qualifying questions on budget, timeline and fit.",
          "A booked call, with text and email reminders so people show up.",
          "The sales call, then follow-up for people who need time to decide.",
        ],
      },
      {
        type: "p",
        text: "This is the structure behind our [$1.52M case study](/cases/1-52m-case-study), where one offer reached $1,520,000 in 19 months with a VSL-led funnel and automated follow-up. See our [VSL funnel service](/services/vsl-funnels) if you want it built for you.",
      },
            { type: "h2", text: "How to qualify high ticket buyers" },
      {
        type: "ul",
        items: [
          "Ask budget and timeline in the application, in plain words.",
          "Ask what they have tried and why it did not work.",
          "Route qualified applicants straight to the calendar.",
          "Send others a helpful resource or a lower-priced offer instead of a call.",
          "Use a [discovery call](/blog/discovery-call) structure so every call follows the same steps.",
        ],
      },
      { type: "h2", text: "High ticket lead generation and digital marketing" },
      {
        type: "p",
        text: "High ticket lead generation is not about the most leads. It is about enough of the right applicants to fill the sales calendar. In high ticket digital marketing, the ad does not try to sell the offer. It sends people to the VSL or webinar, and the application decides who gets a call.",
      },
      {
        type: "ul",
        items: [
          "Paid social ads that speak to one buyer and one problem, sending people to the education step.",
          "Content and email that build trust over weeks, because high ticket buyers take longer to decide.",
          "Retargeting for people who watched the VSL but did not apply.",
          "Referrals from past clients, often the best source of qualified calls.",
          "A cost per qualified call target, not a cost per lead target, so budget follows booked calls.",
        ],
      },
      { type: "h2", text: "How to start in high ticket sales" },
      {
        type: "ol",
        items: [
          "Pick one offer with a clear result that a buyer will pay a premium for.",
          "Write down who it is for, and who it is not for, before you build anything.",
          "Record a short VSL that explains the problem, the method and the offer.",
          "Add an application with questions on budget, timeline and fit.",
          "Book calls with reminders, follow up after every call, and track close rate on qualified calls.",
        ],
      },
      { type: "h2", text: "Why follow-up decides high ticket sales" },
      {
        type: "p",
        text: "High ticket buyers rarely decide on the first contact. Reminders before the call raise show-up rates, and follow-up after the call brings back people who needed time. A [marketing automation](/services/marketing-automation-agency) setup sends these messages every time, so no qualified lead is forgotten. Our [client acquisition system](/services/client-acquisition-system) combines the traffic, funnel and follow-up.",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[Coaching business: how to get clients](/blog/coaching-business)",
          "[Direct response marketing](/blog/direct-response-marketing)",
          "[What to put on a thank you page](/blog/thank-you-page)",
        ],
      },
    ],
    faq: [
      { q: "What is high ticket sales?", a: "High ticket sales means selling premium offers, such as coaching, consulting or done-for-you services, where each sale is worth thousands of dollars. Because the price is high, the buyer usually needs education, trust and a sales conversation before paying, so the sale happens on a call." },
      { q: "What counts as a high ticket offer?", a: "There is no fixed number, but it usually means an offer priced high enough that most buyers want to talk to someone first. Coaching programs, consulting retainers, done-for-you services and premium courses are common examples. What they share is a buyer who needs trust and a conversation before paying." },
      { q: "What is the best funnel for high ticket sales?", a: "Most high ticket offers use a VSL or webinar to educate, then an application that qualifies buyers before they book a call. Reminders and follow-up around the call matter as much as the pages, because most buyers need time and more than one touch to decide." },
      { q: "How do you qualify high ticket leads?", a: "Ask budget, timeline, situation and what they have already tried in a short application before the call. Send qualified applicants straight to the calendar, and give everyone else a helpful resource or a lower-priced offer, so closers only spend time with good fits." },
      { q: "How do you generate high ticket leads?", a: "Send ads and content to an education step such as a VSL or webinar, then use an application to qualify people before they book. Retarget people who watched but did not apply, and judge each campaign by cost per qualified call rather than cost per lead." },
      { q: "Is high ticket sales better than low ticket?", a: "Neither is better on its own. High ticket brings more revenue per sale but needs calls and trust; low ticket brings more buyers and can help pay for ads. Many businesses use a low ticket offer first and then sell a high ticket program to the buyers who want more." },
    ],
    service: {
      heading: "Want a high ticket funnel built for you?",
      text: "We build the VSL or webinar, the application, the booking step and the follow-up that gets people to show up to the call.",
      proof: ["$1,520,000 from one VSL-led offer in 19 months", "Application and booking step included", "Text and email reminders before every call"],
      href: "/services/vsl-funnels",
      label: "See our VSL funnels",
    },
    cta: { label: "See application funnels", href: "/services/application-funnels" },
  },
  {
    slug: "thank-you-page",
    title: "Thank You Page: What to Put on It So Leads Take the Next Step",
    metaTitle: "Thank You Page Examples and What to Include",
    metaDescription:
      "What a thank you page is, what to include after a form or purchase, and how to use it to book calls, cut no-shows and start follow-up.",
    primaryKeyword: "thank you page",
    published: "2026-12-02",
    updated: "2026-12-31",
    readMinutes: 6,
    summary:
      "A thank you page is the page people see right after they fill in a form, book a call or buy. A good one confirms what happened, tells them exactly what comes next, and gives one clear next step, such as booking a call, watching a short video or adding the appointment to their calendar.",
    blocks: [
      { type: "h2", text: "What is a thank you page?" },
      {
        type: "p",
        text: "A thank you page is the confirmation page that loads after a form, booking or purchase. Most businesses treat it as an afterthought, but it is the moment a new lead is paying the most attention. A thank you page that sets expectations and offers one next step turns that attention into a booked call or a show-up.",
      },
      { type: "h2", text: "What to include on a thank you page" },
      {
        type: "ol",
        items: [
          "A clear confirmation: what they signed up for or bought.",
          "What happens next and when, such as a text within minutes or an email with details.",
          "One next step: book a call, watch a short video or add the appointment to the calendar.",
          "A reason to show up, such as what they will get from the call.",
          "Contact details in case they have a question.",
        ],
      },
      { type: "h2", text: "Thank you page examples by funnel type" },
      {
        type: "p",
        text: "A good thank you page example does three things: it confirms what just happened, says what comes next and when, and gives one next step. After a lead form, that step is a booking link. After a booked call, it is a calendar button. After a purchase, it is access details or an upsell.",
      },
      {
        type: "table",
        columns: ["Funnel", "What the thank you page should do"],
        rows: [
          ["Lead generation form", "Confirm the request, say when you will call, offer a booking link"],
          ["Booked call", "Confirm the time, add to calendar, show a short video that prepares them"],
          ["Webinar registration", "Confirm the date, add to calendar, ask them to watch for reminders"],
          ["Purchase", "Confirm the order, explain access, offer the next step or upsell"],
          ["Application", "Say how applications are reviewed and what happens if approved"],
        ],
      },
      { type: "h2", text: "How a thank you page reduces no-shows" },
      {
        type: "p",
        text: "People who understand why the call matters are more likely to attend. A short video from the person they will speak with, a clear agenda and an add-to-calendar button all help. Reminder texts and emails then repeat the same message before the call. This is part of every [marketing automation](/services/marketing-automation-agency) setup we build, and our published Design + Copy Build package includes the thank you page with a show-up script.",
      },
      { type: "h2", text: "Thank you page message examples" },
      {
        type: "p",
        text: "The words on a thank you page should answer three questions: did it work, what happens next, and what should I do now. Three short examples you can adapt:",
      },
      {
        type: "ul",
        items: [
          "After a quote request: \"Thanks, Sarah. Your request is in. We will call you within one business day from a US number. Want to skip the wait? Pick a time for your call below.\"",
          "After a booked call: \"You are booked for Tuesday at 3 pm. A text reminder will come the day before. Watch this two minute video so we can use the call for your questions.\"",
          "After a download: \"Your guide is on its way to your inbox. While you wait, here is the one page most readers look at next.\"",
        ],
      },
      { type: "h2", text: "Thank you page optimization: what to test" },
      {
        type: "p",
        text: "Thank you page optimization means measuring what people do after the form and changing one thing at a time. Track how many visitors take the next step, then test:",
      },
      {
        type: "ol",
        items: [
          "The next step itself: a booking calendar, a short video or a second question.",
          "The headline: a plain confirmation against one that names the result they asked for.",
          "Timing promises: saying exactly when you will call, and then keeping that promise.",
          "Page speed on mobile, because most form fills come from phones.",
          "The follow-up that starts at the same moment, such as an instant text and email.",
        ],
      },
      { type: "h2", text: "Common thank you page mistakes" },
      {
        type: "ul",
        items: [
          "A plain thank you message with no next step.",
          "Sending people back to the homepage.",
          "Saying nothing about when they will hear from you.",
          "Offering several next steps, so they choose none.",
          "Forgetting to track the page as a conversion in your ads.",
        ],
      },
      {
        type: "p",
        text: "The thank you page is one step in a bigger path. See [how to create a lead generation funnel](/blog/how-to-create-a-lead-generation-funnel), or have the whole funnel built by our [sales funnel agency](/sales-funnel-agency).",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[Direct response marketing](/blog/direct-response-marketing)",
          "[How to run a discovery call](/blog/discovery-call)",
          "[Coaching business: how to get clients](/blog/coaching-business)",
        ],
      },
    ],
    faq: [
      { q: "What is a good thank you page example?", a: "A lead form thank you page that confirms the request, says when you will call and shows a booking link. Another is a booked call page that confirms the time, has an add to calendar button and a short video that prepares the visitor for the call." },
      { q: "What is a thank you page?", a: "A thank you page is the page people see right after they submit a form, book a call or make a purchase. It confirms what happened, tells them what comes next and gives them one clear next step, so their attention turns into action instead of a closed tab." },
      { q: "What should a thank you page say?", a: "Confirm what they signed up for, explain what happens next and when, and give one next step, such as booking a call or watching a short video. Add contact details in case they have a question, and keep the page short and focused." },
      { q: "Why is the thank you page important?", a: "It is the moment a new lead is most engaged. A good thank you page sets expectations, can book the call right away, and prepares people so more of them show up. It is also the page your ad platform uses to count conversions." },
      { q: "How do you optimize a thank you page?", a: "Measure how many visitors take the next step, such as booking a call, then test one change at a time: the next step offered, the headline, the timing you promise and the page speed on mobile." },
      { q: "Should a thank you page have an upsell?", a: "After a purchase, a relevant upsell or next offer can work well, because the buyer has just said yes. After a lead form or booking, it is usually better to focus on one step that helps them show up or book, rather than selling something else." },
      { q: "How do you track a thank you page as a conversion?", a: "Add your ad pixel and analytics to the thank you page and set it as the conversion event, so a visit to that page counts as a lead or purchase. Make sure the page only loads after a real submission, so the numbers stay accurate." },
    ],
    cta: { label: "Get a funnel built", href: "/sales-funnel-agency" },
  },
  {
    slug: "coaching-business",
    title: "Coaching Business: How to Get Clients With a Simple Funnel",
    metaTitle: "Coaching Business: How to Get Clients Predictably",
    metaDescription:
      "How to grow a coaching business: pick a niche and offer, build a simple funnel, qualify buyers and follow up, with a real coaching funnel result.",
    primaryKeyword: "coaching business",
    published: "2026-12-02",
    readMinutes: 7,
    summary:
      "A coaching business grows predictably when it has one clear offer for one audience, a simple way to reach new people, a funnel that turns interest into booked calls or sales, and follow-up that brings back people who need time. Referrals help, but a funnel gives you control over how many new clients arrive each month.",
    blocks: [
      { type: "h2", text: "How to start getting coaching clients" },
      {
        type: "ol",
        items: [
          "Choose one audience and one problem you solve well.",
          "Turn it into one clear offer with a result and a timeline.",
          "Share proof: client results, stories and examples.",
          "Build a simple funnel from first contact to booked call or sale.",
          "Follow up with everyone who shows interest but does not buy yet.",
        ],
      },
      { type: "h2", text: "Which funnel works for a coaching business?" },
      {
        type: "table",
        columns: ["Offer type", "Funnel that usually fits"],
        rows: [
          ["Low-priced course or workshop", "Low ticket funnel: sales page, checkout, upsell"],
          ["Group program", "Webinar funnel: registration, reminders, offer"],
          ["High ticket one-to-one coaching", "VSL or webinar, application, booked call"],
          ["Brand new offer", "Simple lead magnet and conversations to test demand"],
        ],
      },
      {
        type: "p",
        text: "See our [sales funnels for coaches](/services/sales-funnels-for-coaches) for how each type is built, or compare a [VSL funnel vs webinar funnel](/blog/vsl-funnel-vs-webinar-funnel). If you run a paid membership, see [Skool community funnels](/services/skool-community-funnels).",
      },
      { type: "h2", text: "A real coaching business result" },
      {
        type: "p",
        text: "One coaching client was pitching a high ticket program to cold audiences, and it was not working. We built a low ticket front end with automated follow-up. The funnel sold 13,630 times, with $847,307 in revenue at a 3.32 return on ad spend ([case study](/cases/coaching-lto)).",
      },
      { type: "h2", text: "Why coaching businesses stall" },
      {
        type: "ul",
        items: [
          "Relying on referrals alone, so good months and empty months alternate.",
          "Pitching a high ticket program to people who have never heard of you.",
          "Booking discovery calls with anyone, so the calendar fills with poor fits.",
          "No follow-up after a call, so people who needed time never come back.",
        ],
      },
      { type: "h2", text: "How to scale a coaching business" },
      {
        type: "p",
        text: "Once the offer sells, scale the part that is limiting you: more traffic, a better funnel step or faster follow-up. A [client acquisition system](/services/client-acquisition-system) connects the ads, funnel, follow-up and CRM, so you can see which campaign produced each client. [Marketing automation](/services/marketing-automation-agency) handles reminders and follow-up so nothing depends on memory. Before calls, use a clear [discovery call](/blog/discovery-call) structure, and read about [high ticket sales](/blog/high-ticket-sales).",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[What to put on a thank you page](/blog/thank-you-page)",
          "[Direct response marketing](/blog/direct-response-marketing)",
          "[What is a tripwire offer?](/blog/what-is-a-tripwire-offer)",
        ],
      },
    ],
    faq: [
      { q: "How do I get clients for my coaching business?", a: "Choose one audience and one problem, turn it into a clear offer, share proof, and build a simple funnel that turns interest into booked calls or sales. Follow up with everyone who shows interest, because many people need several touches before they decide." },
      { q: "What is the best funnel for coaches?", a: "It depends on the offer. Low-priced courses often use a low ticket funnel, group programs often use a webinar, and high ticket coaching usually uses a VSL or webinar followed by an application and a booked call. Follow-up matters in every case." },
      { q: "How do coaches get clients without referrals?", a: "With their own funnel: ads or content bring new people, a page or webinar explains the offer, and a booking or checkout step turns interest into clients. Referrals still help, but a funnel lets you control how many new conversations start each month." },
      { q: "Should a new coach start with high ticket or low ticket?", a: "Many coaches start with conversations to learn what people will pay for, then add a low-priced offer to reach more people. One coaching low ticket funnel we built sold 13,630 times, which also created warm buyers for the bigger program." },
      { q: "How do I stop booking discovery calls with bad-fit prospects?", a: "Add a short application before the calendar that asks budget, timeline and situation. Send qualified people straight to booking and offer everyone else a resource or a lower-priced option, so your call time goes to people who are ready and able to buy." },
    ],
    cta: { label: "See sales funnels for coaches", href: "/services/sales-funnels-for-coaches" },
  },
  {
    slug: "direct-response-marketing",
    title: "Direct Response Marketing: Definition, Examples and Ads",
    metaTitle: "Direct Response Marketing: Definition, Examples, Ads",
    metaDescription:
      "Direct response marketing asks for an action now and measures every result. How it works, examples, metrics and real numbers from client accounts.",
    primaryKeyword: "direct response marketing",
    published: "2026-12-02",
    updated: "2026-12-20",
    readMinutes: 7,
    summary:
      "Direct response marketing is marketing that asks people to take one action now, such as filling in a form, booking a call or buying, and measures exactly how many do. Every ad, page and email is judged by the response it gets, so you can see what each dollar returns and improve the weakest step.",
    blocks: [
      { type: "h2", text: "Direct response vs brand marketing" },
      {
        type: "table",
        columns: ["", "Brand marketing", "Direct response marketing"],
        rows: [
          ["Goal", "Awareness and recall", "An action now"],
          ["Call to action", "Often none", "One clear action"],
          ["How it is measured", "Reach, recall, surveys", "Leads, sales, cost per result"],
          ["Time to see results", "Months", "Days"],
          ["Best for", "Large brands with big budgets", "Businesses that need customers and proof of return"],
        ],
      },
      { type: "h2", text: "How direct response marketing works" },
      {
        type: "ol",
        items: [
          "A specific offer for a specific audience.",
          "An ad or message that makes one promise and asks for one action.",
          "A landing page or form that keeps the promise.",
          "Follow-up that turns the response into a call or a sale.",
          "Tracking on every step, so the weakest step is fixed first.",
        ],
      },
      { type: "h2", text: "Direct response marketing examples from client accounts" },
      {
        type: "ul",
        items: [
          "A ClickFunnels registration page that converted 27.01% of 5,610 visitors (Apr 1 to May 4, 2026).",
          "A mortgage lead funnel that brought 10,172 leads in one month at $8.06 each (Apr 2026).",
          "A coaching low ticket funnel that sold 13,630 times at a 3.32 return on ad spend.",
          "A home-service quote funnel that brought 211 leads in 7 days at $11.27 each (May 2026).",
        ],
      },
      {
        type: "p",
        text: "All of these are on our [work proof page](/work-proof). See more in [lead generation funnel examples](/blog/lead-generation-funnel-examples) and [cost per lead by industry](/blog/cost-per-lead-by-industry).",
      },
      { type: "h2", text: "Direct response advertising: ad examples by channel" },
      {
        type: "table",
        columns: ["Channel", "Direct response ad example", "The response asked for"],
        rows: [
          ["Facebook and Instagram ads", "A short video naming one problem, with a lead form that opens in the app", "Fill in the form or book a call"],
          ["Google search ads", "An ad matching the search, such as \"AC repair today\", with a call button", "Call now or request a quote"],
          ["Direct mail", "A postcard with one offer, a deadline and a phone number or QR code", "Call or scan before the deadline"],
          ["Email and SMS", "A message to people who opted in, with one link", "Click, reply or book"],
          ["TV and radio", "An infomercial or spot with a phone number on screen or read out", "Call the number now"],
        ],
      },
      { type: "h2", text: "What is a direct response call center?" },
      {
        type: "p",
        text: "A direct response call center answers the inbound calls that direct response ads create, such as a TV or radio spot with a phone number. Its job is to take the order or book the appointment while the caller is still interested, so speed of answer and a clear script matter more than anything else. For most small businesses the same job is done by instant follow-up: a text within seconds, [missed call text back](/services/missed-call-text-back) and a booking link, so no response from an ad goes unanswered.",
      },
            { type: "h2", text: "Which metrics matter in direct response?" },
      {
        type: "ul",
        items: [
          "Cost per lead: ad spend divided by leads.",
          "Opt-in rate: the share of page visitors who respond.",
          "Booked call or appointment rate.",
          "Close rate and cost per sale.",
          "Return on ad spend: revenue divided by ad spend.",
        ],
      },
      { type: "h2", text: "How to start with direct response" },
      {
        type: "p",
        text: "Start with one offer, one ad angle, one landing page and fast follow-up, then measure each step. Our [sales funnel agency](/sales-funnel-agency) builds these funnels for you, and our [client acquisition system](/services/client-acquisition-system) connects the ads, funnel, follow-up and CRM.",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[High ticket sales](/blog/high-ticket-sales)",
          "[Coaching business: how to get clients](/blog/coaching-business)",
          "[What to put on a thank you page](/blog/thank-you-page)",
        ],
      },
    ],
    faq: [
      { q: "What is direct response marketing?", a: "Direct response marketing is marketing that asks people to take one specific action right away, such as filling in a form, booking a call or buying, and measures how many do. Every ad, page and email is judged by the response it brings, not by awareness alone." },
      { q: "What is an example of direct response marketing?", a: "A Facebook ad with one offer that sends people to a landing page with a short form, followed by an instant text and email, is a common example. One mortgage funnel built this way brought 10,172 leads in one month at $8.06 each." },
      { q: "What is the difference between direct response and brand marketing?", a: "Brand marketing builds awareness over time and is hard to measure directly. Direct response asks for an action now and measures it, so you can see the cost per lead, cost per sale and return on ad spend of every campaign." },
      { q: "Is direct response marketing still effective?", a: "Yes. The channels change, from mail and TV to social ads and landing pages, but the principles stay the same: a clear offer, one call to action, fast follow-up and tracking on every step. That is how most performance marketing works today." },
      { q: "What are the key metrics in direct response marketing?", a: "Cost per lead, opt-in rate, booked call rate, close rate, cost per sale and return on ad spend. Tracking each step shows exactly where people drop off, so you fix the weakest step first instead of guessing where the problem is." },
    ],
    cta: { label: "See our sales funnel agency", href: "/sales-funnel-agency" },
  },
  {
    slug: "discovery-call",
    title: "Discovery Call: What It Is and How to Run One That Converts",
    metaTitle: "Discovery Call: What It Is and How to Run One",
    metaDescription:
      "What a discovery call is, a simple structure to run one, questions to ask, and how to get more qualified people to book and show up.",
    primaryKeyword: "discovery call",
    published: "2026-12-02",
    readMinutes: 7,
    summary:
      "A discovery call is a short first conversation between a business and a potential client to understand their situation, goals and fit before any offer is made. A good one follows a clear structure, asks questions more than it pitches, and ends with an agreed next step, either a proposal, a sales call or a polite no.",
    blocks: [
      { type: "h2", text: "How to run a discovery call: a simple structure" },
      {
        type: "ol",
        items: [
          "Open: thank them, confirm the time and say what the call will cover.",
          "Situation: ask where they are today and what led them to book.",
          "Goal: ask what result they want and by when.",
          "Obstacles: ask what has stopped them and what they have tried.",
          "Fit: decide together whether you can help.",
          "Next step: agree on a proposal, a sales call or a referral elsewhere.",
        ],
      },
      { type: "h2", text: "Discovery call questions to ask" },
      {
        type: "ul",
        items: [
          "What made you book this call now?",
          "What does success look like in six months?",
          "What have you already tried, and what happened?",
          "What happens if nothing changes?",
          "Who else is involved in the decision?",
          "What budget have you set aside for solving this?",
        ],
      },
      { type: "h2", text: "Discovery call vs sales call" },
      {
        type: "table",
        columns: ["", "Discovery call", "Sales call"],
        rows: [
          ["Goal", "Understand the situation and fit", "Present the offer and close"],
          ["Who talks most", "The prospect", "Shared"],
          ["Length", "Usually short", "Usually longer"],
          ["Ends with", "Agreed next step", "A yes, a no or a follow-up date"],
        ],
      },
      { type: "h2", text: "How to get more qualified discovery calls" },
      {
        type: "p",
        text: "Put a short application before the calendar that asks budget, timeline and situation. Qualified applicants book straight away; others get a helpful resource. This is how an [application funnel](/services/application-funnels) works, and it is one part of a [client acquisition system](/services/client-acquisition-system). For offers sold on calls, see [high ticket sales](/blog/high-ticket-sales).",
      },
      { type: "h2", text: "How to stop discovery call no-shows" },
      {
        type: "ul",
        items: [
          "Confirm the booking right away by text and email.",
          "Show a short video or agenda on the [thank you page](/blog/thank-you-page).",
          "Send reminders the day before and an hour before.",
          "Text anyone who misses the call the same day with a rebooking link.",
        ],
      },
      {
        type: "p",
        text: "These reminders are part of every [marketing automation](/services/marketing-automation-agency) setup we build, so they go out every time without anyone remembering to send them.",
      },
      { type: "h2", text: "Related guides" },
      {
        type: "ul",
        items: [
          "[Coaching business: how to get clients](/blog/coaching-business)",
          "[Direct response marketing](/blog/direct-response-marketing)",
          "[How to choose a sales funnel agency](/blog/how-to-choose-a-sales-funnel-agency)",
        ],
      },
    ],
    faq: [
      { q: "What is a discovery call?", a: "A discovery call is a short first conversation with a potential client to understand their situation, goals, obstacles and fit before making an offer. The aim is to learn whether you can help, not to pitch, and to agree on a clear next step at the end." },
      { q: "How long should a discovery call be?", a: "Long enough to understand the situation and decide on fit, which for many businesses is a short call. Keep it focused with a simple structure: situation, goal, obstacles, fit and next step. A longer sales call can follow if there is a fit." },
      { q: "What questions should I ask on a discovery call?", a: "Ask what made them book now, what success looks like, what they have tried, what happens if nothing changes, who else decides and what budget they have set aside. Let them talk most of the time, take notes, and repeat back what you heard before you suggest a next step." },
      { q: "What is the difference between a discovery call and a sales call?", a: "A discovery call is about understanding the prospect and deciding whether there is a fit. A sales call presents the offer and asks for a decision. Many businesses combine them for smaller offers and keep them separate for high ticket offers." },
      { q: "How do I get more people to show up to discovery calls?", a: "Confirm the booking immediately, prepare people with a short video or agenda on the thank you page, send reminders the day before and an hour before, and text anyone who misses the call the same day with a link to rebook a time that suits them." },
    ],
    cta: { label: "See application funnels", href: "/services/application-funnels" },
  },
];

/** Posts kept as data: the cost per lead benchmark and the software guides (lib/data/blogExtra.json). */
export const BLOG_POSTS: BlogPost[] = [...BASE_POSTS, ...(EXTRA.posts as unknown as BlogPost[])];

export const getPostBySlug = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

const RELATED_STOP = new Set(["how", "what", "the", "and", "for", "with", "does", "your", "real", "ways", "from", "that", "you", "its", "are", "can"]);
const relatedTokens = (p: BlogPost) =>
  new Set((`${p.primaryKeyword} ${p.title}`.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => w.length > 2 && !RELATED_STOP.has(w)));

/**
 * Guides to link from the end of a post: the closest by topic, plus the next post in the list,
 * so every guide receives links from other guides instead of the same few collecting all of them.
 */
export function relatedPosts(p: BlogPost, count = 4): BlogPost[] {
  const n = BLOG_POSTS.length;
  const at = BLOG_POSTS.indexOf(p);
  const mine = relatedTokens(p);
  const next = BLOG_POSTS[(at + 1) % n];
  const byTopic = BLOG_POSTS.filter((o) => o !== p && o !== next)
    .map((o) => {
      // Rare shared words (vsl, hvac, gohighlevel) count for more than common ones (funnel, sales).
      let shared = 0;
      relatedTokens(o).forEach((w) => {
        if (mine.has(w)) shared += 1 / BLOG_POSTS.filter((x) => relatedTokens(x).has(w)).length;
      });
      return { o, shared, dist: (BLOG_POSTS.indexOf(o) - at + n) % n };
    })
    .sort((a, b) => b.shared - a.shared || a.dist - b.dist)
    .slice(0, count - 1)
    .map((x) => x.o);
  return [...byTopic, next];
}
