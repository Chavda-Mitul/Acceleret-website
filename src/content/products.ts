/**
 * Products (brief §4 Products). The page is driven entirely by this file.
 *
 * Kliently's details come from its own site, kliently.in (read 30 Dec 2026).
 * Prices and the partner agency's name stay off this page on purpose
 * (knowledge-base/content.md); `pricingUrl` links to the live prices instead.
 *
 * PENDING: the product's final name, logo and link. Swap these three:
 *   name — shown on the card and in the button ("Visit <name>")
 *   logo — path to an image in /public (e.g. "/products/travel-crm.svg"); empty shows the name as a wordmark
 *   url  — the product site; the button opens it in a new tab. Empty disables the button.
 */

export type ProductFeature = {
  title: string;
  body: string;
  /** A real screen, in /public/products/<product>. Sample data only, never a client's. */
  image: { src: string; alt: string; width: number; height: number };
};

export type Product = {
  name: string;
  logo: string;
  url: string;
  line: string;
  /** The stages the product covers, drawn as its diagram. From the product line. */
  flow: string[];
  /** The main things it does, each beside a screenshot. */
  features: ProductFeature[];
  /** Everything else worth naming, without a picture. */
  also: { title: string; body: string }[];
  /** Who it is for, where it runs, and other plain facts a buyer asks first. */
  facts: { label: string; value: string }[];
  demoUrl?: string;
  pricingUrl?: string;
  pending?: boolean;
};

/** The page heading, also on its share image. */
export const productsIntro = "Alongside custom work, we build products.";

export const products: Product[] = [
  {
    /** Named and described as in daily use: confirmed by the founders, 21 Dec 2026. */
    name: "Kliently",
    /** No logo file supplied yet, so the name is shown as a wordmark. */
    logo: "",
    url: "https://kliently.in",
    line: "Kliently is our CRM for travel agencies, built inside a working agency whose team uses it every day. Enquiries, quotes, portal prices, bookings and payments in one place.",
    flow: ["Enquiries", "Quotes", "Bookings", "Payments", "Follow-ups"],
    features: [
      {
        title: "One WhatsApp inbox for the whole office",
        body: "Every chat on the agency's number sits next to that client and their enquiry. Tick the messages that matter, press Make enquiry, and AI fills in who, where and when, from English, Hindi or Hinglish.",
        image: {
          src: "/products/kliently/whatsapp.webp",
          alt: "Kliently's WhatsApp inbox: client chats on the left, each tagged with its enquiry, and an open chat with a quotation PDF and a Make enquiry button",
          width: 1600,
          height: 1188,
        },
      },
      {
        title: "Every portal price in one list",
        body: "Kliently searches the hotel and flight portals an agency already has accounts with, and puts the prices side by side with their cancellation terms. The booking itself still happens on the portal.",
        image: {
          src: "/products/kliently/hotel-search-results.webp",
          alt: "Hotel search in Kliently: each hotel is one card showing the price from every portal account, with the cheapest marked",
          width: 1600,
          height: 949,
        },
      },
      {
        title: "Quotes a client can accept on their phone",
        body: "Build a quote from the trip, or start from a supplier's PDF. It goes out under the agency's own logo by link, PDF, email or WhatsApp, and the client accepts on the link. Nothing is sent until someone presses send.",
        image: {
          src: "/products/kliently/quotation-build.webp",
          alt: "Building a quotation in Kliently: the price of each service on the left and a live preview of the client's PDF on the right",
          width: 1600,
          height: 1111,
        },
      },
      {
        title: "The booking and its money on one page",
        body: "Voucher, payments, GST invoice and what is still to collect, together. Cost and profit show only to the roles allowed to see them.",
        image: {
          src: "/products/kliently/booking.webp",
          alt: "A booking in Kliently: the trip and supplier, the payments received, the balance still to collect, and buttons for the voucher and GST invoice",
          width: 1600,
          height: 1188,
        },
      },
    ],
    also: [
      {
        title: "Visa and passport desk",
        body: "Checklists, papers, appointments, and each passport's trip to the embassy and back.",
      },
      {
        title: "Smart packages",
        body: "Day-by-day trips priced from the agency's own rates, in Standard, Deluxe and Luxury plans.",
      },
      {
        title: "AI trip planner",
        body: "Drafts the days from the enquiry, then runs checks on the plan.",
      },
      {
        title: "Accounts and GST",
        body: "Payments, bills and invoices post to the books on their own, with GST summaries and a Tally file for the accountant.",
      },
      {
        title: "Client profiles",
        body: "One profile per person, with family, companies, and passports read from a scan and checked by staff.",
      },
      {
        title: "Dashboards and reports",
        body: "Each role opens on its own day. Reports export to Excel in one click.",
      },
    ],
    facts: [
      {
        label: "Who it's for",
        value: "Travel agencies in India: small agencies, tour operators, visa consultants, B2B agents and corporate travel.",
      },
      {
        label: "Where it runs",
        value: "In the browser, on a computer or a phone. Portal search runs in the Kliently desktop app, for Windows and Apple-chip Macs.",
      },
      {
        label: "Where the data lives",
        value: "On a server in Bangalore, backed up every night. Each agency's data is kept apart in the database itself.",
      },
      {
        label: "How to try it",
        value: "Book a 30-minute demo, on sample data or on one of your own enquiries.",
      },
    ],
    demoUrl: "https://kliently.in/demo",
    pricingUrl: "https://kliently.in/pricing",
  },
];

/** Button label: "Visit [name].com" per the brief, using the URL's host once known. */
export function productButtonLabel(p: Product) {
  if (!p.url) return `Visit ${p.name}`;
  try {
    return `Visit ${new URL(p.url).host.replace(/^www\./, "")}`;
  } catch {
    return `Visit ${p.name}`;
  }
}
