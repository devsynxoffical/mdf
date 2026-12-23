import type { Landing } from "@/lib/industries";
import { INDUSTRIES } from "@/lib/industries";
import DETAIL from "@/lib/data/locationDetail.json";

/**
 * Country and city pages (global SEO plan, 8 Dec 2026).
 * Every page is built from facts about the market itself (rules, channels, currency, industries)
 * plus the published proof on this site. No local offices or local clients are claimed
 * unless a published receipt backs it.
 */

export type Place = {
  slug: string;
  name: string;
  kind: "city" | "state" | "region";
  /** Two or three sentences about the local market, unique to the place. */
  market: string;
  /** Industry page slugs that fit the place. */
  industries: string[];
  qa: { q: string; a: string };
  /** Real receipts from this exact market, if any are published. */
  receipts?: Landing["receipts"];
  receiptsIntro?: string;
  /** Detailed sections and questions written for this place alone (lib/data/locationDetail.json). */
  sections?: Landing["sections"];
  faq?: { q: string; a: string }[];
};

export type Country = {
  slug: string;
  name: string;
  /** How the country reads in a sentence: "the UK", "Australia". */
  short: string;
  currency: string;
  intro: string;
  introMore: { q: string; a: string };
  problems: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  receipts?: Landing["receipts"];
  receiptsIntro?: string;
  places: Place[];
};

const R = {
  txRoof: { id: "loc-tx-roof", src: "/workprof/wp-024.webp", figure: "$77.1K won", label: "Texas roofing company · CRM", detail: "19 closed jobs from 164 homeowner leads in Texas.", period: "32 days", tag: "CRM" as const },
  txPi: { id: "loc-tx-pi", src: "/workprof/wp-036.webp", figure: "530 leads", label: "Texas personal injury firm · Meta Ads", detail: "530 personal injury lead submissions on $14,270 spend, $26.93 per lead.", period: "7 days", tag: "Meta Ads" as const },
  flRoof: { id: "loc-fl-roof", src: "/workprof/wp-023.webp", figure: "$111.2K won", label: "Florida roofing company · CRM", detail: "26 won jobs from a $511.2K pipeline.", period: "31 days", tag: "CRM" as const },
  flHome: { id: "loc-fl-home", src: "/workprof/wp-005.webp", figure: "280 leads", label: "Florida home services · Meta Ads", detail: "280 home service leads across roofing, gutters and solar on $3,196 spend.", period: "15 days", tag: "Meta Ads" as const },
  auMortgage: { id: "loc-au-mortgage", src: "/workprof/wp-031.webp", figure: "154 leads", label: "Australian mortgage broker · Meta Ads", detail: "154 exclusive Australian mortgage leads on $2,245 spend, $14.58 per lead.", period: "Meta Ads account", tag: "Meta Ads" as const },
};

