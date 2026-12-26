import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { blog } from "@/content/blog";
import { getActiveCategories, getPosts } from "@/lib/blog";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Spine } from "@/components/motion/Spine";
import { CategoryNav, PostGrid } from "@/components/blog/BlogIndex";
import { JsonLd } from "@/components/JsonLd";
import { blogJsonLd, breadcrumbJsonLd } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await pageMetadata("blog", "/blog");
  return { ...metadata, alternates: { ...metadata.alternates, types: { "application/rss+xml": "/blog/rss.xml" } } };
}

/* Posts come from the CMS through cached queries, so this page is static
   and is refreshed whenever an article is published or changed. */
export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getActiveCategories()]);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: "/blog" }])} />
      {posts.length ? <JsonLd data={blogJsonLd(posts.filter((p) => !p.meta?.noindex))} /> : null}
      <PageHero title={blog.title} lead={blog.lead} />
      <section className="section blog-list" aria-label="Articles">
        <Spine />
        <div className="wrap">
          <CategoryNav categories={categories} />
          <PostGrid posts={posts} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
