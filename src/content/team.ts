/**
 * "Who we are" (brief §4 Home section 6).
 *
 * Founder roles, photos and LinkedIn profiles confirmed by the founders on
 * 21 Dec 2026 (roles as in the company profile). The partner slot stays
 * pending and hidden: partner names are kept off the site.
 */

export type Person = {
  name: string;
  role: string;
  line: string;
  /** Path under /public, e.g. "/team/shivanshu.jpg". */
  photo?: string;
  /** Public LinkedIn profile. Empty hides the link. */
  linkedin?: string;
  /** Still waiting on founder content. Hidden when site.showPending is false. */
  pending?: boolean;
};

/**
 * The line under "Who we are". It also explains the company's history, so
 * earlier work under Innodify reads as the same team's.
 */
export const mergerLine =
  "Acceleret is led by co-founders Shivanshu Mishra and Abhishek Mishra, with a team of 25+ in Surat. Shivanshu has been building software businesses since 2020: Techgeekz, then Innodify, now Acceleret.";

export const people: Person[] = [
  {
    name: "Shivanshu Mishra",
    role: "Co-founder",
    line: "Leads clients and operations.",
    photo: "/team/shivanshu-mishra.webp",
    linkedin: "https://www.linkedin.com/in/theshivanshumishra/",
  },
  {
    name: "Abhishek Mishra",
    role: "Co-founder",
    line: "Leads engineering and product.",
    photo: "/team/abhishek-mishra.webp",
    linkedin: "https://www.linkedin.com/in/theabhishekmishra/",
  },
  {
    name: "Partner name",
    role: "Partner",
    line: "One line, pending.",
    pending: true,
  },
];
