import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UNITS, getUnit } from "@/lib/content";
import { SITE, whatsappLink } from "@/lib/site";
import Glyph from "@/components/site/Glyph";
import PageHead from "@/components/site/PageHead";
import ClosingCta from "@/components/site/ClosingCta";

export function generateStaticParams() {
  return UNITS.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const unit = getUnit((await params).slug);
  if (!unit) return {};
  return {
    title: `${unit.name} hire`,
    description: unit.summary,
    alternates: { canonical: `/units/${unit.slug}/` },
    openGraph: { images: [unit.image] },
  };
}

export default async function UnitPage({ params }: { params: Promise<{ slug: string }> }) {
  const unit = getUnit((await params).slug);
  if (!unit) notFound();
  const others = UNITS.filter((u) => u.slug !== unit.slug);
  const priced = unit.price !== "On request" && unit.price !== "Add-on";

  return (
    <>
      <PageHead crumbs={[{ href: "/units/", label: "Our units" }, { label: unit.name }]} title={`${unit.name} hire`} lede={unit.summary} />

      <section className="section section--flush-top">
        <div className="wrap detail">
          <figure className="detail__media">
            <img
              src={unit.image}
              alt={unit.alt}
              width={1400}
              height={1050}
              style={unit.imagePosition ? { objectPosition: unit.imagePosition } : undefined}
            />
          </figure>

          <aside className="detail__panel" aria-label="Price and booking">
            <p className="detail__price">
              {priced && <small>From</small>}
              <strong>{unit.price}</strong>
              <span>{unit.priceBasis}</span>
            </p>
            <p className="detail__suits">
              <strong>Good for:</strong> {unit.suits}
            </p>
            <a
              className="btn btn--solid btn--block"
              href={whatsappLink(`Hello ${SITE.shortName}, I'd like to ask about hiring the ${unit.name}.`)}
              target="_blank"
              rel="noreferrer"
            >
              <Glyph name="whatsapp" /> Ask about this unit
            </a>
            <a className="btn btn--line btn--block" href={`tel:${SITE.phoneTel}`}>
              <Glyph name="phone" /> {SITE.phoneDisplay}
            </a>
            {unit.note && <p className="detail__note">{unit.note}</p>}
          </aside>

          <div className="detail__body prose">
            {unit.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="detail__lists">
            <div>
              <h2>The unit</h2>
              <ul className="ticks">
                {unit.features.map((f) => (
                  <li key={f}>
                    <Glyph name="check" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>With every hire</h2>
              <ul className="ticks">
                {unit.included.map((f) => (
                  <li key={f}>
                    <Glyph name="check" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <header className="section__head">
            <h2>Often hired with</h2>
          </header>
          <ul className="mini-units">
            {others.map((u) => (
              <li key={u.slug}>
                <a href={`/units/${u.slug}/`}>
                  <img
                    src={u.image}
                    alt=""
                    loading="lazy"
                    width={320}
                    height={240}
                    style={u.imagePosition ? { objectPosition: u.imagePosition } : undefined}
                  />
                  <span>
                    <strong>{u.name}</strong>
                    <small>{u.suits}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
