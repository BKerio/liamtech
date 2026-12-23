import { SITE } from "@/lib/site";
import Glyph from "@/components/site/Glyph";
import Logo from "@/components/site/Logo";
import MobileMenu from "@/components/site/MobileMenu";
import { NAV_LINKS } from "@/components/site/nav";

export default function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="wrap site-header__bar">
        <Logo />
        <nav className="site-nav" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="site-header__actions">
          <a className="site-header__phone" href={`tel:${SITE.phoneTel}`}>
            <Glyph name="phone" size={16} />
            {SITE.phoneDisplay}
          </a>
          <a className="btn btn--solid btn--sm" href="/contact/#quote">
            Get a quote
          </a>
          <MobileMenu phoneTel={SITE.phoneTel} phoneDisplay={SITE.phoneDisplay} />
        </div>
      </div>
    </header>
  );
}
