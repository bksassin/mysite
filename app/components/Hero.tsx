import { OPEN_TO_WORK, RESUME_HREF, RESUME_NAME } from "./links";
const LINKEDIN = "https://www.linkedin.com/in/brandon-sassin-163090188/";

const gauges = [
  { label: "Location", value: "Chesapeake, VA" },
  { label: "Expertise", value: "Support Development" },
  {
    label: "Current Role",
    value: "CXS @ DealerOn",
    status: OPEN_TO_WORK ? "Open to new roles" : "Not looking",
    open: OPEN_TO_WORK,
  },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>
          Brandon<span>Sassin</span>
        </h1>
        <p className="tagline">Support Engineer &amp; Developer</p>
        <p className="sub">
          10+ years of technical support and web development across SaaS platforms, proprietary CMS solutions, and
          customer-facing web technologies. Based in Chesapeake, VA, born and raised in Virginia Beach. I also build apps of my own.
        </p>
        <div className="cta">
          <a href="#projects" className="btn red">
            View Projects{" "}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href={LINKEDIN} className="btn" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={RESUME_HREF} download={RESUME_NAME} className="btn">
            Resume
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
          </a>
        </div>
        <div className="gauges">
          {gauges.map((g) => (
            <div key={g.label} className="gauge">
              <small>{g.label}</small>
              <div>{g.value}</div>
              {"status" in g && <em className={g.open ? "open" : undefined}>{g.status}</em>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
