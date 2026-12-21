import type { CSSProperties } from "react";
import { trust } from "@/content/international";
import { Spine } from "@/components/motion/Spine";
import { InView } from "@/components/motion/InView";
import { SplitHeading } from "@/components/motion/SplitHeading";

/** Home, directly under the hero: who builds this, and the confirmed facts behind it. */
export function TrustBlock() {
  return (
    <section className="section trust" aria-labelledby="trust-title">
      <Spine />
      <div className="wrap trust__inner">
        <div className="trust__text">
          <SplitHeading id="trust-title" className="t-h2 trust__title" sketch>
            {trust.heading}
          </SplitHeading>
          <p className="t-lead trust__body">{trust.body}</p>
        </div>
        <InView as="ul" className="facts" threshold={0.2} aria-label="Acceleret in numbers">
          {trust.facts.map((f, i) => (
            <li key={f.label} className="facts__item rise" style={{ "--rise-delay": `${i * 0.1}s` } as CSSProperties}>
              <span className="facts__value">{f.value}</span>
              <span className="facts__label">{f.label}</span>
            </li>
          ))}
        </InView>
      </div>
    </section>
  );
}