const BASE_COUNTRIES: Country[] = [
  {
    slug: "united-states",
    name: "United States",
    short: "the US",
    currency: "US dollars",
    intro:
      "Done-for-you sales funnels, lead generation funnels and follow-up automation for US service businesses, coaches and agencies. Most of the receipts published on this site come from US ad accounts and CRMs.",
    introMore: {
      q: "Do you work with businesses in every US state?",
      a: "Yes. The work is done remotely, so the state does not limit who we can build for. What changes from state to state is the offer, the season and the licensing rules for your trade, and we plan the funnel around those. See the [work proof](/work-proof) page for receipts by niche.",
    },
    problems: [
      { title: "Text messages need registration", body: "US carriers filter business texts sent from unregistered 10 digit numbers. Brand and campaign registration, called [A2P 10DLC](/blog/a2p-10dlc-registration), has to be approved before SMS follow-up will deliver." },
      { title: "Consent rules for calls and texts", body: "The Telephone Consumer Protection Act requires consent before marketing calls and texts, and CAN-SPAM sets the rules for email. The opt-in wording on your form is part of the funnel build, not an afterthought." },
      { title: "Ad costs differ by metro", body: "A lead in a large coastal metro usually costs more than the same lead in a mid-sized city. Budgets and targets are set per market instead of copying one national number." },
    ],
    faq: [
      { q: "Which US industries do you build funnels for?", a: "Home services, legal, mortgage and finance, health practices, coaches, consultants and agencies. Each industry page on this site shows the receipts we have for it." },
      { q: "Do you handle A2P 10DLC registration?", a: "Yes. Registration for the brand and the campaign is part of the follow-up setup, because texts from unregistered numbers are filtered by US carriers." },
      { q: "How much does a sales funnel cost in the US?", a: "Our published funnel packages start at $1,497 and go to $4,997. Ad spend and software are paid separately. Ongoing management is scoped after a short call." },
    ],
    places: [
      {
        slug: "texas",
        name: "Texas",
        kind: "state",
        market:
          "Texas has four large metro areas in Houston, Dallas and Fort Worth, San Antonio and Austin, and a long hail and storm season that drives roofing and restoration demand. It is also one of the busiest states for personal injury advertising, so lead quality checks matter more than lead volume.",
        industries: ["hvac", "personal-injury", "solar", "home-improvement"],
        qa: { q: "Do you have results from Texas?", a: "Yes. A Texas roofing company closed 19 jobs worth $77.1K in 32 days from 164 homeowner leads, and a Texas personal injury firm received 530 lead submissions in 7 days at $26.93 each. Both screenshots are below." },
        receipts: [R.txRoof, R.txPi],
        receiptsIntro: "Two Texas accounts: a roofing CRM and a personal injury campaign. Click a card to inspect the screenshot.",
      },
      {
        slug: "florida",
        name: "Florida",
        kind: "state",
        market:
          "Florida's hurricane season and insurance market keep roofing, restoration and home services busy most of the year. The state also has a large retiree population and an active property market, which suits financial advisors, real estate and health practices.",
        industries: ["home-improvement", "real-estate", "financial-advisors", "med-spa"],
        qa: { q: "Do you have results from Florida?", a: "Yes. A Florida roofing company won 26 jobs worth $111.2K in 31 days from a $511.2K pipeline, and a Florida home services campaign generated 280 leads in 15 days on $3,196 spend. Both screenshots are below." },
        receipts: [R.flRoof, R.flHome],
        receiptsIntro: "Two Florida accounts: a roofing CRM and a home services campaign. Click a card to inspect the screenshot.",
      },
      {
        slug: "california",
        name: "California",
        kind: "state",
        market:
          "California is the largest state economy in the US and one of the most expensive places to buy ad clicks. Privacy law is stricter here: the California Consumer Privacy Act gives residents rights over their data, so forms, tracking and the privacy notice need to be set up with that in mind.",
        industries: ["solar", "real-estate", "med-spa", "dental"],
        qa: { q: "Does California privacy law change the funnel?", a: "It changes the details. Businesses covered by the California Consumer Privacy Act need a clear privacy notice and a way for people to opt out of the sale or sharing of their data. We build the forms and tracking so those pieces have a place. This is general information, not legal advice." },
      },
      {
        slug: "new-york",
        name: "New York",
        kind: "state",
        market:
          "New York State combines New York City, one of the most competitive ad markets in the country, with very different upstate markets such as Buffalo, Rochester and Albany. Finance, legal and property services are strong in the city, while home services lead the suburbs and upstate.",
        industries: ["financial-advisors", "personal-injury", "real-estate", "hvac"],
        qa: { q: "Should New York City and upstate share one funnel?", a: "Usually not. Costs, offers and even the services people search for differ between the city and upstate. We normally split them into separate campaigns that feed the same CRM, so you can compare cost per booked call by area." },
      },
      {
        slug: "new-york-city",
        name: "New York City",
        kind: "city",
        market:
          "New York City has five boroughs that behave like separate markets, and buyers who compare several providers before they reply to anyone. Speed of follow-up decides most deals here, so the first text and call have to go out within minutes.",
        industries: ["financial-advisors", "dental", "med-spa", "real-estate"],
        qa: { q: "What works for lead generation in New York City?", a: "Narrow targeting by borough or neighbourhood, an offer that is specific to one service, and follow-up within minutes. Our guide on [speed to lead](/blog/speed-to-lead) explains why the first reply matters so much in a crowded market." },
      },
      {
        slug: "los-angeles",
        name: "Los Angeles",
        kind: "city",
        market:
          "Los Angeles is spread across a very wide area, so travel time shapes which leads are worth taking. It is a strong market for solar, cosmetic and wellness practices, real estate and coaching, and California privacy rules apply to forms and tracking.",
        industries: ["solar", "med-spa", "real-estate", "dental"],
        qa: { q: "How do you handle a market as spread out as Los Angeles?", a: "We target by service area instead of the whole metro, and the form asks for a zip code so leads outside your area are filtered before they reach your calendar." },
      },
      {
        slug: "chicago",
        name: "Chicago",
        kind: "city",
        market:
          "Chicago has cold winters and hot summers, so heating, cooling and plumbing demand swings sharply by season. The metro also has a large legal and financial services sector and suburbs that respond well to home improvement offers.",
        industries: ["hvac", "plumbing", "personal-injury", "home-improvement"],
        qa: { q: "How do seasonal swings in Chicago affect the funnel?", a: "The offer changes with the season: heating repair and tune-ups before winter, cooling before summer. The funnel, CRM and follow-up stay the same, so you only swap the offer and the ads." },
      },
      {
        slug: "houston",
        name: "Houston",
        kind: "city",
        market:
          "Houston is one of the largest cities in the US, with a long cooling season, regular storm damage and a large energy sector. Air conditioning, roofing, restoration and personal injury are all high-volume categories here.",
        industries: ["hvac", "personal-injury", "plumbing", "pest-control"],
        qa: { q: "Do you have proof from the Houston area?", a: "Our published Texas receipts are a roofing company that closed 19 jobs worth $77.1K in 32 days and a personal injury firm that received 530 lead submissions in 7 days. They are shown on the [Texas page](/locations/united-states/texas)." },
      },
      {
        slug: "dallas",
        name: "Dallas",
        kind: "city",
        market:
          "The Dallas and Fort Worth area is one of the fastest growing metros in the US, with steady new housing and frequent hail. That makes it a strong market for roofing, HVAC, home improvement, mortgage and real estate offers.",
        industries: ["hvac", "home-improvement", "mortgage", "real-estate"],
        qa: { q: "Do you have proof from the Dallas area?", a: "Our published Texas receipts are a roofing company that closed 19 jobs worth $77.1K in 32 days and a personal injury firm that received 530 lead submissions in 7 days. They are shown on the [Texas page](/locations/united-states/texas)." },
      },
      {
        slug: "miami",
        name: "Miami",
        kind: "city",
        market:
          "Miami is a bilingual market where many buyers prefer Spanish, and a property market with a large share of international buyers. Cosmetic and wellness practices, real estate, insurance and home services all advertise heavily here.",
        industries: ["med-spa", "real-estate", "insurance", "dental"],
        qa: { q: "Should a Miami funnel be in English and Spanish?", a: "For most local services, yes. Separate English and Spanish ads and pages usually perform better than one mixed page, and the follow-up messages should match the language the lead chose." },
      },
    ],
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    short: "the UK",
    currency: "pounds sterling",
    intro:
      "Done-for-you sales funnels, lead generation funnels and follow-up automation for UK service businesses, coaches and agencies, built around UK consent rules and priced for a UK audience.",
    introMore: {
      q: "Can a funnel built for the US be reused in the UK?",
      a: "The structure can, the details cannot. Prices need to be in pounds, spelling and proof need to fit a UK reader, and the consent wording for email and text follow-up has to meet UK rules. We rebuild those parts for the UK instead of copying a US page.",
    },
    problems: [
      { title: "Consent for email and text", body: "The Privacy and Electronic Communications Regulations require consent before marketing emails and texts are sent to individuals, with a narrow exception for existing customers. The opt-in on your form has to say what people are agreeing to." },
      { title: "UK GDPR and your privacy notice", body: "Lead forms collect personal data, so the page needs a clear privacy notice and a lawful reason for each use of the data. Tracking cookies also need consent before they load." },
      { title: "Claims are regulated", body: "The advertising codes enforced by the Advertising Standards Authority apply to ads and landing pages, and financial promotions have their own rules from the Financial Conduct Authority. Results claims need evidence behind them." },
    ],
    faq: [
      { q: "Do you build funnels for UK businesses?", a: "Yes. We build the funnel, the CRM and the follow-up remotely. Pages are written in British English with prices in pounds." },
      { q: "Is SMS follow-up allowed in the UK?", a: "Yes, with consent. Marketing texts to individuals need prior consent under the Privacy and Electronic Communications Regulations, and every message needs a simple way to opt out. This is general information, not legal advice." },
      { q: "What does a funnel cost for a UK business?", a: "Our published funnel packages are priced in US dollars, from $1,497 to $4,997. Ad spend and software are paid separately. You can pay by card and your bank converts the amount." },
    ],
    places: [
      {
        slug: "london",
        name: "London",
        kind: "city",
        market:
          "London is the largest and most expensive ad market in the UK, with strong demand for financial, legal and property services and a very large private health and cosmetic sector. Most local services only cover part of the city, so targeting by borough or postcode keeps wasted spend down.",
        industries: ["financial-advisors", "real-estate", "dental", "med-spa"],
        qa: { q: "How do you keep lead costs under control in London?", a: "By targeting the boroughs or postcodes you actually serve, running one clear offer per page, and asking a qualifying question on the form so the calendar only fills with people who fit." },
      },
      {
        slug: "manchester",
        name: "Manchester",
        kind: "city",
        market:
          "Greater Manchester is the largest city region in the north of England, with a fast growing property market and a large digital and creative sector. Ad costs are usually lower than in London for the same service, which makes it a good place to test an offer.",
        industries: ["home-improvement", "dental", "mortgage", "real-estate"],
        qa: { q: "Is Manchester a good market to test a new funnel?", a: "Often, yes. Costs are usually lower than in London, and the city region is large enough to give clear results within a few weeks of running ads." },
      },
      {
        slug: "birmingham",
        name: "Birmingham",
        kind: "city",
        market:
          "Birmingham is the UK's second largest city and the centre of the West Midlands, with a strong trades and home improvement market and a young population. Many businesses here serve the wider Midlands, so the service area on the page should say exactly which towns are covered.",
        industries: ["home-improvement", "plumbing", "electricians", "dental"],
        qa: { q: "Should a Birmingham business target the whole West Midlands?", a: "Only the towns you can reach profitably. The page and the form should name the areas you cover, so leads from outside them are filtered before they book." },
      },
      {
        slug: "scotland",
        name: "Scotland",
        kind: "region",
        market:
          "Scotland's two largest markets are Glasgow and Edinburgh, with Aberdeen shaped by the energy sector. Scotland has its own legal system and its own property buying process, so legal and property offers need copy written for Scotland instead of reused from England.",
        industries: ["financial-advisors", "home-improvement", "dental", "real-estate"],
        qa: { q: "Do funnels for Scotland need different copy?", a: "For legal, property and some financial offers, yes. Scotland has its own legal system and a different home buying process, so the wording, the steps and the proof should match what a Scottish buyer expects." },
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    short: "Australia",
    currency: "Australian dollars",
    intro:
      "Done-for-you sales funnels, lead generation funnels and follow-up automation for Australian service businesses, brokers and coaches, with a published Australian mortgage campaign as proof.",
    introMore: {
      q: "Do you have results from Australia?",
      a: "Yes. A campaign for an Australian mortgage broker generated 154 exclusive leads on $2,245 spend, a cost of $14.58 per lead. The screenshot is below, and the full write-up is on the [work proof](/work-proof) page.",
    },
    receipts: [R.auMortgage],
    receiptsIntro: "A Meta Ads account for an Australian mortgage broker. Click the card to inspect the screenshot.",
    problems: [
      { title: "The Spam Act sets the rules", body: "The Spam Act 2003 requires consent before commercial emails and texts are sent, and every message must identify the sender and include a working unsubscribe. The opt-in on your form is where that consent is recorded." },
      { title: "Sender IDs for text messages", body: "The Australian Communications and Media Authority runs a register for SMS sender IDs to stop scam texts. Business names used as sender IDs need to be registered, so this is planned before the follow-up goes live." },
      { title: "Cities are far apart", body: "Sydney, Melbourne, Brisbane, Perth and Adelaide are separate markets in different time zones. Campaigns are split by city so budgets, offers and results can be compared." },
    ],
    faq: [
      { q: "Do you work with Australian businesses?", a: "Yes. We have run campaigns in Australia, including a mortgage broker campaign that generated 154 leads at $14.58 each. The funnel, CRM and follow-up are built remotely." },
      { q: "Is SMS follow-up allowed in Australia?", a: "Yes, with consent. The Spam Act 2003 requires consent, clear sender identification and an unsubscribe option in every commercial message. This is general information, not legal advice." },
      { q: "What does a funnel cost for an Australian business?", a: "Our published funnel packages are priced in US dollars, from $1,497 to $4,997. Ad spend and software are paid separately." },
    ],
    places: [
      {
        slug: "sydney",
        name: "Sydney",
        kind: "city",
        market:
          "Sydney is Australia's largest city and its most expensive property market, which makes mortgage broking, property and financial advice very competitive. The city is spread over a wide area, so most local services target by region such as the Inner West, the North Shore or Western Sydney.",
        industries: ["mortgage", "real-estate", "financial-advisors", "dental"],
        qa: { q: "What works for mortgage and finance leads in Sydney?", a: "A specific hook such as refinancing or first home buyers, a short qualifying form and fast follow-up. Our published Australian mortgage campaign generated 154 leads at $14.58 each using that structure." },
      },
      {
        slug: "melbourne",
        name: "Melbourne",
        kind: "city",
        market:
          "Melbourne is close to Sydney in population and has a large trades, construction and home improvement market driven by steady housing growth in its outer suburbs. Health, cosmetic and coaching offers also do well in the inner city.",
        industries: ["home-improvement", "construction", "mortgage", "med-spa"],
        qa: { q: "Which Melbourne businesses benefit most from a funnel?", a: "Businesses with a high job value and a sales conversation: builders, renovators, brokers, clinics and coaches. A funnel filters enquiries before they reach your calendar, which matters most when each quote takes real time." },
      },
      {
        slug: "brisbane",
        name: "Brisbane",
        kind: "city",
        market:
          "Brisbane and South East Queensland are growing quickly, with strong demand for new housing, solar and air conditioning in a hot, humid climate. Storm season also drives roofing and repair work.",
        industries: ["solar", "hvac", "home-improvement", "pest-control"],
        qa: { q: "Is solar still a good lead generation market in Brisbane?", a: "Queensland has one of the highest rates of rooftop solar in the world, so many leads now ask about batteries, upgrades and repairs. The offer on the page should match that, instead of a first-time solar pitch." },
      },
      {
        slug: "perth",
        name: "Perth",
        kind: "city",
        market:
          "Perth is the main city of Western Australia and sits two to three hours behind the east coast, so ad schedules and follow-up times need their own settings. The local economy is closely tied to mining, with strong demand for trades, solar and financial services.",
        industries: ["solar", "electricians", "financial-advisors", "home-improvement"],
        qa: { q: "Does the Perth time zone change how follow-up is set up?", a: "Yes. Reminders and follow-up messages are scheduled in Perth time, not east coast time, so texts and calls arrive during local business hours." },
      },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    short: "Canada",
    currency: "Canadian dollars",
    intro:
      "Done-for-you sales funnels, lead generation funnels and follow-up automation for Canadian service businesses, coaches and agencies, built around Canada's anti-spam law.",
    introMore: {
      q: "Can a US funnel simply be pointed at Canada?",
      a: "Not safely. Canada's anti-spam law is stricter about consent than US law, prices should be in Canadian dollars, and Quebec has French language requirements. We adjust the forms, the copy and the follow-up for Canada.",
    },
    problems: [
      { title: "CASL is strict about consent", body: "Canada's Anti-Spam Legislation requires consent before commercial emails and texts are sent, along with clear identification of the sender and an unsubscribe that works. Consent has to be recorded, so the form and the CRM are set up to store it." },
      { title: "Quebec needs French", body: "Quebec's Charter of the French Language requires commercial websites and advertising aimed at Quebec to be available in French. A funnel for Montreal or Quebec City needs French pages and French follow-up." },
      { title: "A long country with few big metros", body: "Most of the population lives in a handful of metros: Toronto, Montreal, Vancouver, Calgary, Edmonton and Ottawa. Campaigns are split by metro and time zone so results can be compared." },
    ],
    faq: [
      { q: "Do you build funnels for Canadian businesses?", a: "Yes. The funnel, CRM and follow-up are built remotely, with prices on the page in Canadian dollars and consent wording written for Canadian law." },
      { q: "Is SMS and email follow-up allowed under CASL?", a: "Yes, with consent. Canada's Anti-Spam Legislation requires consent, sender identification and an unsubscribe option. Our forms record the consent so you can show it later. This is general information, not legal advice." },
      { q: "What does a funnel cost for a Canadian business?", a: "Our published funnel packages are priced in US dollars, from $1,497 to $4,997. Ad spend and software are paid separately." },
    ],
    places: [
      {
        slug: "toronto",
        name: "Toronto",
        kind: "city",
        market:
          "The Greater Toronto Area is Canada's largest metro and its financial centre, with a very competitive property and mortgage market. It is also one of the most multilingual cities in the world, so some offers perform better with ads in more than one language.",
        industries: ["mortgage", "real-estate", "financial-advisors", "dental"],
        qa: { q: "How do you approach such a competitive market as Toronto?", a: "With a narrow offer and strict qualifying. In mortgage and real estate, a specific hook such as renewals or first-time buyers plus a short qualifying form usually beats a general enquiry page." },
      },
      {
        slug: "vancouver",
        name: "Vancouver",
        kind: "city",
        market:
          "Vancouver has some of the highest property prices in North America, which shapes demand for mortgage broking, renovation and financial advice. Its mild, wet climate also keeps roofing, plumbing and home maintenance busy all year.",
        industries: ["mortgage", "home-improvement", "plumbing", "financial-advisors"],
        qa: { q: "Which offers suit the Vancouver market?", a: "Offers tied to the cost of housing do well: renovations instead of moving, mortgage renewals and refinancing. For trades, year-round maintenance offers work better than seasonal ones." },
      },
      {
        slug: "calgary",
        name: "Calgary",
        kind: "city",
        market:
          "Calgary's economy is tied to the energy sector, and its weather brings severe hail in summer and long cold winters. That creates strong seasonal demand for roofing, heating and home repair.",
        industries: ["hvac", "home-improvement", "plumbing", "insurance"],
        qa: { q: "How should a Calgary funnel handle hail season?", a: "Have the storm offer, the page and the follow-up ready before the season, so ads can go live the day after a storm. The CRM then tracks each inspection through to a signed job." },
      },
      {
        slug: "montreal",
        name: "Montreal",
        kind: "city",
        market:
          "Montreal is the largest city in Quebec and a majority French-speaking market. Quebec law requires commercial websites and advertising aimed at the province to be available in French, so the funnel, the ads and the follow-up all need French versions.",
        industries: ["dental", "home-improvement", "real-estate", "financial-advisors"],
        qa: { q: "Does a Montreal funnel have to be in French?", a: "Yes, a French version is required for commercial content aimed at Quebec, and it should be at least as prominent as any English version. You will need French copy from your team or a native copywriter, and we build the pages and follow-up around it. This is general information, not legal advice." },
      },
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    short: "Germany",
    currency: "euros",
    intro:
      "Sales funnels, lead generation funnels and follow-up automation for businesses selling in Germany, built around German consent rules, with double opt-in and a legal notice on every page.",
    introMore: {
      q: "Do you write the funnel in German?",
      a: "Our team writes in English. A funnel for German buyers needs native German copy, so you bring it from your team or a native copywriter and we build the pages, the tracking, the CRM and the follow-up around it. Funnels for English-speaking audiences in Germany are written by us.",
    },
    problems: [
      { title: "Double opt-in is the standard", body: "German competition law requires prior express consent for marketing emails and texts, and double opt-in is the accepted way to prove it. Every lead confirms their address before any follow-up is sent." },
      { title: "A legal notice is mandatory", body: "Commercial websites in Germany need an Impressum, a legal notice with the company's details, that is easy to reach from every page. Landing pages are included." },
      { title: "Cookies need consent first", body: "Tracking and advertising cookies may only load after the visitor agrees. The consent banner is set up before the ad pixel, otherwise the page breaks the rules and the tracking data is unreliable." },
    ],
    faq: [
      { q: "Do you build funnels for the German market?", a: "Yes. We build the pages, tracking, CRM and follow-up remotely. For German-language funnels you supply the German copy, and we build everything around it." },
      { q: "Is SMS and email follow-up allowed in Germany?", a: "Yes, with prior express consent, which in practice means double opt-in. The data protection rules of the GDPR also apply to every lead you collect. This is general information, not legal advice." },
      { q: "What does a funnel cost for a business in Germany?", a: "Our published funnel packages are priced in US dollars, from $1,497 to $4,997. Ad spend and software are paid separately." },
    ],
    places: [
      {
        slug: "berlin",
        name: "Berlin",
        kind: "city",
        market:
          "Berlin is Germany's capital and largest city, with the country's biggest startup scene and a large international, English-speaking population. Coaching, software and service offers can often run in English here, which is unusual for Germany.",
        industries: ["real-estate", "dental", "financial-advisors", "home-improvement"],
        qa: { q: "Can a funnel in Berlin run in English?", a: "For startups, international professionals and many coaching offers, yes. For local trades and most consumer services, German is still expected. The audience decides the language, not the city." },
      },
      {
        slug: "munich",
        name: "Munich",
        kind: "city",
        market:
          "Munich is one of the wealthiest cities in Germany and has its highest property prices, with large employers in car making, engineering and insurance. High-value services such as financial advice, property and private health do well, and buyers expect a polished, formal presentation.",
        industries: ["financial-advisors", "real-estate", "dental", "insurance"],
        qa: { q: "What do Munich buyers expect from a landing page?", a: "Clear credentials, exact pricing or a clear way to get it, and a formal tone. Proof such as qualifications, memberships and client references carries more weight than urgency." },
      },
      {
        slug: "hamburg",
        name: "Hamburg",
        kind: "city",
        market:
          "Hamburg is Germany's second largest city and home to its largest port, with strong trade, logistics and media sectors. Business to business services, property and home services all have a large local market.",
        industries: ["real-estate", "home-improvement", "insurance", "financial-advisors"],
        qa: { q: "Do you build business to business funnels for Hamburg companies?", a: "Yes. For business to business offers the funnel usually leads to an application or a booked call, with follow-up by email. Double opt-in still applies before any marketing email is sent." },
      },
      {
        slug: "frankfurt",
        name: "Frankfurt",
        kind: "city",
        market:
          "Frankfurt is Germany's financial centre and the home of the European Central Bank, with a large international workforce. Financial, legal and relocation services are strong, and many professional audiences here can be reached in English as well as German.",
        industries: ["financial-advisors", "insurance", "real-estate", "dental"],
        qa: { q: "Are there extra rules for financial offers in Frankfurt?", a: "Financial services are regulated across Germany, not only in Frankfurt, and advertising for them has to be accurate and not misleading. Have your compliance team approve the copy before the funnel goes live. This is general information, not legal advice." },
      },
    ],
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    short: "the UAE",
    currency: "UAE dirhams",
    intro:
      "Sales funnels, lead generation funnels and follow-up automation for businesses in Dubai, Abu Dhabi and the wider UAE, with WhatsApp follow-up and pages in English or Arabic.",
    introMore: {
      q: "Do you build funnels in Arabic?",
      a: "Our team writes in English, which is widely used for business in the UAE. For Arabic pages you supply the Arabic copy from your team or a native copywriter, and we build the right-to-left pages, the tracking, the CRM and the follow-up around it.",
    },
    problems: [
      { title: "WhatsApp is the main channel", body: "Most buyers in the UAE expect to reply on WhatsApp, not by email. The follow-up is built around WhatsApp first, with calls and email as support." },
      { title: "Marketing texts are regulated", body: "The Telecommunications and Digital Government Regulatory Authority sets rules for marketing texts, including consent, a registered sender name, an opt-out and limits on the hours they can be sent. Follow-up is scheduled inside those rules." },
      { title: "Property ads need a permit", body: "In Dubai, property advertising needs a permit from the Dubai Land Department, and the permit number has to appear in the ad. Real estate funnels are planned with that step included." },
    ],
    faq: [
      { q: "Do you build funnels for businesses in the UAE?", a: "Yes. We build the pages, tracking, CRM and follow-up remotely, with WhatsApp as the main follow-up channel." },
      { q: "Can follow-up run on WhatsApp instead of SMS?", a: "Yes. WhatsApp follow-up is set up through the WhatsApp Business platform, which requires people to opt in and uses approved message templates for the first message." },
      { q: "What does a funnel cost for a UAE business?", a: "Our published funnel packages are priced in US dollars, from $1,497 to $4,997. Ad spend and software are paid separately. The dirham is pegged to the US dollar, so the price in dirhams does not move much." },
    ],
    places: [
      {
        slug: "dubai",
        name: "Dubai",
        kind: "city",
        market:
          "Dubai is the commercial centre of the UAE, with a very large expatriate population and one of the busiest property markets in the region. Real estate, clinics, coaching and business services all advertise heavily, and many leads come from buyers outside the country.",
        industries: ["real-estate", "med-spa", "dental", "financial-advisors"],
        qa: { q: "What is different about real estate funnels in Dubai?", a: "Property ads need a permit from the Dubai Land Department, many buyers are overseas, and almost all follow-up happens on WhatsApp. The funnel qualifies by budget and timeline first, because enquiry volume is high and many enquiries are only browsing." },
      },
      {
        slug: "abu-dhabi",
        name: "Abu Dhabi",
        kind: "city",
        market:
          "Abu Dhabi is the capital of the UAE and the centre of its government and energy sectors. The market is smaller and more formal than Dubai, with strong demand for professional services, private health and property.",
        industries: ["real-estate", "dental", "financial-advisors", "med-spa"],
        qa: { q: "Should Abu Dhabi and Dubai share one campaign?", a: "Usually not. The audiences, the offers and the property rules differ between the two emirates, so we run them as separate campaigns that feed the same CRM." },
      },
    ],
  },
];

const STEPS: Landing["steps"] = [
  { title: "Map the offer", body: "We agree on one audience, one offer and one next step, and check the local rules for forms and follow-up before anything is designed.", points: ["One audience and one offer", "Local consent wording", "Target cost per booked call"] },
  { title: "Build the funnel", body: "Copy, design and build of the pages, with the form, calendar or checkout connected and tracking in place.", points: ["Copy and design", "Form, calendar or checkout", "Tracking set up"] },
  { title: "Connect the follow-up", body: "CRM pipeline plus email and text or WhatsApp follow-up, so every new lead gets a reply quickly and is tracked to a result.", points: ["CRM pipeline", "Fast first reply", "Reminders and no-show recovery"] },
  { title: "Launch and improve", body: "The funnel goes live on real traffic. We read the numbers step by step and fix the weakest step first.", points: ["Live on real traffic", "Numbers per step", "Weakest step fixed first"] },
];

type PlaceDetail = Pick<Place, "name" | "kind" | "market" | "industries" | "qa"> & { sections: NonNullable<Landing["sections"]>; faq: { q: string; a: string }[] };
const PLACE_DETAIL = DETAIL as unknown as Record<string, PlaceDetail>;

/** Base places plus the places that exist only in the detail file, each with its own sections and questions. */
export const COUNTRIES: Country[] = BASE_COUNTRIES.map((c) => {
  const known = new Set(c.places.map((p) => p.slug));
  const added: Place[] = Object.entries(PLACE_DETAIL)
    .filter(([key]) => key.startsWith(`${c.slug}/`) && !known.has(key.split("/")[1]))
    .map(([key, d]) => ({ slug: key.split("/")[1], name: d.name, kind: d.kind, market: d.market, industries: d.industries, qa: d.qa }));
  return {
    ...c,
    places: [...c.places, ...added].map((p) => {
      const d = PLACE_DETAIL[`${c.slug}/${p.slug}`];
      return d ? { ...p, sections: d.sections, faq: d.faq } : p;
    }),
  };
});

const industryName = (slug: string) => INDUSTRIES.find((i) => i.slug === slug)?.name ?? slug;

const CASE: NonNullable<Landing["caseResult"]> = {
  eyebrow: "Case result",
  title: "One offer, $1.52M in 19 months",
  body: "A VSL funnel with automated email and SMS follow-up took one high-ticket offer to $1,520,000 in 19 months. The full breakdown is published.",
  metrics: [
    { value: "$1.52M", label: "Revenue · one offer" },
    { value: "19", label: "Months" },
    { value: "VSL", label: "Funnel in front" },
    { value: "Auto", label: "Email and SMS follow-up" },
  ],
  href: "/cases/1-52m-case-study",
  linkLabel: "Read the $1.52M case study",
};

const clip = (s: string, n: number) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n)));

/** A place has its own page when it has a published receipt from that market or its own detailed content. */
export const keepsOwnPage = (p: Place) => Boolean(p.receipts?.length || p.sections?.length);

/**
 * Only places with a published receipt from that market are offered to search engines (SEO audit, 16 Dec 2026).
 * The other place pages stay live for visitors and links, but carry noindex and are left out of the sitemap,
 * because Google treated them as duplicates of their country page.
 */
export const indexablePlace = (p: Place) => Boolean(p.receipts?.length);

/** Builds the landing page data for a country, or for a place inside it. */
export function locationLanding(c: Country, p?: Place): Landing {
  const where = p ? p.name : c.name;
  const inWhere = p ? p.name : c.short.replace(/^the /, "the ");
  // Only link industries with an indexable page (sister-site teasers carry noindex).
  const active = (s: string) => !INDUSTRIES.find((i) => i.slug === s)?.partner;
  const industries = (p ? p.industries : Array.from(new Set(c.places.flatMap((x) => x.industries)))).filter(active).slice(0, 6);
  const shortName = p ? p.name : c.short;
  const receipts = p ? p.receipts : c.receipts;
  return {
    slug: p ? p.slug : c.slug,
    name: where,
    keyword: `sales funnels in ${inWhere}`,
    metaTitle: `Sales Funnels in ${shortName}: Lead Generation | MDF`,
    metaDescription: clip(
      p
        ? `Sales funnels, lead generation and follow-up automation for ${p.name} businesses. Built for local rules and channels. Funnel packages from $1,497.`
        : `Sales funnels, lead generation and follow-up automation for businesses in ${c.short}. Built for local consent rules. Funnel packages from $1,497.`,
      158,
    ),
    eyebrow: `Sales funnels · ${where}`,
    h1: p ? `Sales Funnels and Lead Generation for ${p.name} Businesses` : `Sales Funnels and Lead Generation for Businesses in ${c.short.replace(/^the /, "the ")}`,
    intro: p ? `${p.market}` : c.intro,
    introMore: p ? p.qa : c.introMore,
    stats: receipts?.length
      ? [
          ...receipts.slice(0, 2).map((r) => ({ value: r.figure.replace(/ (won|leads)$/, ""), label: r.label })),
          { value: "40", label: "Verified receipts on this site" },
          { value: "$1,497", label: "Funnel packages from" },
          { value: "$1.52M", label: "One offer · 19 months" },
        ].slice(0, 4)
      : [
          { value: "$1.52M", label: "One offer · 19 months" },
          { value: "13,630", label: "Low ticket sales · one funnel" },
          { value: "40", label: "Verified receipts" },
          { value: "$1,497", label: "Funnel packages from" },
        ],
    receipts,
    regions: p ? undefined : c.places.map((x) => ({ title: x.name, body: keepsOwnPage(x) ? `${x.market} [Funnels for ${x.name} businesses](/locations/${c.slug}/${x.slug}).` : x.market })),
    receiptsIntro: p ? p.receiptsIntro : c.receiptsIntro,
    sections: p?.sections,
    caseResult: CASE,
    problemsTitle: `What is different about funnels in ${c.short}`,
    problems: c.problems,
    steps: STEPS,
    extra: {
      title: `Industries we build funnels for in ${p ? p.name : c.short}`,
      items: [
        ...industries.map((s) => `[${industryName(s)} lead generation](/lead-generation/${s})`),
        "[Sales funnels for coaches and consultants](/services/sales-funnels-for-coaches)",
      ],
    },
    calculator: {
      defaults: { budget: 2000, cpl: 13.5, book: 25, close: 20, value: 3000 },
      note: `Cost per lead defaults to the $13.50 median of our published receipts, most of which are US accounts. The other values are example inputs. Enter your own numbers in ${c.currency}; the maths is the same.`,
      valueLabel: "Average customer value",
    },
    faq: [
      ...(p ? [p.qa, ...(p.faq ?? [])] : []),
      ...(p?.faq?.length ? c.faq.slice(0, 2) : c.faq),
      ...(p ? [] : c.places.filter((x) => !keepsOwnPage(x)).map((x) => x.qa)),
      {
        q: `How do we start working together from ${p ? p.name : c.short}?`,
        a: "Send the form on this page or book a strategy call. We review your offer, your current funnel and your follow-up, and reply with what we would build and what it should cost.",
      },
    ],
    related: ["/services/done-for-you-sales-funnels", "/lead-generation", "/services/marketing-automation-agency", "/work-proof", "/cases", "/services/landing-page-design"],
  };
}

export const getCountry = (slug: string) => COUNTRIES.find((c) => c.slug === slug);
export const countryPath = (c: Country) => `/locations/${c.slug}`;
export const placePath = (c: Country, p: Place) => `/locations/${c.slug}/${p.slug}`;
