import { OPEN_TO_WORK, RESUME_HREF, RESUME_NAME, sections } from "./links";

export default function Footer() {
  return (
    <footer id="connect" className="connect">
      <div className="wrap" data-reveal-group>
        <div>
          <span className="label" data-reveal="left">05 / Connect</span>
          <h2 data-reveal="left">Find Me Online</h2>
          <p>
            {OPEN_TO_WORK
              ? "I'm open to a new role. Reach out on LinkedIn or take a look at my resume."
              : "I'm happily employed at DealerOn and not looking, but always glad to connect. Reach out on LinkedIn or take a look at my resume."}
          </p>
        </div>
        <div className="btns">
          <a
            href="https://www.linkedin.com/in/brandon-sassin-163090188/"
            className="btn red"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 2.9V21h-4z" />
            </svg>
            LinkedIn
          </a>
          <a href="https://github.com/bksassin" className="btn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
            </svg>
            GitHub
          </a>
          <a
            href="https://www.credly.com/badges/3ba254ad-5d5c-4a03-b6a7-8375c2506258/public_url"
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="9" r="6" />
              <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
            </svg>
            Credly
          </a>
          <a href={RESUME_HREF} download={RESUME_NAME} className="btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6" />
            </svg>
            Resume PDF
          </a>
        </div>
      </div>
      <div className="foot">
        <div className="wrap">
          <span>© 2026 Brandon Sassin</span>
          <nav>
            {sections.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
