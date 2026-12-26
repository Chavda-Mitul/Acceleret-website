import "server-only";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";
import { PAGES_TAG } from "@/collections/revalidate";
import { baseOpenGraph, seo } from "@/content/seo";

/*
 * Search titles and descriptions for the fixed pages: the text entered at
 * /admin → Page titles, else the built-in text in src/content/seo.ts. Cached and
 * tagged like the blog, so the pages stay static until someone edits a title.
 */

async function getPageSeo() {
  "use cache";
  cacheTag(PAGES_TAG);
  cacheLife("max");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({ collection: "page-seo", pagination: false, depth: 0 });
  return docs.map(({ page, title, description }) => ({ page, title, description }));
}

/** A fixed page's metadata. `path` is its address on the site, "/" for Home. */
export async function pageMetadata(key: keyof typeof seo, path: string): Promise<Metadata> {
  const edited = (await getPageSeo()).find((p) => p.page === path);
  const title = edited?.title?.trim() || seo[key].title;
  const description = edited?.description?.trim() || seo[key].description;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title, description, url: path },
  };
}
