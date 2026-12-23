import { FAQS, HERO_PHOTOS, photoFor, RATE_CARD, SECTORS, SERVICE_AREAS, UNITS } from "@/lib/content";
import { SITE, whatsappLink } from "@/lib/site";
import Glyph from "@/components/site/Glyph";
import ToiletCalculator from "@/components/site/ToiletCalculator";
import Faq, { FaqJsonLd } from "@/components/site/Faq";
import ClosingCta from "@/components/site/ClosingCta";
import PhotoCredit from "@/components/site/PhotoCredit";

const STEPS = [
  {
    when: "When you get in touch",
    title: "We plan it with you",
    text: "Tell us the date, the place and roughly how many people. We suggest a setup and give you a full price, transport included.",
  },
  {
    when: "Before the day",
    title: "We confirm access",
    text: "We check where the units will stand and how our vehicle gets there, so nothing is a surprise on delivery.",
  },
  {
    when: "On the day",
    title: "Delivered and stocked",
    text: "Units arrive cleaned and stocked, and are levelled in place well before guests or crew turn up.",
  },
  {
    when: "Afterwards",
    title: "Collected and emptied",
    text: "We collect the units, and waste goes away by vacuum truck for safe disposal. On long hires, this happens on a fixed service day.",
  },
];

export default function HomePage() {
  const sectors = [SECTORS.events, SECTORS.construction];
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__slides">
          {HERO_PHOTOS.map((p, i) => (
            <figure className="hero__slide" key={p.slug} style={{ "--i": i } as React.CSSProperties}>
              <img
                src={`/static/img/kenya/${p.slug}.jpg`}
                alt={p.alt}
                width={2000}
                height={1333}
                fetchPriority={i === 0 ? "high" : "low"}
                style={p.position ? { objectPosition: p.position } : undefined}
              />
              <figcaption>
                {p.place} · Photo: {p.artist}, {p.license}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="wrap hero__inner">
          <div className="hero__copy">
            <p className="hero__kicker">Mobile toilet hire · {SITE.city} and across Kenya</p>
            <h1 className="hero__title" id="hero-title">
              Clean toilets, on site before your first guest arrives.
            </h1>
            <p className="hero__lede">
              VIP trailers, standard portable toilets and handwash stations for weddings, ruracios, events and
              construction sites. Delivered, serviced and collected by our own crew.
            </p>
            <div className="hero__actions">
              <a className="btn btn--accent btn--lg" href="/contact/#quote">
                Get a quote <Glyph name="arrow" />
              </a>
              <a className="btn btn--ghost-light btn--lg" href={`tel:${SITE.phoneTel}`}>
                <Glyph name="phone" /> {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap hero-bar-wrap">
        <dl className="hero-bar">
          <div>
            <dt>Same-day</dt>
            <dd>dispatch within Nairobi</dd>
          </div>
          <div>
            <dt>Attendants</dt>
            <dd>on site for events</dd>
          </div>
          <div>
            <dt>NEMA-compliant</dt>
            <dd>waste disposal</dd>
          </div>
          <div className="hero-bar__cta">
            <dt>Not sure how many?</dt>
            <dd>
              <a className="text-link" href="#calculator">
                Use the calculator <Glyph name="arrow" size={16} />
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <section className="section" id="units" aria-labelledby="units-title">
        <div className="wrap">
          <header className="section__head">
            <h2 id="units-title">What we hire</h2>
            <p>Every unit is washed, disinfected and stocked before it leaves our yard.</p>
          </header>
          <div className="unit-grid">
            {UNITS.map((u) => (
              <article className="unit-card" key={u.slug}>
                <a className="unit-card__media" href={`/units/${u.slug}/`} tabIndex={-1} aria-hidden="true">
                  <img
                    src={u.image}
                    alt=""
                    loading="lazy"
                    width={700}
                    height={525}
                    style={u.imagePosition ? { objectPosition: u.imagePosition } : undefined}
                  />
                </a>
                <h3 className="unit-card__name">
                  <a href={`/units/${u.slug}/`}>{u.name}</a>
                </h3>
                <p className="unit-card__price">
                  <span className="leader">{u.price === "On request" || u.price === "Add-on" ? u.price : `From ${u.price}`}</span>
                  <small>{u.priceBasis}</small>
                </p>
                <p className="unit-card__summary">{u.summary}</p>
                <p className="unit-card__suits">
                  <strong>Good for</strong> {u.suits.toLowerCase()}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--green" id="calculator" aria-labelledby="calc-title">
        <div className="wrap band__grid">
          <div className="band__intro">
            <h2 id="calc-title">How many toilets do you need?</h2>
            <p>
              Too few and the queue becomes the thing people remember. Too many and you pay for units nobody uses.
              Put in your numbers for a sensible starting point.
            </p>
          </div>
          <ToiletCalculator />
        </div>
      </section>

      <section className="section" aria-labelledby="sectors-title">
        <div className="wrap">
          <header className="section__head">
            <h2 id="sectors-title">Two kinds of job, done properly</h2>
            <p>Events need presentation and good timing. Sites need reliability, week after week.</p>
          </header>
          <div className="sector-grid">
            {sectors.map((s) => (
              <article className="sector" key={s.slug}>
                <figure className="sector__media">
                  <img src={s.image} alt={s.alt} loading="lazy" width={1280} height={960} />
                  {photoFor(s.image) && <PhotoCredit photo={photoFor(s.image)!} />}
                </figure>
                <div className="sector__body">
                  <h3>{s.name}</h3>
                  <p>{s.intro}</p>
                  <ul className="ticks">
                    {s.points.slice(0, 3).map((p) => (
                      <li key={p.title}>
                        <Glyph name="check" /> {p.title}
                      </li>
                    ))}
                  </ul>
                  <a className="text-link" href={s.path}>
                    {s.slug === "events" ? "Toilets for events" : "Toilets for construction sites"}{" "}
                    <Glyph name="arrow" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="steps-title">
        <div className="wrap">
          <header className="section__head">
            <h2 id="steps-title">How a hire works</h2>
          </header>
          <ol className="timeline">
            {STEPS.map((s) => (
              <li key={s.title}>
                <p className="timeline__when">{s.when}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="pricing" aria-labelledby="pricing-title">
        <div className="wrap pricing">
          <header className="section__head">
            <h2 id="pricing-title">Pricing</h2>
            <p>
              Starting prices, so you can budget. Your quote depends on the number of units, how long you need them
              and how far we travel. We give you the full figure before you book.
            </p>
          </header>
          <div className="table-scroll">
            <table className="rate-card">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Charged</th>
                  <th scope="col" className="num">
                    From
                  </th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {RATE_CARD.map((r) => (
                  <tr key={r.item}>
                    <th scope="row">{r.item}</th>
                    <td>{r.basis}</td>
                    <td className="num">{r.price}</td>
                    <td>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pricing__foot">
            Delivery, set-up, supplies and collection are part of every hire.{" "}
            <a className="text-link" href="/contact/#quote">
              Ask for an exact quote <Glyph name="arrow" size={16} />
            </a>
          </p>
        </div>
      </section>

      <section className="section section--tint" id="coverage" aria-labelledby="coverage-title">
        <div className="wrap coverage">
          <header className="section__head">
            <h2 id="coverage-title">Where we deliver</h2>
            <p>
              We are based in {SITE.city} and deliver across central Kenya. Further away is fine too; transport is
              priced by distance.
            </p>
          </header>
          <dl className="areas">
            {SERVICE_AREAS.map((a) => (
              <div key={a.region}>
                <dt>{a.region}</dt>
                <dd>{a.places}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <header className="section__head">
            <h2 id="faq-title">Questions people ask</h2>
            <p>
              Something else?{" "}
              <a href={whatsappLink(`Hello ${SITE.shortName}, I have a question about toilet hire.`)} target="_blank" rel="noreferrer">
                Ask us on WhatsApp
              </a>
              .
            </p>
          </header>
          <Faq items={FAQS} />
          <FaqJsonLd items={FAQS} />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
