import QuoteBuilder from "@/components/QuoteBuilder";
import { SITE } from "@/lib/site";

const whatsappUrl = (message: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
const generalEnquiryUrl = whatsappUrl(`Hello ${SITE.shortName}, I'd like to enquire about mobile toilet hire.`);
const quoteUrl = whatsappUrl(`Hello ${SITE.shortName}, I'd like a quote for mobile toilet hire. Please share availability.`);

const fleet = [
  {
    id: "vip-trailer",
    tag: "Most Popular • VIP",
    title: "VIP & Executive 1+1 Trailer",
    price: "From KSh 15,000 / event",
    image: "/static/img/photos/vip-trailer.jpg",
    alt: "Executive 1+1 VIP mobile toilet trailer parked outdoors for an event",
    description:
      "Dual-compartment luxury restroom trailer with separate ladies' and gents' cabins, ceramic flushing toilets, vanity mirrors, and interior LED lighting.",
    specs: [
      "Separate Ladies & Gents",
      "Ceramic flushing toilets",
      "Vanity sink & mirror",
      "Solar / power LED lights",
    ],
    bestFor: "Weddings, Ruracios & Corporate Galas",
  },
  {
    id: "standard-unit",
    tag: "Heavy-Duty • Standard",
    title: "Standard Single Portable Toilet",
    price: "From KSh 5,000 / day",
    image: "/static/img/photos/standard-unit.jpg",
    alt: "Row of clean standard single portable toilets ready for event or site deployment",
    description:
      "Durable, well-ventilated HDPE portable toilet unit with non-slip flooring, lockable privacy latch, and odour-control chemical tank.",
    specs: [
      "Fresh-scent chemical tank",
      "Anti-slip ventilated floor",
      "Internal lock & coat hook",
      "Fast multi-unit delivery",
    ],
    bestFor: "Construction Sites, Festivals & Markets",
  },
  {
    id: "accessible-unit",
    tag: "Inclusive • Spacious",
    title: "Disability & Accessible Unit",
    price: "Custom Quote",
    image: "/static/img/photos/site-trailer.jpg",
    alt: "Spacious accessible mobile restroom unit deployed at an outdoor venue",
    description:
      "Extra-wide ground-level entry with a spacious turning radius and heavy-duty safety handrails so every guest or crew member has comfortable access.",
    specs: [
      "Wheelchair-friendly ramp",
      "Heavy-duty grab rails",
      "Spacious interior cabin",
      "Fresh-water hand basin",
    ],
    bestFor: "Public Events, Churches & Inclusive Venues",
  },
  {
    id: "handwash-station",
    tag: "Hygiene Add-On",
    title: "Portable Hand Wash Station",
    price: "Event & Site Add-On",
    image: "/static/img/photos/handwash-station.jpg",
    alt: "Touchless portable handwashing station with soap dispenser",
    description:
      "Standalone foot-pump or touchless handwashing station stocked with clean water, liquid soap dispensers, and paper towels.",
    specs: [
      "Dual-user wash basin",
      "Hands-free foot pump",
      "Soap & towel dispensers",
      "Greywater holding tank",
    ],
    bestFor: "Catering Zones, Events & Work Sites",
  },
];

const services = [
  {
    number: "01",
    title: "Weddings, Ruracios & Celebrations",
    image: "/static/img/photos/wedding-event.jpg",
    alt: "Outdoor tented wedding reception venue",
    description:
      "Spotless VIP trailers and standard guest units delivered before setup, stocked with tissue and soap, with optional uniformed attendants on-site.",
  },
  {
    number: "02",
    title: "Construction & Infrastructure Sites",
    image: "/static/img/photos/construction-site.jpg",
    alt: "Active commercial building construction site",
    description:
      "Long-term site sanitation built for daily crew use, backed by scheduled vacuum pumping, tank recharging, and NEMA-compliant waste disposal.",
  },
  {
    number: "03",
    title: "Corporate Events, Concerts & Parks",
    image: "/static/img/photos/forest-event.jpg",
    alt: "Mobile restroom trailer set up at an outdoor park and corporate gathering",
    description:
      "High-capacity multi-unit deployment and handwash banks for marathons, festivals, church crusades, and corporate field days across Kenya.",
  },
  {
    number: "04",
    title: "Units for Sale & Custom Builds",
    image: "/static/img/photos/hero-trailer.jpg",
    alt: "Fleet of mobile restroom trailers ready for hire or purchase",
    description:
      "Need permanent portable sanitation? We supply new and refurbished single units and custom mobile toilet trailers for schools, farms, and estates.",
  },
];

const packages = [
  {
    badge: "Site & Public Events",
    name: "Standard Unit Hire",
    price: "From KSh 5,000",
    sub: "Per unit / day • Discounted weekly & monthly site rates",
    featured: false,
    items: [
      "Clean, ventilated single portable toilet",
      "Initial odour-control chemical & water charge",
      "Toilet tissue & hand sanitizer stocked",
      "Timely delivery, placement & pickup",
      "Scheduled servicing on long-term hire",
    ],
    ctaLabel: "Book Standard Unit",
    waText: `Hello ${SITE.shortName}, I'd like to book Standard Portable Toilet unit(s).`,
  },
  {
    badge: "Best for Weddings & Ruracios",
    name: "VIP 1+1 Executive Trailer",
    price: "From KSh 15,000",
    sub: "Per event • Separate Ladies' & Gents' luxury cabins",
    featured: true,
    items: [
      "1+1 Ladies' & Gents' flushing ceramic toilets",
      "Vanity mirrors, running water & LED lighting",
      "Luxury hand soap, paper towels & air freshener",
      "Delivery, levelling & post-event collection",
      "Optional uniformed cleaning attendant",
    ],
    ctaLabel: "Reserve VIP Trailer",
    waText: `Hello ${SITE.shortName}, I'd like to reserve the VIP 1+1 Executive Toilet Trailer for my event.`,
  },
  {
    badge: "Large Gatherings",
    name: "Full Event Hygiene Bundle",
    price: "Custom Package",
    sub: "Tailored for 150 to 2,000+ guests or multi-day festivals",
    featured: false,
    items: [
      "Combination of VIP trailers & standard units",
      "Standalone portable hand wash stations",
      "Dedicated on-site attendants throughout event",
      "Mid-event water refill & waste evacuation",
      "County-wide logistics & rapid dispatch",
    ],
    ctaLabel: "Request Bundle Quote",
    waText: `Hello ${SITE.shortName}, I need a custom Full Event Hygiene Bundle quote.`,
  },
];

const counties = [
  "Nairobi",
  "Kiambu & Thika",
  "Kajiado & Kitengela",
  "Machakos",
  "Nakuru & Naivasha",
  "Nyandarua",
  "Mombasa & Coast",
  "Kisumu",
  "Eldoret",
  "Nanyuki & Mt. Kenya",
];

export default function HomePage() {
  return (
    <div className="rental-home">
      {/* HERO */}
      <section className="rental-hero">
        <div className="rental-container rental-hero__grid">
          <div className="rental-hero__copy">
            <p className="rental-eyebrow">
              <span /> Kenya&apos;s Mobile Sanitation Partner
            </p>
            <h1>Clean, executive &amp; standard mobile toilets delivered on time.</h1>
            <p className="rental-hero__intro">
              From luxury 1+1 VIP trailers for weddings and ruracios to heavy-duty site units and handwash stations
              for construction projects, {SITE.shortName} delivers spotless sanitation anywhere in Kenya.
            </p>
            <div className="rental-actions">
              <a className="rental-button rental-button--primary" href="#quote">
                Request Instant Quote <span aria-hidden="true">→</span>
              </a>
              <a className="rental-button rental-button--quiet" href={`tel:${SITE.phoneTel}`}>
                Call {SITE.phoneDisplay}
              </a>
            </div>
            <div className="rental-hero__trust">
              <span>Same-day Nairobi dispatch</span>
              <span>Hygienic &amp; fresh-water stocked</span>
              <span>Trained on-site attendants</span>
            </div>
          </div>

          <div className="rental-hero__visual">
            <div className="rental-hero__photo-frame">
              <img
                src="/static/img/photos/hero-trailer.jpg"
                alt="Luxury mobile restroom trailers deployed for an outdoor event"
              />
            </div>
            <div className="rental-hero__visual-label">
              <span className="rental-hero__visual-icon" aria-hidden="true">
                +
              </span>
              <span>
                <strong>VIP Trailers &amp; Single Units</strong>
                <small>Ready for events &amp; construction sites</small>
              </span>
            </div>
          </div>
        </div>

        <div className="rental-container rental-occasions" aria-label="Suitable for">
          <span>Trusted for</span>
          <span>Weddings &amp; Ruracios</span>
          <span>Corporate Galas</span>
          <span>Construction Sites</span>
          <span>Concerts &amp; Festivals</span>
          <span>Private Functions</span>
        </div>
      </section>

      {/* TRUST STATS BAR */}
      <section className="rental-stats" aria-label="Service highlights">
        <div className="rental-container rental-stats__grid">
          <div className="rental-stat">
            <strong>VIP &amp; Standard</strong>
            <span>Trailers, single units &amp; handwash sinks</span>
          </div>
          <div className="rental-stat">
            <strong>Same-Day</strong>
            <span>Fast dispatch across Nairobi &amp; environs</span>
          </div>
          <div className="rental-stat">
            <strong>100% Hygienic</strong>
            <span>Sanitized, stocked &amp; odour-controlled</span>
          </div>
          <div className="rental-stat">
            <strong>NEMA Compliant</strong>
            <span>Safe waste evacuation &amp; disposal</span>
          </div>
        </div>
      </section>

      {/* FLEET / PRODUCTS (Porta Loos Kenya inspiration) */}
      <section className="rental-fleet" id="fleet">
        <div className="rental-container">
          <div className="rental-section-heading">
            <p className="rental-eyebrow">Our sanitation fleet</p>
            <h2>Choose the right unit for your guests or crew.</h2>
            <p>
              Every unit is pressure-washed, disinfected, and stocked with fresh supplies before leaving our yard.
            </p>
          </div>
          <div className="rental-fleet__grid">
            {fleet.map((unit) => (
              <article className="rental-fleet-card" key={unit.id}>
                <div className="rental-fleet-card__media">
                  <img src={unit.image} alt={unit.alt} loading="lazy" />
                  <span className="rental-fleet-card__tag">{unit.tag}</span>
                </div>
                <div className="rental-fleet-card__body">
                  <div className="rental-fleet-card__head">
                    <h3>{unit.title}</h3>
                    <span className="rental-fleet-card__price">{unit.price}</span>
                  </div>
                  <p className="rental-fleet-card__desc">{unit.description}</p>
                  <ul className="rental-fleet-card__specs">
                    {unit.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                  <div className="rental-fleet-card__footer">
                    <span className="rental-fleet-card__best">Best for: {unit.bestFor}</span>
                    <a
                      className="rental-fleet-card__cta"
                      href={whatsappUrl(`Hello ${SITE.shortName}, I'd like to enquire about the ${unit.title}.`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Book / Enquire →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES & OCCASIONS (Jirani + Porta Loos marriage) */}
      <section className="rental-section" id="services">
        <div className="rental-container">
          <div className="rental-section-heading">
            <p className="rental-eyebrow">Tailored solutions</p>
            <h2>Facilities for every occasion &amp; project.</h2>
            <p>
              Whether you are hosting 200 wedding guests or managing a 6-month commercial build, we handle delivery,
              servicing, and pickup.
            </p>
          </div>
          <div className="rental-services-grid">
            {services.map((service) => (
              <article className="rental-service-card" key={service.number}>
                <div className="rental-service-card__img">
                  <img src={service.image} alt={service.alt} loading="lazy" />
                </div>
                <div className="rental-service-card__content">
                  <span className="rental-service-card__num">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a
                    href={whatsappUrl(`Hello ${SITE.shortName}, I'd like to ask about ${service.title}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Discuss this service →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES & PRICING GUIDE (Jirani Solutions inspiration) */}
      <section className="rental-packages" id="packages">
        <div className="rental-container">
          <div className="rental-section-heading">
            <p className="rental-eyebrow">Transparent pricing</p>
            <h2>Flexible hire packages.</h2>
            <p>
              Final pricing depends on unit count, hire duration, and delivery distance. Send your details for an
              exact quote.
            </p>
          </div>
          <div className="rental-packages__grid">
            {packages.map((pkg) => (
              <article
                className={`rental-package ${pkg.featured ? "rental-package--featured" : ""}`}
                key={pkg.name}
              >
                <span className="rental-package__badge">{pkg.badge}</span>
                <h3>{pkg.name}</h3>
                <p className="rental-package__price">{pkg.price}</p>
                <p className="rental-package__sub">{pkg.sub}</p>
                <ul>
                  {pkg.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className="rental-package__btn" href={whatsappUrl(pkg.waText)} target="_blank" rel="noreferrer">
                  {pkg.ctaLabel} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUOTE BUILDER */}
      <section className="rental-process" id="quote">
        <div className="rental-container rental-process__grid">
          <div className="rental-process__intro">
            <p className="rental-eyebrow">Fast booking</p>
            <h2>Get a tailored quote in minutes.</h2>
            <p>
              Select your event or site details and send them straight to our dispatch team on WhatsApp, or call us
              directly for urgent same-day delivery.
            </p>
            <ol className="rental-steps" style={{ marginTop: "28px" }}>
              <li>
                <span>01</span>
                <div>
                  <h3>Pick your units</h3>
                  <p>Choose VIP trailers, standard single units, accessible cabins, or handwash stations.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Confirm date &amp; venue</h3>
                  <p>Tell us your county or estate and how many guests or workers you expect.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>We deliver &amp; service</h3>
                  <p>Our crew arrives on schedule, sets up, and handles post-event collection.</p>
                </div>
              </li>
            </ol>
          </div>
          <QuoteBuilder />
        </div>
      </section>

      {/* COVERAGE & GUARANTEES */}
      <section className="rental-coverage" id="coverage">
        <div className="rental-container rental-coverage__grid">
          <div>
            <p className="rental-eyebrow">Nationwide reach</p>
            <h2 style={{ fontSize: "clamp(28px, 3vw, 38px)", margin: "10px 0 14px", fontWeight: 700 }}>
              Serving Nairobi &amp; major towns across Kenya.
            </h2>
            <p style={{ color: "#55665e", lineHeight: 1.65, fontSize: "15px" }}>
              Whether your event is in Karen, Runda, Utawala, Kiambu, or out of town in Naivasha, Nakuru, or Mombasa,
              our logistics team delivers cleanly and on time.
            </p>
            <div className="rental-county-pills" aria-label="Service areas">
              {counties.map((county) => (
                <span key={county}>{county}</span>
              ))}
            </div>
          </div>
          <div className="rental-guarantees">
            <div className="rental-guarantee-item">
              <strong>Punctual Delivery</strong>
              <p>We deliver ahead of your guests or crew so setup is never delayed.</p>
            </div>
            <div className="rental-guarantee-item">
              <strong>Hospital-Grade Clean</strong>
              <p>Every cabin is sanitized, deodorized, and stocked before dispatch.</p>
            </div>
            <div className="rental-guarantee-item">
              <strong>Attendants Available</strong>
              <p>Keep VIP restrooms spotless all day with a trained on-site attendant.</p>
            </div>
            <div className="rental-guarantee-item">
              <strong>Safe Waste Disposal</strong>
              <p>Licensed vacuum servicing and environmentally safe waste management.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="rental-faq" id="faqs">
        <div className="rental-container rental-faq__grid">
          <div className="rental-faq__heading">
            <p className="rental-eyebrow">Good to know</p>
            <h2>Frequently asked questions.</h2>
            <p>Need something specific? Message us on WhatsApp and we&apos;ll guide you on the best setup.</p>
            <a className="rental-text-link" href={generalEnquiryUrl} target="_blank" rel="noreferrer">
              Ask us on WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="rental-faq__items">
            <details>
              <summary>How many mobile toilets do I need for my event?</summary>
              <p>
                As a rule of thumb, plan for 1 unit per 50–75 guests for a 4–6 hour event. For weddings and ruracios
                with 150+ guests, we recommend pairing a 1+1 VIP trailer for main guests with 1–2 standard units.
              </p>
            </details>
            <details>
              <summary>Do VIP trailers need a water or electricity connection on-site?</summary>
              <p>
                No. Our VIP 1+1 trailers carry onboard fresh-water tanks and solar/battery LED lighting, so they work
                even at remote gardens, farms, or tented venues.
              </p>
            </details>
            <details>
              <summary>How much does mobile toilet hire cost in Kenya?</summary>
              <p>
                Standard single units start from KSh 5,000 per day, while VIP 1+1 executive trailers start from KSh
                15,000 per event. Long-term construction site hires receive discounted weekly and monthly rates.
              </p>
            </details>
            <details>
              <summary>How often are construction site toilets serviced?</summary>
              <p>
                Long-term site units are typically serviced weekly or bi-weekly by our vacuum truck, including waste
                evacuation, pressure washing, chemical recharging, and tissue restocking.
              </p>
            </details>
            <details>
              <summary>Do you deliver outside Nairobi?</summary>
              <p>
                Yes. We regularly deliver to Kiambu, Kajiado, Machakos, Naivasha, Nakuru, Nyandarua, Mombasa, Kisumu,
                and Eldoret. Share your location in the quote builder for exact transport pricing.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="rental-contact" id="contact">
        <div className="rental-container rental-contact__inner">
          <div>
            <p className="rental-eyebrow">Ready when you are</p>
            <h2>Let&apos;s book your mobile toilets today.</h2>
            <p>Send your date and location on WhatsApp, or call our dispatch desk directly.</p>
          </div>
          <div className="rental-contact__actions">
            <a className="rental-button rental-button--light" href={quoteUrl} target="_blank" rel="noreferrer">
              Message us on WhatsApp <span aria-hidden="true">→</span>
            </a>
            <a className="rental-contact__phone" href={`tel:${SITE.phoneTel}`}>
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        className="rental-float-wa"
        href={generalEnquiryUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with LiamTech on WhatsApp"
      >
        WhatsApp Us →
      </a>
    </div>
  );
}
