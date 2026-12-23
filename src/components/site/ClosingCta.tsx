import { SITE, whatsappLink } from "@/lib/site";
import Glyph from "./Glyph";

export default function ClosingCta({ title = "Got a date and a place? That's enough to start." }: { title?: string }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="wrap closing__inner">
        <h2 id="closing-title">{title}</h2>
        <div className="closing__contact">
          <a className="closing__phone" href={`tel:${SITE.phoneTel}`}>
            {SITE.phoneDisplay}
          </a>
          <div className="closing__actions">
            <a
              className="btn btn--accent"
              href={whatsappLink(`Hello ${SITE.shortName}, I'd like to book toilets.`)}
              target="_blank"
              rel="noreferrer"
            >
              <Glyph name="whatsapp" /> WhatsApp us
            </a>
            <a className="btn btn--ghost-light" href="/contact/#quote">
              Build a quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
