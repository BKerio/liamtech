"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const OCCASIONS = [
  "Wedding / Ruracio",
  "Corporate Event / Gala",
  "Construction / Work Site",
  "Private Party / Family Function",
  "Concert / Festival / Sports",
  "Buy New / Refurbished Units",
];

const UNIT_TYPES = [
  { id: "vip-trailer", label: "VIP 1+1 Luxury Trailer (Ladies & Gents)", hint: "From KSh 15,000 / event" },
  { id: "standard", label: "Standard Single Portable Toilet", hint: "From KSh 5,000 / day" },
  { id: "accessible", label: "Disability / Accessible Portable Unit", hint: "Custom quote" },
  { id: "handwash", label: "Portable Hand Wash Station", hint: "Add-on or standalone" },
  { id: "mixed", label: "Mixed Event Bundle (VIP + Standard + Sinks)", hint: "Tailored package" },
];

const DURATIONS = [
  "1 Day Event",
  "Weekend (2–3 Days)",
  "1 Week",
  "1 Month (Long-Term)",
  "3+ Months Project",
];

const COUNTIES = [
  "Nairobi",
  "Kiambu",
  "Kajiado (Kitengela / Ngong / Rongai)",
  "Machakos",
  "Nakuru / Naivasha",
  "Nyandarua",
  "Mombasa / Coast",
  "Kisumu / Western",
  "Eldoret / Rift Valley",
  "Other Location in Kenya",
];

const MAX_UNITS = 100;

/** Whole number of units between 1 and MAX_UNITS; anything unparseable becomes 1. */
function clampQuantity(value: string) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) ? Math.min(MAX_UNITS, Math.max(1, n)) : 1;
}

export default function QuoteBuilder() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [unitType, setUnitType] = useState(UNIT_TYPES[0].label);
  const [quantity, setQuantity] = useState("2");
  const [duration, setDuration] = useState(DURATIONS[0]);
  const [location, setLocation] = useState(COUNTIES[0]);
  const [eventDate, setEventDate] = useState("");
  const [guests, setGuests] = useState("");
  const [attendant, setAttendant] = useState(true);

  const message = [
    `Hello ${SITE.shortName}, I'd like a quote for mobile toilet hire:`,
    `• Occasion / Site: ${occasion}`,
    `• Unit Type: ${unitType}`,
    `• Quantity: ${clampQuantity(quantity)} unit(s)`,
    `• Duration: ${duration}`,
    `• Location: ${location}`,
    eventDate ? `• Date: ${eventDate}` : null,
    guests ? `• Estimated Guests / Crew: ${guests}` : null,
    `• On-site Cleaning Attendant: ${attendant ? "Yes, please include" : "Not needed"}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="rental-quote-card">
      <div className="rental-quote-card__header">
        <span className="rental-quote-badge">Instant WhatsApp Quote</span>
        <h3>Configure your hire &amp; get pricing in minutes</h3>
      </div>

      <div className="rental-quote-grid">
        <label className="rental-field">
          <span>Occasion or site type</span>
          <select value={occasion} onChange={(e) => setOccasion(e.target.value)}>
            {OCCASIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="rental-field">
          <span>Unit type</span>
          <select value={unitType} onChange={(e) => setUnitType(e.target.value)}>
            {UNIT_TYPES.map((item) => (
              <option key={item.id} value={item.label}>
                {item.label} ({item.hint})
              </option>
            ))}
          </select>
        </label>

        <label className="rental-field">
          <span>Number of units</span>
          <input
            type="number"
            min={1}
            max={MAX_UNITS}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            onBlur={() => setQuantity(String(clampQuantity(quantity)))}
          />
        </label>

        <label className="rental-field">
          <span>Hire duration</span>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            {DURATIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="rental-field">
          <span>Delivery location / county</span>
          <select value={location} onChange={(e) => setLocation(e.target.value)}>
            {COUNTIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="rental-field">
          <span>Event / start date</span>
          <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
        </label>

        <label className="rental-field rental-field--full">
          <span>Estimated guests or site crew (optional)</span>
          <input
            type="text"
            placeholder="e.g. 150 guests or 35 workers"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />
        </label>
      </div>

      <label className="rental-checkbox">
        <input type="checkbox" checked={attendant} onChange={(e) => setAttendant(e.target.checked)} />
        <span>Include a uniformed cleaning attendant &amp; fresh supplies (recommended for events)</span>
      </label>

      <div className="rental-quote-actions">
        <a className="rental-button rental-button--primary" href={whatsappHref} target="_blank" rel="noreferrer">
          Send Quote Request on WhatsApp <span aria-hidden="true">→</span>
        </a>
        <a className="rental-button rental-button--outline-dark" href={`tel:${SITE.phoneTel}`}>
          Call {SITE.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
