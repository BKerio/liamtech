"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import Glyph from "./Glyph";
import { NAV_LINKS } from "./nav";

export default function MobileMenu({ phoneTel, phoneDisplay }: { phoneTel: string; phoneDisplay: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = useId();

  // Close on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <Glyph name={open ? "close" : "menu"} size={22} />
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <div className="mobile-menu" id={id} hidden={!open}>
        <nav aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--solid btn--block" href={`tel:${phoneTel}`}>
          <Glyph name="phone" /> Call {phoneDisplay}
        </a>
      </div>
    </>
  );
}
