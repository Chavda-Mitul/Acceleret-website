/**
 * The six services. Copy is from the brief (§4 Home section 3 and Services).
 * - `id` is the anchor on /services (e.g. /services#crm)
 * - `short` is the one-liner used on Home
 * - `caseTags` are the case-study tags (/admin → Case studies → Tags) that mean
 *   this service. A case study carrying one links to the service, and the service
 *   links back to it (src/lib/work.ts). Matching ignores capitals.
 */

export type ServiceId = "crm" | "erp" | "automation" | "ai" | "portals" | "integrations";

export type Service = {
  id: ServiceId;
  title: string;
  short: string;
  body: string;
  typicalFor: string;
  examples: string[];
  caseTags: string[];
};

export const servicesIntro =
  "We don't sell a product list; we build what your operation needs. These are the shapes that work usually takes.";

export const services: Service[] = [
  {
    id: "crm",
    title: "CRM systems",
    short: "Every enquiry, customer and follow-up in one place",
    body: "Every enquiry, customer, quote and follow-up in one place, built around your sales process rather than a generic pipeline.",
    typicalFor: "Businesses losing enquiries between WhatsApp, email and the sales team.",
    examples: [
      "Enquiries from WhatsApp, email, web and phone, captured in one place",
      "Quotation and follow-up tracking",
      "Customer history visible to everyone who needs it",
    ],
    caseTags: ["CRM"],
  },
  {
    id: "erp",
    title: "ERP systems",
    short: "Operations, inventory, billing and reporting connected",
    body: "Operations, inventory, purchasing, billing and reporting connected, so the numbers in the report are the numbers on the floor.",
    typicalFor: "Businesses that have outgrown Tally, QuickBooks, Xero or Sage, and the spreadsheet holding it all together.",
    examples: ["Order-to-invoice flow", "Stock and purchase tracking", "Owner dashboards"],
    caseTags: ["ERP"],
  },
  {
    id: "automation",
    title: "Workflow automation",
    short: "The manual steps removed, the handoffs made automatic",
    body: "We find the steps your team does by hand every day — retyping, forwarding, reminding, reconciling — and make them happen on their own.",
    typicalFor: "Any business where “someone has to remember to” is part of the process.",
    examples: [
      "Automatic follow-ups and reminders",
      "Document generation",
      "Approvals that move without chasing",
    ],
    caseTags: ["Automation", "Workflow automation"],
  },
  {
    id: "ai",
    title: "AI-assisted processes",
    short: "AI where it removes work, not where it adds novelty",
    body: "AI inside the systems above, used where it removes work: drafting replies, classifying enquiries, summarising, extracting data from documents. We don't add AI for the label.",
    typicalFor: "Teams drowning in repetitive communication or paperwork.",
    examples: ["Enquiry triage", "Document reading", "Draft responses for review"],
    caseTags: ["AI"],
  },
  {
    id: "portals",
    title: "Web portals and apps",
    short: "For customers, vendors, field teams",
    body: "Portals and apps for the people outside your office: customers checking status, vendors submitting documents, field teams reporting from site.",
    typicalFor: "Businesses answering the same “where is my…” question all day.",
    examples: ["Customer status portal", "Vendor onboarding app", "Field-team reporting app"],
    caseTags: ["Mobile app", "Web app", "Website", "Portal", "Platform", "eCommerce"],
  },
  {
    id: "integrations",
    title: "Integrations",
    short: "Your existing tools talking to each other",
    body: "Your existing tools connected — accounting, messaging, payments, suppliers — so data is entered once.",
    typicalFor: "Businesses with five tools and no bridge between them.",
    examples: [
      "WhatsApp Business API",
      "Payment gateways",
      "Supplier and partner APIs",
      "Accounting software",
    ],
    caseTags: ["Integration", "Integrations"],
  },
];

/** The services a case study's tags name. Capitals and stray spaces don't matter. */
export function servicesForTags(tags: readonly string[] | null | undefined): Service[] {
  const named = new Set((tags ?? []).map((t) => t.trim().toLowerCase()));
  return services.filter((s) => s.caseTags.some((t) => named.has(t.toLowerCase())));
}
