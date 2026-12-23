import type { Metadata } from "next";
import { UNITS } from "@/lib/content";
import Glyph from "@/components/site/Glyph";
import PageHead from "@/components/site/PageHead";
import ClosingCta from "@/components/site/ClosingCta";

export const metadata: Metadata = {
  title: "Our units",
  description: "VIP toilet trailers, standard portable toilets, accessible units and handwash stations for hire in Kenya.",
  alternates: { canonical: "/units/" },
};

export default function UnitsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ label: "Our units" }]}
        title="Our units"
        lede="Four kinds of unit cover almost every job. Most events use a mix; most sites need only standard units and handwash stations."
      />
      <section className="section section--flush-top">
        <div className="wrap unit-rows">
          {UNITS.map((u) => {
            const priced = u.price !== "On request" && u.price !== "Add-on";
            return (
              <article className="unit-row" key={u.slug}>
                <img
                  src={u.image}
                  alt={u.alt}
                  loading="lazy"
                  width={700}
                  height={525}
                  style={u.imagePosition ? { objectPosition: u.imagePosition } : undefined}
                />
                <div className="unit-row__body">
                  <h2>
                    <a href={`/units/${u.slug}/`}>{u.name}</a>
                  </h2>
                  <p>{u.summary}</p>
                  <p className="unit-row__suits">
                    <strong>Good for:</strong> {u.suits}
                  </p>
                </div>
                <div className="unit-row__price">
                  <p>
                    {priced && <small>From</small>}
                    <strong>{u.price}</strong>
                    <span>{u.priceBasis}</span>
                  </p>
                  <a className="text-link" href={`/units/${u.slug}/`}>
                    Details <Glyph name="arrow" size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
