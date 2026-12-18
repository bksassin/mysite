"use client";

import { useEffect, useState } from "react";
import { RESUME_HREF, RESUME_NAME, sections } from "./links";

/**
 * Sticky top bar. On phones (<= 720px, see theme.css) the links collapse into a
 * hamburger dropdown that also carries the resume. The dropdown and its scrim are
 * rendered as siblings of the header, not children: Chrome mispaints fixed-position
 * descendants of an element with backdrop-filter, which the header uses.
 */
export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a href="#top" className="logo" aria-label="Brandon Sassin, back to top" onClick={close}>
            <b>BS</b>
          </a>
          <nav className="links">
            {sections.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </nav>
          <a href={RESUME_HREF} download={RESUME_NAME} className="btn red resume">
            Resume
          </a>
          <button
            type="button"
            className="mbtn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <button type="button" className={open ? "mscrim open" : "mscrim"} aria-label="Close menu" tabIndex={-1} onClick={close} />
      <nav id="mobile-menu" className={open ? "mmenu open" : "mmenu"} aria-label="Site menu" aria-hidden={!open}>
        {sections.map((s, i) => (
          <a key={s.href} href={s.href} className="item" onClick={close} tabIndex={open ? 0 : -1}>
            {s.label}
            <small>0{i + 1}</small>
          </a>
        ))}
        <a href={RESUME_HREF} download={RESUME_NAME} className="btn red" onClick={close} tabIndex={open ? 0 : -1}>
          Resume (PDF)
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </svg>
        </a>
      </nav>
    </>
  );
}
