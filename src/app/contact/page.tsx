import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import QuoteBuilder from "@/components/QuoteBuilder";
import Glyph from "@/components/site/Glyph";
import PageHead from "@/components/site/PageHead";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and quotes",
  description: `Call ${SITE.phoneDisplay}, message us on WhatsApp or send your event details for a mobile toilet hire quote.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        crumbs={[{ label: "Contact" }]}
        title="Get a quote"
        lede="The quickest way is a phone call or WhatsApp. If you'd rather not, fill in either form below and we'll come back to you."
      />

      <section className="section section--flush-top">
        <div className="wrap contact-channels">
          <a className="channel" href={`tel:${SITE.phoneTel}`}>
            <Glyph name="phone" size={22} />
            <span>
              <strong>Call</strong>
              {SITE.phoneDisplay}
            </span>
          </a>
          <a
            className="channel"
            href={whatsappLink(`Hello ${SITE.shortName}, I'd like to ask about toilet hire.`)}
            target="_blank"
            rel="noreferrer"
          >
            <Glyph name="whatsapp" size={22} />
            <span>
              <strong>WhatsApp</strong>+{SITE.whatsapp}
            </span>
          </a>
          {SITE.email ? (
            <a className="channel" href={`mailto:${SITE.email}`}>
              <Glyph name="mail" size={22} />
              <span>
                <strong>Email</strong>
                {SITE.email}
              </span>
            </a>
          ) : (
            <div className="channel channel--static">
              <Glyph name="pin" size={22} />
              <span>
                <strong>Based in</strong>
                {SITE.city}, Kenya
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="section section--tint" id="quote" aria-labelledby="quote-title">
        <div className="wrap split split--wide">
          <div>
            <h2 className="split__title" id="quote-title">
              Build your quote
            </h2>
            <p className="split__text">
              Choose what you need and send it to us on WhatsApp in one tap. We reply with availability and a full
              price, transport included.
            </p>
            <p className="split__text">
              Not sure how many units you need? Try the{" "}
              <a href="/#calculator">toilet calculator</a>.
            </p>
          </div>
          <QuoteBuilder />
        </div>
      </section>

      <section className="section" id="message" aria-labelledby="message-title">
        <div className="wrap split split--wide">
          <div>
            <h2 className="split__title" id="message-title">
              Or leave a message
            </h2>
            <p className="split__text">
              Leave your number and a few details, and we will call you back. Useful for tenders, long-term site
              contracts or buying units.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
