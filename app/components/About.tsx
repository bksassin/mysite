import OffTheClock from "./OffTheClock";

const CREDLY = "https://www.credly.com/badges/3ba254ad-5d5c-4a03-b6a7-8375c2506258/public_url";

const chips = [
  "Technical Support",
  "Support Development",
  "WordPress / PHP",
  "JavaScript / TypeScript",
  "Angular / React",
  "AI Tooling",
];

const stats = [
  { big: "10+", title: "Years in Tech", note: "Since 2016" },
  { big: "AI", title: "Builder on the Side", note: "Claude Code daily and a multi-agent workspace of my own" },
  { big: "CMS", title: "Platform Support", note: "WordPress, Drupal, Shopify, proprietary" },
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <span className="label" data-reveal="left">01 / About</span>
        <h2 data-reveal="left">Who Am I?</h2>
        <div className="about-grid" data-reveal-group>
          <div>
            <p>
              Born and raised in Virginia Beach, Virginia. I got into the tech world around 2016 and now have{" "}
              <strong>10+ years of combined experience</strong> in technical support and web development, supporting
              SaaS platforms, proprietary CMS solutions, and customer-facing web technologies. I offer a blend of
              troubleshooting prowess and coding expertise, with a specialization in{" "}
              <strong>Support Development</strong>.
            </p>
            <p>
              At DealerOn I was promoted from Customer Specialist I to <strong>Customer Experience Specialist</strong>,
              where I serve as a subject matter expert for the Customer Support team: validating cases, guiding
              resolution strategy, and driving knowledge management and process improvement. Before that, at Dealer
              Inspire / Cars Commerce, I used Salesforce, WordPress, PHP, JavaScript, and SCSS to resolve escalated
              client support tickets.
            </p>
            <div className="tags">
              {chips.map((c) => (
                <span key={c} className="tag">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.title} className="stat">
                <b>{s.big}</b>
                <div>
                  <span>{s.title}</span>
                  <em>{s.note}</em>
                </div>
              </div>
            ))}
            <div className="cert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="9" r="6" />
                <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                <path d="m9.5 9 1.7 1.7L14.5 7.5" />
              </svg>
              <div>
                <strong>Google IT Support Professional Certificate</strong>
                <a href={CREDLY} target="_blank" rel="noopener noreferrer">
                  2023 · Verified on Credly &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        <OffTheClock />
      </div>
    </section>
  );
}
