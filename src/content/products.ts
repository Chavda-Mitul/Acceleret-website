/**
 * Products (brief §4 Products). The card is driven entirely by this file.
 *
 * PENDING: the product's final name, logo and link. Swap these three:
 *   name — shown on the card and in the button ("Visit <name>")
 *   logo — path to an image in /public (e.g. "/products/travel-crm.svg"); empty shows the name as a wordmark
 *   url  — the product site; the button opens it in a new tab. Empty disables the button.
 */

export type Product = {
  name: string;
  logo: string;
  url: string;
  line: string;
  /** The stages the product covers, drawn as its diagram. From the product line. */
  flow: string[];
  pending?: boolean;
};

export const productsIntro = "Alongside custom work, we build products of our own.";

export const products: Product[] = [
  {
    /** Named and described as in daily use: confirmed by the founders, 21 Dec 2026. */
    name: "Kliently",
    /** No logo file supplied yet, so the name is shown as a wordmark. */
    logo: "",
    url: "https://kliently.in",
    line: "Kliently is our CRM for travel agencies, built inside a working agency whose team uses it every day. Enquiries, quotes, portal prices, bookings and payments in one place.",
    flow: ["Enquiries", "Quotes", "Bookings", "Payments", "Follow-ups"],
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
