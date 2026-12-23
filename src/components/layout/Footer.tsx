import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="rental-footer">
      <div className="rental-container">
        <div className="rental-footer__cols">
          <div className="rental-footer__brand">
            <a className="rental-brand rental-brand--footer" href="/">
              <span className="rental-brand__mark" aria-hidden="true">
                L
              </span>
              <span className="rental-brand__text">
                {SITE.shortName}
                <small>Mobile Toilet Hire &amp; Sanitation</small>
              </span>
            </a>
            <p style={{ marginTop: "14px", maxWidth: "340px", lineHeight: 1.6 }}>
              Clean, reliable VIP trailers, standard portable toilets, accessible units, and handwash stations for
              events and construction sites across Kenya.
            </p>
          </div>

          <div className="rental-footer__col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="/#fleet">Our Fleet</a>
              </li>
              <li>
                <a href="/#services">Services &amp; Occasions</a>
              </li>
              <li>
                <a href="/#packages">Hire Packages</a>
              </li>
              <li>
                <a href="/#quote">Instant Quote Builder</a>
              </li>
              <li>
                <a href="/#faqs">FAQs</a>
              </li>
            </ul>
          </div>

          <div className="rental-footer__col">
            <h4>Book or Enquire</h4>
            <ul>
              <li>
                <a href={`tel:${SITE.phoneTel}`}>Call: {SITE.phoneDisplay}</a>
              </li>
              <li>
                <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
                  WhatsApp: +{SITE.whatsapp}
                </a>
              </li>
              <li>Service Areas: Nairobi, Kiambu, Kajiado, Machakos, Nakuru, Naivasha &amp; Nationwide</li>
            </ul>
          </div>
        </div>

        <div className="rental-footer__bottom">
          <span>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </span>
          <span>Mobile Toilet Hire • Events • Construction Sites</span>
        </div>
      </div>
    </footer>
  );
}
