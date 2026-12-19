import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header className="rental-header">
      <div className="rental-utility">
        <div className="rental-container rental-utility__inner">
          <span>Nairobi &amp; Nationwide Mobile Toilet Hire • Same-day dispatch available</span>
          <div>
            <a href={`tel:${SITE.phoneTel}`}>Call {SITE.phoneDisplay}</a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
      <div className="rental-container rental-header__inner">
        <a className="rental-brand" href="/" aria-label={`${SITE.shortName} home`}>
          <span className="rental-brand__mark" aria-hidden="true">
            L
          </span>
          <span className="rental-brand__text">
            {SITE.shortName}
            <small>Mobile Toilet Hire &amp; Sanitation</small>
          </span>
        </a>
        <nav className="rental-nav" aria-label="Main navigation">
          <a href="/#fleet">Fleet</a>
          <a href="/#services">Services</a>
          <a href="/#packages">Packages</a>
          <a href="/#coverage">Coverage</a>
          <a href="/#faqs">FAQs</a>
          <a href="/#contact">Contact</a>
        </nav>
        <a className="rental-header__cta" href="/#quote">
          Get a Quote <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}
