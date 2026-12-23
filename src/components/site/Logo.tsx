import { SITE } from "@/lib/site";

/** Wordmark: a cabin with a vent and door, then the name. */
export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <a className={`logo logo--${tone}`} href="/" aria-label={`${SITE.shortName}, home`}>
      <svg className="logo__mark" viewBox="0 0 32 40" aria-hidden="true" focusable="false">
        <path d="M3 9a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v28H3V9Z" className="logo__cabin" />
        <path d="M11 9h10" className="logo__vent" />
        <path d="M10 15h12v22H10z" className="logo__door" />
        <circle cx="19" cy="26" r="1.4" className="logo__handle" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">{SITE.shortName}</span>
        <span className="logo__sub">Mobile toilet hire</span>
      </span>
    </a>
  );
}
