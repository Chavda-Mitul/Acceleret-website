import type { Metadata } from "next";
import { baseOpenGraph, seo } from "@/content/seo";
import { workIntro } from "@/content/work";
import { getCaseStudies } from "@/lib/work";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { WorkCard } from "@/components/work/WorkCard";
import { Spine } from "@/components/motion/Spine";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, caseStudyListJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: seo.work.title,
  description: seo.work.description,
  alternates: { canonical: "/case-studies" },
  openGraph: { ...baseOpenGraph, title: seo.work.title, description: seo.work.description, url: "/case-studies" },
};

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Case studies", path: "/case-studies" }])} />
      {caseStudies.length ? <JsonLd data={caseStudyListJsonLd(caseStudies)} /> : null}
      <PageHero title={workIntro} note="problem, what we built, what changed" />
      <section className="section work-list" aria-label="Case studies">
        <Spine />
        <div className="wrap">
          {caseStudies.length ? (
            <div className="work-home__list">
              {caseStudies.map((c, i) => (
                <WorkCard key={c.slug} study={c} as="h2" index={i} priority={i < 2} />
              ))}
            </div>
          ) : (
            <p className="t-lead">
              Case studies are on their way. In the meantime, ask us about our work on a walkthrough call.
            </p>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
