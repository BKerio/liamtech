"use client";

import { useState } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import Glyph from "@/components/site/Glyph";

const OCCASIONS = [
  "Wedding or ruracio",
  "Corporate event",
  "Construction or work site",
  "Private party or family function",
  "Concert, festival or sports event",
  "Funeral or memorial",
  "Buying units",
];

const UNIT_TYPES = [
  "VIP 1+1 trailer",
  "Standard portable toilets",
  "Accessible unit",
  "Handwash stations only",
  "A mix (VIP, standard and handwash)",
  "Not sure yet, please advise",
];

const DURATIONS = ["One day", "A weekend (2–3 days)", "One week", "One month", "Three months or more"];

const AREAS = [
  "Nairobi",
  "Kiambu",
  "Kajiado (Kitengela, Ngong, Rongai)",
  "Machakos (Syokimau, Athi River)",
  "Naivasha or Nakuru",
  "Nyandarua",
  "Mombasa or the coast",
  "Kisumu or western Kenya",
  "Eldoret or North Rift",
  "Somewhere else",
];

const MAX_UNITS = 100;

/** Whole number of units between 1 and MAX_UNITS; anything unparseable becomes 1. */
function clampQuantity(value: string) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) ? Math.min(MAX_UNITS, Math.max(1, n)) : 1;
}

export default function QuoteBuilder() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [unitType, setUnitType] = useState(UNIT_TYPES[0]);
  const [quantity, setQuantity] = useState("2");
  const [duration, setDuration] = useState(DURATIONS[0]);
  const [area, setArea] = useState(AREAS[0]);
  const [place, setPlace] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guests, setGuests] = useState("");
  const [attendant, setAttendant] = useState(true);

  const message = [
    `Hello ${SITE.shortName}, I'd like a quote for toilet hire.`,
    `For: ${occasion}`,
    `Units: ${unitType} × ${clampQuantity(quantity)}`,
    `How long: ${duration}`,
    `Where: ${place ? `${place}, ` : ""}${area}`,
    eventDate ? `Date: ${eventDate}` : null,
    guests ? `Guests or workers: ${guests}` : null,
    `Attendant: ${attendant ? "Yes, please" : "Not needed"}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <form className="quote" onSubmit={(e) => e.preventDefault()} aria-label="Quote request">
      <div className="quote__grid">
        <label className="field">
          <span className="field__label">What is it for?</span>
          <select value={occasion} onChange={(e) => setOccasion(e.target.value)}>
            {OCCASIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Event or start date</span>
          <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
        </label>

        <label className="field">
          <span className="field__label">Units</span>
          <select value={unitType} onChange={(e) => setUnitType(e.target.value)}>
            {UNIT_TYPES.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">How many?</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_UNITS}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            onBlur={() => setQuantity(String(clampQuantity(quantity)))}
          />
        </label>

        <label className="field">
          <span className="field__label">For how long?</span>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            {DURATIONS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">County or area</span>
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">
            Venue or estate <em>optional</em>
          </span>
          <input
            type="text"
            maxLength={80}
            placeholder="e.g. Windsor, Karen"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="field__label">
            Guests or workers <em>optional</em>
          </span>
          <input
            type="text"
            maxLength={40}
            placeholder="e.g. 250 guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />
        </label>
      </div>

      <label className="check">
        <input type="checkbox" checked={attendant} onChange={(e) => setAttendant(e.target.checked)} />
        <span>Include an attendant to keep the units clean during the event</span>
      </label>

      <div className="quote__actions">
        <a className="btn btn--solid" href={whatsappLink(message)} target="_blank" rel="noreferrer">
          <Glyph name="whatsapp" /> Send on WhatsApp
        </a>
        <a className="btn btn--line" href={`tel:${SITE.phoneTel}`}>
          <Glyph name="phone" /> Or call {SITE.phoneDisplay}
        </a>
      </div>
      <p className="quote__note">This opens WhatsApp with your details filled in. Nothing is sent until you press send.</p>
    </form>
  );
}
