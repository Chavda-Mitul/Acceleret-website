import type { Metadata } from "next";
import Link from "next/link";
import { baseOpenGraph, seo } from "@/content/seo";
import { services, servicesIntro } from "@/content/services";
import { caseStudyFor, getCaseStudies } from "@/lib/work";
import { breadcrumbJsonLd, servicesJsonLd } from "@/lib/schema";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIndex } from "@/components/services/ServiceIndex";
import { ServiceDiagram } from "@/components/diagrams/ServiceDiagram";
import { Spine } from "@/components/motion/Spine";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { SketchSolid } from "@/components/motion/SketchSolid";

export const metadata: Metadata = {
  title: seo.services.title,
  description: seo.services.description,
  alternates: { canonical: "/services" },
  openGraph: { ...baseOpenGraph, title: seo.services.title, description: seo.services.description, url: "/services" },
};

// The brief's intro: its first sentence is the headline, the second the lead.
const [introHead, introRest] = (() => {
  const i = servicesIntro.indexOf(". ");
  return [servicesIntro.slice(0, i + 1), servicesIntro.slice(i + 2)];
})();

export default async function ServicesPage() {
  const caseStudies = await getCaseStudies();
  // Each service with a published case study tagged as it, where there is one.
  const sections = services.map((s) => ({ s, example: caseStudyFor(s, caseStudies) }));
  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <PageHero title={introHead} lead={introRest} note="six of them, below" />

      <div className="services-body">
        <Spine />
        <div className="wrap services-body__inner">
          <aside className="services-body__index">
            <ServiceIndex />
          </aside>

          <div className="services-body__list">
            {sections.map(({ s, example }, i) => (
              <section
                key={s.id}
                id={s.id}
                className={`svc-section svc-section--${i % 3}`}
                aria-labelledby={`${s.id}-title`}
              >
                <div className="svc-section__text">
                  <SplitHeading id={`${s.id}-title`} className="t-h2 svc-section__title" sketch>
                    {s.title}
                  </SplitHeading>
                  <p className="svc-section__body">{s.body}</p>
                  <p className="svc-section__typical">
                    <span className="svc-section__typical-label">Typical for</span>{" "}
                    {s.typicalFor.charAt(0).toLowerCase() + s.typicalFor.slice(1)}
                  </p>
                  {/* Six headings can't all read "for example": each names its service to
                      screen readers and search engines, as the stage headings do on /how-we-work. */}
                  <h3 className="svc-section__examples-title">
                    <span className="sr-only">{s.title}, </span>for example
                  </h3>
                  <Reveal as="ul" className="svc-section__examples" stagger>
                    {s.examples.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </Reveal>
                  {example ? (
                    <p className="svc-section__case">
                      <span className="svc-section__typical-label">In practice</span>{" "}
                      <Link href={`/case-studies/${example.slug}`} className="link">
                        {example.title}
                      </Link>
                    </p>
                  ) : null}
                </div>
                <Parallax amount={6}>
                  <SketchSolid className="svc-section__figure" threshold={0.3} seed={s.id.length * 13}>
                    <ServiceDiagram id={s.id} />
                  </SketchSolid>
                </Parallax>
              </section>
            ))}
          </div>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
