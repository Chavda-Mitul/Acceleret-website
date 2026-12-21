import { timeZones } from "@/content/international";
import { Spine } from "@/components/motion/Spine";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { BookingLink } from "@/components/BookingLink";

/**
 * Working across time zones: how a remote embed works and when live calls
 * happen in each buyer's city. `compact` (Home) drops the second paragraph.
 */
export function TimeZones({ compact = false }: { compact?: boolean }) {
  const paragraphs = compact ? timeZones.body.slice(0, 1) : timeZones.body;
  return (
    <section className="section zones" aria-labelledby="zones-title">
      <Spine />
      <div className="wrap zones__inner">
        <div className="zones__text">
          <SplitHeading id="zones-title" className="t-h2" sketch>
            {timeZones.heading}
          </SplitHeading>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="zones__body">
              {p}
            </p>
          ))}
        </div>
        <Reveal className="zones__card">
          <p className="zones__hours">{timeZones.hours}</p>
          <table className="zones__table">
            <caption className="sr-only">Live call hours in your city</caption>
            <thead>
              <tr>
                <th scope="col">Your city</th>
                <th scope="col">Live calls with us</th>
              </tr>
            </thead>
            <tbody>
              {timeZones.rows.map((r) => (
                <tr key={r.city}>
                  <th scope="row">
                    {r.city} <span className="zones__zone">{r.zone}</span>
                  </th>
                  <td>{r.live}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="zones__message">{timeZones.message}</p>
          <BookingLink className="btn btn-sm">
            See open times
            <span className="btn-node" aria-hidden />
          </BookingLink>
        </Reveal>
      </div>
    </section>
  );
}
