import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1>We couldn&apos;t find that page.</h1>
        <p>It may have moved when we rebuilt the site. These are the pages most people want:</p>
        <ul className="not-found__links">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/units/">Our units</a>
          </li>
          <li>
            <a href="/contact/#quote">Get a quote</a>
          </li>
        </ul>
        <p>
          Or call us on <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}
