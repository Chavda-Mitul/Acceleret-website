import { seo } from "@/content/seo";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { markets } from "@/content/international";
import { people } from "@/content/team";

/*
 * schema.org structured data: the same facts the pages show, in the form search
 * engines read. Rendered by <JsonLd>.
 *
 * The company is one entity with one `@id`. Every other piece (a service, a case
 * study, an article) names it as provider or publisher through `organizationRef`,
 * so a search engine joins them into one picture instead of nine unrelated ones.
 * Only state what a page shows: Google ignores, and can penalise, markup for
 * things a visitor can't see.
 */

/** The markets the trust block names on Home, without "the" ("UK", "Gulf"). */
const areaServed = () => markets.map((m) => m.replace(/^the /, ""));

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;
const LOGO = `${site.url}/logo.svg`;

/** The company, by reference. Name and URL are repeated for readers that don't follow `@id`. */
const organizationRef = { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url };

const sameAs = () => [site.contact.linkedin, site.contact.instagram, site.contact.facebook].filter(Boolean);

function postalAddress() {
  const { contact } = site;
  return {
    "@type": "PostalAddress",
    ...(contact.addressLine ? { streetAddress: contact.addressLine } : {}),
    addressLocality: contact.city,
    addressRegion: contact.region,
    addressCountry: "IN",
  };
}

const founders = () => people.filter((p) => p.role === "Co-founder" && !p.pending);

/** schema.org Organization, on Home (brief §6): who the company is, where, and what it does. */
export function organizationJsonLd() {
  const { contact } = site;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: LOGO,
    image: LOGO,
    description: seo.home.description,
    email: contact.email,
    ...(contact.phone ? { telephone: contact.phone } : {}),
    slogan: site.tagline,
    address: postalAddress(),
    areaServed: areaServed(),
    knowsAbout: services.map((s) => s.title),
    founder: founders().map((p) => ({ "@type": "Person", name: p.name, ...(p.linkedin ? { sameAs: p.linkedin } : {}) })),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: contact.email,
      ...(contact.phone ? { telephone: contact.phone } : {}),
      areaServed: areaServed(),
    },
    ...(sameAs().length ? { sameAs: sameAs() } : {}),
  };
}

/** schema.org LocalBusiness, on Contact (brief §6): the office, for local search and maps. */
export function localBusinessJsonLd() {
  const { contact } = site;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#office`,
    name: site.name,
    url: `${site.url}/contact`,
    image: LOGO,
    description: seo.contact.description,
    email: contact.email,
    ...(contact.phone ? { telephone: contact.phone } : {}),
    address: postalAddress(),
    areaServed: areaServed(),
    parentOrganization: organizationRef,
    ...(sameAs().length ? { sameAs: sameAs() } : {}),
  };
}

/** schema.org WebSite, on Home: names the site for search results. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: site.url,
    inLanguage: "en-IN",
    publisher: organizationRef,
  };
}

/** schema.org BreadcrumbList. `trail` runs from the top level down; Home is added first. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${site.url}${t.path}`,
    })),
  };
}

/** schema.org Service for each of the six, on /services. Each one's URL is its section there. */
export function servicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        "@id": `${site.url}/services#${s.id}`,
        name: s.title,
        serviceType: s.title,
        description: s.body,
        url: `${site.url}/services#${s.id}`,
        provider: organizationRef,
        areaServed: areaServed(),
      },
    })),
  };
}

/** The case studies as a list, on /case-studies, in the order the page shows them. */
export function caseStudyListJsonLd(studies: { title: string; slug: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seo.work.title,
    description: seo.work.description,
    url: `${site.url}/case-studies`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: studies.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.title,
        url: `${site.url}/case-studies/${c.slug}`,
      })),
    },
  };
}

/** schema.org Article, on each case study. Dates, image and tags come from the CMS. */
export function caseStudyJsonLd(study: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  modifiedAt: string;
  image?: string | null;
  tags?: string[] | null;
}) {
  const url = `${site.url}${study.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: study.publishedAt,
    dateModified: study.modifiedAt,
    author: organizationRef,
    publisher: { ...organizationRef, logo: LOGO },
    ...(study.image ? { image: study.image } : {}),
    articleSection: "Case studies",
    ...(study.tags?.length ? { keywords: study.tags.join(", ") } : {}),
    inLanguage: "en-IN",
  };
}

/** schema.org AboutPage with the people on it, on /team. */
export function teamJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: seo.team.title,
    description: seo.team.description,
    url: `${site.url}/team`,
    isPartOf: { "@id": WEBSITE_ID },
    about: organizationRef,
    mainEntity: people
      .filter((p) => !p.pending)
      .map((p) => ({
        "@type": "Person",
        name: p.name,
        jobTitle: p.role,
        description: p.line,
        ...(p.linkedin ? { sameAs: p.linkedin } : {}),
        worksFor: organizationRef,
      })),
  };
}

/** schema.org Blog with its newest articles, on /blog. */
export function blogJsonLd(posts: { title: string; slug: string; publishedAt?: string | null }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site.url}/blog#blog`,
    name: `${site.name} blog`,
    description: seo.blog.description,
    url: `${site.url}/blog`,
    inLanguage: "en-IN",
    publisher: organizationRef,
    blogPost: posts.slice(0, 20).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${site.url}/blog/${p.slug}`,
      ...(p.publishedAt ? { datePublished: p.publishedAt } : {}),
    })),
  };
}

/** schema.org BlogPosting, on each article. Dates and image come from the CMS. */
export function blogPostingJsonLd(post: {
  title: string;
  description: string;
  path: string;
  publishedAt?: string | null;
  modifiedAt: string;
  author?: string | null;
  image?: string | null;
  section?: string | null;
  tags?: string[] | null;
}) {
  const url = `${site.url}${post.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    dateModified: post.modifiedAt,
    author: post.author ? { "@type": "Person", name: post.author } : organizationRef,
    publisher: { ...organizationRef, logo: LOGO },
    ...(post.image ? { image: post.image } : {}),
    ...(post.section ? { articleSection: post.section } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
    inLanguage: "en-IN",
  };
}

/** schema.org FAQPage, from the FAQ blocks in an article. */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}
