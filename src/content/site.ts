/**
 * Site-wide settings: navigation, contact details, the shared call to action.
 *
 * Values marked PENDING are placeholders until the founders supply them.
 * Search the codebase for "PENDING" to list them.
 */

export type NavItem = { label: string; href: string };

export const site = {
  name: "Acceleret",
  url: "https://acceleret.com",
  tagline: "Build > Automate > Accelerate",

  nav: [
    { label: "Services", href: "/services" },
    { label: "How we work", href: "/how-we-work" },
    { label: "Products", href: "/products" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],

  companyLinks: [
    { label: "How we work", href: "/how-we-work" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Who we are", href: "/team" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
  ] satisfies NavItem[],

  /**
   * Primary CTA everywhere: the founders' Google Calendar booking page, which
   * shows each visitor the open slots in their own time zone. Opens in a new tab
   * (src/components/BookingLink.tsx). The contact form stays at /contact.
   */
  primaryCta: { label: "Book a call", href: "https://calendar.app.google/MKBYRMV8bK42tfZb7" },
  /** Long form of the CTA, used where there is room. */
  primaryCtaLong: "Book a 30-minute call",
  /** The hours set on the booking page, in India time. Keep in step with Google Calendar. */
  callHours: "Monday to Saturday, 8:00am to 2:00am India time",
  /** Reply time promised for email, WhatsApp and the contact form. */
  replyPromise: "We reply within one business day.",

  contact: {
    email: "support@acceleret.com",
    addressLine: "908 International Wealth Center, Vesu VIP Road",
    city: "Surat",
    region: "Gujarat",
    country: "India",
    /** Company phone, display format. Empty hides it. */
    phone: "+91 84900 27163",
    /** WhatsApp Business number, digits only with country code. */
    whatsappNumber: "918490027163",
    whatsappMessage: "Hi Acceleret, I'd like to talk about how our operations run today.",
    /** Company social profiles. Empty hides the icon. */
    linkedin: "https://www.linkedin.com/company/acceleret/",
    instagram: "https://www.instagram.com/acceleret.labs/",
    facebook: "https://www.facebook.com/share/1Ei1dpTV2x/",
  },

  ctaBand: {
    heading: "Tell us what runs on WhatsApp, email and Excel today.",
    sub: "Book a 30-minute call with a founder, in your time zone. We'll tell you what we'd build, what we wouldn't, and whether it's worth building at all.",
    button: "Book a 30-minute call",
  },

  copyright: "© 2026 Acceleret. Built in Surat.",

  /**
   * While true, slots still waiting on founder content (partner, photos,
   * merger line, sample case studies) are shown with a "Pending" marker so
   * they can be reviewed. Set to false before launch to hide them.
   */
  showPending: false,
};

/** WhatsApp click-to-chat link, or null until the number is supplied. */
export function whatsappHref(): string | null {
  const { whatsappNumber, whatsappMessage } = site.contact;
  if (!whatsappNumber) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
}

export function phoneHref(): string | null {
  const digits = site.contact.phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}

export function addressText() {
  const { addressLine, city, region } = site.contact;
  return [addressLine, `${city}, ${region}`].filter(Boolean).join(", ");
}
