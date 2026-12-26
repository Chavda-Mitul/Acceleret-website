/**
 * Copy for buyers outside India: the trust block under the hero, the time-zone
 * section and the FAQ. From the international copy pack (17 Dec 2026), with
 * every fact confirmed by the founders on 21 Dec 2026. Do not add a number,
 * promise or certification here that the founders have not confirmed.
 */
import { site } from "./site";

/**
 * Where we take clients, as the trust block says it. The structured data's
 * `areaServed` (src/lib/schema.ts) reads the same list, so search engines are
 * told what visitors read. Change it here and both follow.
 */
export const markets = ["India", "North America", "the UK", "Europe", "the Gulf"];

/** "India, North America, the UK, Europe and the Gulf". */
const marketList = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(markets);

export const trust = {
  heading: "Built in Surat. Now onboarding international clients.",
  body: `Custom CRM, ERP and automation for operations teams in ${marketList} that have outgrown spreadsheets, chat threads and off-the-shelf software. Founder-led delivery, working software every week, and the code and data are yours.`,
  facts: [
    { value: "Hundreds", label: "projects delivered" },
    { value: "Since 2020", label: "building software" },
    { value: "25+", label: "people in Surat" },
    { value: "NDA", label: "signed before discovery, ours or yours" },
    { value: "Yours", label: "code and data, on final payment" },
  ],
};

export type ZoneRow = { city: string; zone: string; live: string };

export const timeZones = {
  heading: "Remote embed, not remote guessing.",
  body: [
    "“Embed” doesn't mean we need to sit in your office. Outside Surat, we work inside your operation remotely: we join your Slack, Microsoft Teams or WhatsApp groups, sit in on your weekly ops call over Google Meet or Zoom, and map the workflow with the people who do the work.",
    "Then we build in weekly increments. You see working software every week, not a status deck, and you can see the code while it is being built.",
  ],
  hours: `Calls run ${site.callHours}. The booking page shows the open slots in your own time zone.`,
  /*
   * Derived from the booking hours, 08:00–02:00 IST (UTC+5:30, no daylight saving):
   * Dubai UTC+4, London UTC+0 / +1 (BST), Eastern Time UTC−5 / −4 (EDT).
   */
  rows: [
    { city: "Dubai", zone: "GST", live: "Your whole working day" },
    { city: "London", zone: "GMT / BST", live: "Your whole working day" },
    { city: "New York, Toronto", zone: "ET", live: "9:00am to 3:30pm (to 4:30pm in summer)" },
  ] satisfies ZoneRow[],
  message: `Outside those hours, message us any time on email or WhatsApp. ${site.replyPromise}`,
};

export type FaqItem = { id: string; question: string; answer: string };

export const faqHeading = "Questions buyers ask us";

export const faq: FaqItem[] = [
  {
    id: "where",
    question: "Where are you based, and can you work with our time zone?",
    answer: `We are based in Surat, India, with a team of 25+, and we are now onboarding clients in North America, the UK, Europe and the Gulf. Calls run ${site.callHours}: that covers the whole working day in Dubai and London, and 9:00am to 3:30pm in New York and Toronto (to 4:30pm in summer). The booking page shows times in your own time zone.`,
  },
  {
    id: "communication",
    question: "How will we communicate day to day?",
    answer: `In your tools, not ours: Slack, Microsoft Teams or WhatsApp groups, with calls on Google Meet or Zoom. You see working software every week, so progress is something you can click, not something you take on trust. Message us any time; ${site.replyPromise.charAt(0).toLowerCase()}${site.replyPromise.slice(1)}`,
  },
  {
    id: "nda",
    question: "Will you sign an NDA?",
    answer: "Yes. We are happy to sign your NDA before discovery, or to provide ours.",
  },
  {
    id: "ownership",
    question: "Who owns the code and the data?",
    answer: "You do. On final payment, the code, documentation and data for your system pass to you. Until then the repositories stay with us, and you can see the code throughout the build.",
  },
  {
    id: "security",
    question: "How do you handle data security and GDPR?",
    answer: "We build with role-based access and audit trails, so each person sees only what their role allows and every change is recorded. For clients in the UK and EU we will sign a GDPR data processing agreement. We don't hold SOC 2 or ISO 27001 certification, and we won't imply that we do.",
  },
  {
    id: "support",
    question: "What happens after launch?",
    answer: "We stay on to run, maintain and extend the system. That is the “Run” in embed, map, build, run: the team that built it keeps it working as your business changes.",
  },
  {
    id: "off-the-shelf",
    question: "Why not just buy off-the-shelf software?",
    answer: "Sometimes you should, and we will tell you on the first call. Custom software earns its keep when your process is your advantage, or when you have outgrown the workarounds: enquiries in chat threads, numbers in spreadsheets, and follow-up that depends on one person's memory.",
  },
  {
    id: "start",
    question: "How quickly can we start?",
    answer: "A 30-minute call can usually be booked for the same day: the booking page needs four hours' notice. Build timelines are quoted after we have mapped your workflow, not guessed before it.",
  },
];

/** The shorter set shown on Home; the full list is on /how-we-work. */
export const homeFaqIds = ["where", "communication", "ownership", "security"];
