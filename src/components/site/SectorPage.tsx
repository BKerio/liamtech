import { photoFor, type Sector } from "@/lib/content";
import { SITE, whatsappLink } from "@/lib/site";
import Glyph from "./Glyph";
import PageHead from "./PageHead";
import Faq, { FaqJsonLd } from "./Faq";
import ClosingCta from "./ClosingCta";
import ToiletCalculator from "./ToiletCalculator";
import PhotoCredit from "./PhotoCredit";

export default function SectorPage({ sector }: { sector: Sector }) {
  const credit = photoFor(sector.image);
  return (
    <>
      <PageHead crumbs={[{ label: sector.name }]} title={sector.title} lede={sector.intro} />

      <section className="section section--flush-top">
        <div className="wrap sector-detail">
          <figure className="sector-detail__media">
            <img src={sector.image} alt={sector.alt} width={1400} height={1050} />
            {credit && <PhotoCredit photo={credit} />}
          </figure>
          <div className="sector-detail__points">
            {sector.points.map((p) => (
              <div key={p.title}>
                <h2>{p.title}</h2>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split">
          <div>
            <h2 className="split__title">What we usually recommend</h2>
            <ul className="ticks ticks--lg">
              {sector.recommended.map((r) => (
                <li key={r}>
                  <Glyph name="check" /> {r}
                </li>
              ))}
            </ul>
            <p className="split__cta">
              <a
                className="btn btn--solid"
                href={whatsappLink(`Hello ${SITE.shortName}, I need toilets for ${sector.slug === "events" ? "an event" : "a construction site"}.`)}
                target="_blank"
                rel="noreferrer"
              >
                <Glyph name="whatsapp" /> Tell us about your {sector.slug === "events" ? "event" : "site"}
              </a>
            </p>
          </div>
          <ToiletCalculator key={sector.slug} initialMode={sector.slug === "events" ? "event" : "site"} />
        </div>
      </section>

      <section className="section">
        <div className="wrap faq-layout">
          <header className="section__head">
            <h2>Common questions</h2>
            <p>
              More answers on the <a href="/#faq">home page</a>.
            </p>
          </header>
          <Faq items={sector.faqs} />
          <FaqJsonLd items={sector.faqs} />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
