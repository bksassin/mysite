const LINKEDIN = "https://www.linkedin.com/in/brandon-sassin-163090188/";

const gauges = [
  { label: "Location", value: "Chesapeake, VA" },
  { label: "Expertise", value: "Support Development" },
  { label: "Current Role", value: "CXS @ DealerOn" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <span className="plate">
          <i>VA</i>Customer Experience Specialist @ DealerOn
        </span>
        <h1>
          Brandon<span>Sassin</span>
        </h1>
        <p className="tagline">Support Engineer &amp; Developer</p>
        <p className="sub">
          10+ years of technical support and web development across SaaS platforms, proprietary CMS solutions, and
          customer-facing web technologies. Based in Chesapeake, VA, born and raised in Virginia Beach. On the side, I
          build with AI.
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
        </div>
        <div className="gauges">
          {gauges.map((g) => (
            <div key={g.label} className="gauge">
              <small>{g.label}</small>
              <div>{g.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
