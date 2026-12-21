import Link from "next/link";
import { faq, faqHeading, homeFaqIds } from "@/content/international";
import { Spine } from "@/components/motion/Spine";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/schema";

/**
 * Buyers' questions as native disclosure widgets: keyboard and screen-reader
 * friendly with no script. `short` (Home) shows a subset and links to the
 * full list on /how-we-work, which also carries the FAQPage structured data.
 */
export function Faq({ short = false }: { short?: boolean }) {
  const items = short ? faq.filter((f) => homeFaqIds.includes(f.id)) : faq;
  return (
    <section className="section faq" aria-labelledby="faq-title">
      {short ? null : <JsonLd data={faqJsonLd(items)} />}
      <Spine />
      <div className="wrap faq__inner">
        <div className="faq__head">
          <SplitHeading id="faq-title" className="t-h2" sketch>
            {faqHeading}
          </SplitHeading>
          {short ? (
            <Link href="/how-we-work#faq-title" className="link">
              All questions
            </Link>
          ) : null}
        </div>
        <div className="faq__list">
          {items.map((f) => (
            <details key={f.id} id={`faq-${f.id}`} className="faq__item">
              <summary className="faq__q">
                <span>{f.question}</span>
                <span className="faq__mark" aria-hidden />
              </summary>
              <p className="faq__a">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
