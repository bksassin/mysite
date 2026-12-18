import type { ReactNode } from "react";

export const RESUME_HREF = "/up_3jiih3ht337oa0-BRANDON-SASSIN-Resume.pdf";
export const RESUME_NAME = "Brandon-Sassin-Resume.pdf";

export const sections = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#connect", label: "Connect" },
];

const tabIcons: Record<string, ReactNode> = {
  "#about": (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  "#experience": <path d="M6 21 10 3M18 21 14 3M12 6v2M12 11v2M12 16v2" />,
  "#skills": (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
    </>
  ),
  "#projects": (
    <>
      <rect x="3" y="4" width="18" height="13" rx="1.5" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  "#connect": (
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  ),
};

export default function Nav() {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a href="#top" className="logo" aria-label="Brandon Sassin, back to top">
            <b>BS</b>
          </a>
          <nav className="links">
            {sections.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </nav>
          <a href={RESUME_HREF} download={RESUME_NAME} className="btn red resume" aria-label="Download resume (PDF)">
            <svg className="resume-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
            <span>Resume</span>
          </a>
        </div>
      </header>

      <nav className="tabbar" aria-label="Sections">
        {sections.map((s) => (
          <a key={s.href} href={s.href}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {tabIcons[s.href]}
            </svg>
            {s.label}
          </a>
        ))}
      </nav>
    </>
  );
}
