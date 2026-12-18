import { Fragment } from "react";

const path = ["Mechanic", "Tech Support", "Dealer Websites"];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function OffTheClock() {
  return (
    <div className="otc">
      <div className="otc-head" data-reveal>
        <div>
          <span className="label">Off the Clock</span>
          <h3>Wrenches, Cards &amp; Code</h3>
        </div>
        <div className="shift" aria-label="Career path">
          {path.map((step, i) => (
            <Fragment key={step}>
              {i > 0 && <Arrow />}
              <span className={i === path.length - 1 ? "on" : undefined}>
                <i>{i + 1}</i>
                {step}
              </span>
            </Fragment>
          ))}
        </div>
      </div>

      <div className="cards3" data-reveal-group>
        <article className="card">
          <div className="ico">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 13l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 8l2 5v4a1 1 0 0 1-1 1h-1M3 13v4a1 1 0 0 0 1 1h1M3 13h18M9 18h6" />
              <circle cx="7" cy="17.5" r="2" />
              <circle cx="17" cy="17.5" r="2" />
            </svg>
          </div>
          <h3>The Garage</h3>
          <p>
            I am really into cars. My daily is a 2019 Ford Fiesta ST and my project is a 1998 Honda Prelude that I keep
            running and improving myself.
          </p>
          <div className="tags">
            <span className="tag">1998 Honda Prelude</span>
            <span className="tag">2019 Ford Fiesta ST</span>
          </div>
        </article>

        <article className="card">
          <div className="ico">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.5-.7-.7-2.5z" />
            </svg>
          </div>
          <h3>Wrench to Keyboard</h3>
          <p>
            My first job was as a mechanic. I moved into tech and was genuinely happy to land at companies building
            websites for car dealerships, where both worlds finally meet.
          </p>
          <div className="road">
            <b>Mechanic</b>
            <i />
            <b>Tech Support</b>
            <i />
            <b>Dealer Sites</b>
          </div>
        </article>

        <article className="card">
          <div className="ico">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="3" width="11" height="16" rx="1.5" transform="rotate(-10 9.5 11)" />
              <rect x="9" y="4" width="11" height="16" rx="1.5" />
              <circle cx="14.5" cy="12" r="2.6" />
              <path d="M11.9 12h5.2" />
            </svg>
          </div>
          <h3>The Collection</h3>
          <p>
            I collect Pokémon cards and sports cards. Part nostalgia, part the thrill of the hunt for the next one.
          </p>
          <div className="tags">
            <span className="tag">Pokémon TCG</span>
            <span className="tag">Sports Cards</span>
          </div>
        </article>
      </div>
    </div>
  );
}
