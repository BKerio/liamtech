"use client";

import { useState } from "react";
import { SITE, whatsappLink } from "@/lib/site";

/** Guests per toilet by event length (rule of thumb; we confirm numbers with every customer). */
const DURATIONS = [
  { id: "short", label: "Up to 4 hours", perToilet: 75 },
  { id: "mid", label: "4 to 6 hours", perToilet: 60 },
  { id: "long", label: "6 to 10 hours", perToilet: 50 },
  { id: "allday", label: "All day or overnight", perToilet: 40 },
] as const;

const WORKERS_PER_TOILET = 20;
const MAX_PEOPLE = 20000;

type Mode = "event" | "site";
type Line = { qty: number; label: string };

function toCount(value: string) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) ? Math.min(MAX_PEOPLE, Math.max(0, n)) : 0;
}

function plural(n: number, one: string, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}

function recommend(mode: Mode, people: number, durationId: string, alcohol: boolean, vip: boolean): Line[] {
  if (people <= 0) return [];
  if (mode === "site") {
    const toilets = Math.max(1, Math.ceil(people / WORKERS_PER_TOILET));
    return [
      { qty: toilets, label: "standard portable toilet" },
      { qty: Math.max(1, Math.ceil(toilets / 4)), label: "handwash station" },
    ];
  }
  const duration = DURATIONS.find((d) => d.id === durationId) ?? DURATIONS[1];
  const perToilet = duration.perToilet * (alcohol ? 0.8 : 1);
  let toilets = Math.max(1, Math.ceil(people / perToilet));
  const lines: Line[] = [];
  // A 1+1 trailer does the work of two toilets.
  if (vip && people >= 40) {
    lines.push({ qty: 1, label: "VIP 1+1 trailer" });
    toilets = Math.max(0, toilets - 2);
  }
  if (toilets > 0) {
    lines.push({ qty: toilets, label: "standard portable toilet" });
    lines.push({ qty: Math.max(1, Math.ceil(toilets / 4)), label: "handwash station" });
  }
  if (people >= 150) lines.push({ qty: 1, label: "accessible unit" });
  return lines;
}

export default function ToiletCalculator({ initialMode = "event" }: { initialMode?: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [people, setPeople] = useState(initialMode === "site" ? "40" : "200");
  const [duration, setDuration] = useState<string>("mid");
  const [alcohol, setAlcohol] = useState(true);
  const [vip, setVip] = useState(true);

  const count = toCount(people);
  const lines = recommend(mode, count, duration, alcohol, vip);
  const durationLabel = DURATIONS.find((d) => d.id === duration)?.label ?? "";

  const message = [
    `Hello ${SITE.shortName}, I used the calculator on your website.`,
    mode === "event"
      ? `Event: ${count} guests, ${durationLabel.toLowerCase()}${alcohol ? ", drinks served" : ""}.`
      : `Work site: ${count} workers.`,
    `Suggested: ${lines.map((l) => plural(l.qty, l.label)).join(", ")}.`,
    "Could you confirm availability and a price?",
  ].join("\n");

  return (
    <div className="calc">
      <div className="calc__tabs" role="group" aria-label="What is it for?">
        <button type="button" aria-pressed={mode === "event"} onClick={() => setMode("event")}>
          An event
        </button>
        <button type="button" aria-pressed={mode === "site"} onClick={() => setMode("site")}>
          A work site
        </button>
      </div>

      <div className="calc__body">
        <div className="calc__inputs">
          <label className="field">
            <span className="field__label">{mode === "event" ? "Number of guests" : "Number of workers on site"}</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_PEOPLE}
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              onBlur={() => setPeople(String(toCount(people) || ""))}
            />
          </label>

          {mode === "event" && (
            <>
              <label className="field">
                <span className="field__label">How long does it run?</span>
                <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                  {DURATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="check">
                <input type="checkbox" checked={alcohol} onChange={(e) => setAlcohol(e.target.checked)} />
                <span>Drinks will be served</span>
              </label>
              <label className="check">
                <input type="checkbox" checked={vip} onChange={(e) => setVip(e.target.checked)} />
                <span>Include a VIP trailer for main guests</span>
              </label>
            </>
          )}
        </div>

        <div className="calc__result" aria-live="polite">
          <p className="calc__result-label">You will probably need</p>
          {lines.length ? (
            <ul>
              {lines.map((l) => (
                <li key={l.label}>
                  <span className="calc__qty">{l.qty}</span>
                  <span>{plural(l.qty, l.label).replace(/^\d+ /, "")}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="calc__empty">Enter the number of {mode === "event" ? "guests" : "workers"}.</p>
          )}
          <p className="calc__fineprint">
            {mode === "event"
              ? "Based on one toilet per 50–75 guests, adjusted for length and drinks."
              : `Based on one toilet per ${WORKERS_PER_TOILET} workers, serviced weekly.`}{" "}
            We confirm the final numbers with you.
          </p>
          {lines.length > 0 && (
            <a className="btn btn--solid" href={whatsappLink(message)} target="_blank" rel="noreferrer">
              Send this to us on WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
