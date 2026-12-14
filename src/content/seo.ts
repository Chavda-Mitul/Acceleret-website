/**
 * Page titles and meta descriptions: the blue link and the grey text on Google.
 *
 * Each title leads with what the page is about, in the words people search with
 * ("custom software development", "CRM", "Surat"), and ends with the brand. Keep
 * titles under about 60 characters and descriptions between 120 and 160, or Google
 * cuts them off; tests/e2e/seo.spec.ts checks both. No two pages share a title.
 *
 * These replace the shorter titles supplied in the brief (§6), which named the
 * page but not its subject ("Services | Acceleret").
 */

export const seo = {
  home: {
    title: "Acceleret | Custom software, CRM & ERP development in Surat",
    description:
      "Custom software for your business: CRM, ERP, portals, apps and workflow automation, built on-site with your team. Surat-based. Book a 30-minute walkthrough.",
  },
  services: {
    title: "CRM, ERP & custom software development services | Acceleret",
    description:
      "Custom CRM and ERP systems, workflow automation, AI-assisted processes, web portals, apps and integrations, built by engineers who sit with your team first.",
  },
  howWeWork: {
    title: "Our custom software development process | Acceleret",
    description:
      "Embed, map, build, run: our four-stage software development process. An engineer sits with your team and maps the real workflow before any code is written.",
  },
  products: {
    title: "Travel agency CRM and software products | Acceleret",
    description:
      "Software products from Acceleret, starting with a CRM for travel agencies: enquiries, quotes, bookings, payments and follow-ups in one place.",
  },
  /** Names the kinds of project published in /admin → Case studies; reword it if that mix changes. */
  work: {
    title: "Software case studies: CRM, apps & eCommerce | Acceleret",
    description:
      "What we built and what changed: case studies in CRM, eCommerce, mobile apps and online platforms for real estate, jewellery, education and mobility businesses.",
  },
  team: {
    title: "About Acceleret | Custom software company in Surat",
    description:
      "Acceleret is a custom software studio in Surat, founded by Shivanshu Mishra and Abhishek Mishra. Meet the people who sit with your team and build your system.",
  },
  contact: {
    title: "Contact Acceleret, Surat | Book a 30-minute walkthrough",
    description:
      "Book a 30-minute operations walkthrough with Acceleret. Call, WhatsApp or email our Surat office and we'll tell you what we'd build and what we wouldn't.",
  },
  blog: {
    title: "Blog: notes on CRM, ERP and workflow automation | Acceleret",
    description:
      "Practical writing on CRM, ERP, workflow automation and custom software for growing businesses, from the Acceleret team in Surat.",
  },
  privacy: {
    title: "Privacy policy | Acceleret",
    description:
      "What the Acceleret contact form collects, how the details are used, who sees them, how long they are kept, and how to ask for them to be deleted.",
  },
} as const;

/**
 * Metadata merges shallowly, so a page that sets `openGraph` drops the root
 * layout's fields. Every page spreads this first to keep them.
 */
export const baseOpenGraph = { siteName: "Acceleret", locale: "en_IN", type: "website" } as const;

/** Google shows roughly this many characters of a title before cutting it off. */
const TITLE_ROOM = 60;

/**
 * A case study's title for search results, when its SEO tab is empty: the fullest
 * form that fits. It names the client when there is room
 * ("A jewellery mobile app: Salt & Glitz case study | Acceleret"), then says only
 * that it is a case study, and a long title keeps just the brand.
 */
export function caseStudyTitle(study: { title: string; client: string }) {
  const brandOnly = `${study.title} | Acceleret`;
  const forms = [`${study.title}: ${study.client} case study | Acceleret`, `${study.title} | Case study | Acceleret`];
  return forms.find((t) => t.length <= TITLE_ROOM) ?? brandOnly;
}
