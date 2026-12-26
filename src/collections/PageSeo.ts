import type { CollectionConfig } from "payload";
import { PAGES_TAG, revalidates } from "./revalidate";

/**
 * Search titles and descriptions for the fixed pages (/, /services, …), so they can
 * be changed at /admin without a deploy. An empty field shows the built-in text from
 * src/content/seo.ts (src/lib/page-seo.ts), which stays the default and the backup.
 *
 * One row per page. A migration adds the rows; the CMS can only fill them in, because
 * a new page needs code anyway. The limits match tests/e2e/seo.spec.ts.
 */
export const PageSeo: CollectionConfig = {
  slug: "page-seo",
  labels: { singular: "Page title", plural: "Page titles" },
  access: { create: () => false, delete: () => false },
  admin: {
    useAsTitle: "page",
    defaultColumns: ["page", "title", "description"],
    group: "Settings",
    description: "What Google shows for the main pages. Blog posts and case studies have their own SEO tab.",
  },
  defaultSort: "id",
  fields: [
    { name: "page", type: "text", required: true, unique: true, admin: { readOnly: true } },
    {
      name: "title",
      type: "text",
      maxLength: 60,
      admin: { description: "The blue link on Google, up to 60 characters. End it with “| Acceleret”. Empty: the built-in title." },
    },
    {
      name: "description",
      type: "textarea",
      maxLength: 160,
      admin: { description: "The grey text under the link, 120 to 160 characters. Empty: the built-in description." },
    },
  ],
  hooks: revalidates(PAGES_TAG),
};
