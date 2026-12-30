import Image from "next/image";
import type { CSSProperties } from "react";
import type { Product } from "@/content/products";
import { ExternalIcon } from "@/components/icons";
import { InView } from "@/components/motion/InView";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

/** Everything under a product's card on /products: features with screens, the rest, and plain facts. */
export function ProductDetails({ product }: { product: Product }) {
  const { name, features, also, facts, demoUrl, pricingUrl } = product;
  return (
    <div className="product-more">
      <div className="product-more__features">
        {features.map((f) => (
          <section key={f.title} className="product-feature">
            <div className="product-feature__text">
              <SplitHeading as="h3" className="t-h3" sketch>
                {f.title}
              </SplitHeading>
              <p className="product-feature__body">{f.body}</p>
            </div>
            <Reveal>
              <Image {...f.image} alt={f.image.alt} className="product-feature__shot" sizes="(min-width: 900px) 55vw, 100vw" />
            </Reveal>
          </section>
        ))}
      </div>

      <section>
        <SplitHeading as="h3" className="t-h3" sketch>
          {`Also in ${name}`}
        </SplitHeading>
        <InView as="ul" className="product-also" threshold={0.15}>
          {also.map((a, i) => (
            <li key={a.title} className="rise" style={{ "--rise-delay": `${i * 0.08}s` } as CSSProperties}>
              <h4 className="t-h4">{a.title}</h4>
              <p>{a.body}</p>
            </li>
          ))}
        </InView>
      </section>

      <section>
        <SplitHeading as="h3" className="t-h3" sketch>
          Good to know
        </SplitHeading>
        <dl className="product-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="product-more__links">
          {demoUrl ? (
            <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn">
              {`Book a ${name} demo`}
              <ExternalIcon size={18} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {pricingUrl ? (
            <a href={pricingUrl} target="_blank" rel="noopener noreferrer" className="link">
              {`See ${name} pricing`}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </p>
      </section>
    </div>
  );
}
