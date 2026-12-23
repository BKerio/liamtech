import { SITE, whatsappLink } from "@/lib/site";
import { UNITS } from "@/lib/content";
import Glyph from "@/components/site/Glyph";
import Logo from "@/components/site/Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="site-footer">
        <div className="wrap site-footer__grid">
          <div className="site-footer__about">
            <Logo tone="light" />
            <p>
              Portable toilets, VIP trailers and handwash stations for events and work sites. Based in{" "}
              {SITE.city}, delivering across Kenya.
            </p>
          </div>

          <div>
            <h2 className="site-footer__heading">Hire</h2>
            <ul>
              {UNITS.map((u) => (
                <li key={u.slug}>
                  <a href={`/units/${u.slug}/`}>{u.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer__heading">For</h2>
            <ul>
              <li>
                <a href="/events/">Weddings &amp; events</a>
              </li>
              <li>
                <a href="/construction/">Construction sites</a>
              </li>
              <li>
                <a href="/#pricing">Pricing</a>
              </li>
              <li>
                <a href="/#faq">Questions</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__heading">Talk to us</h2>
            <ul className="site-footer__contact">
              <li>
                <a href={`tel:${SITE.phoneTel}`}>
                  <Glyph name="phone" size={16} /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  <Glyph name="whatsapp" size={16} /> WhatsApp
                </a>
              </li>
              {SITE.email && (
                <li>
                  <a href={`mailto:${SITE.email}`}>
                    <Glyph name="mail" size={16} /> {SITE.email}
                  </a>
                </li>
              )}
              <li>
                <a href="/contact/">Send a message</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="wrap site-footer__legal">
          <span>
            © {year} {SITE.legalName}
          </span>
          <span>
            {SITE.city}, Kenya · <a href="/credits/">Photo credits</a>
          </span>
        </div>
      </footer>

      {/* Phones: the two things people actually want, always in reach. */}
      <div className="action-bar" role="region" aria-label="Quick contact">
        <a href={`tel:${SITE.phoneTel}`}>
          <Glyph name="phone" /> Call
        </a>
        <a href={whatsappLink(`Hello ${SITE.shortName}, I'd like to ask about toilet hire.`)} target="_blank" rel="noreferrer">
          <Glyph name="whatsapp" /> WhatsApp
        </a>
      </div>
    </>
  );
}
