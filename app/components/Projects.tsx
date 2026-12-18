import Image from "next/image";

const aiHq = {
  features: [
    "Atlas plus seven specialist agents for development, design, research, QA, and docs",
    "Agents read and edit files, run commands, and search the web under a permission engine",
    "Task board with Kanban, dependencies, milestones, and review loops",
    "Works with local models through Ollama, free hosted providers, or Claude",
  ],
  tech: ["TypeScript", "React", "Node.js", "Express", "SQLite", "Claude Agent SDK", "Ollama"],
};

const whoDey = {
  href: "https://whodey-tracker.web.app/",
  features: [
    "Next-game countdown with kickoff time, stadium, and broadcast network",
    "Where to watch: a ZIP code or your location picks the TV market and local station, plus radio",
    "Live game tracker that refreshes about every 20 seconds while the app is open",
    "AFC North standings, full schedule, last-five results, and news from ESPN and Bengals.com",
    "Works offline: schedules, standings, and news are cached on your device",
  ],
  tech: ["React", "Vite", "PWA", "Firebase Hosting", "ESPN & nflverse data"],
};

const tools = [
  {
    title: "JWT Debugger & Secret Inspector Pro",
    href: "https://jwt-debugger-inspector.vercel.app/",
    desc: "100% client-side JWT decoder: inspect header, payload claims, and signature; check iat/exp; verify signature with a secret or public key.",
    feats: "Client-side decoding · Claims & expiration · Signature verification · Sample tokens · Copy header/payload/signature",
    tags: ["JavaScript", "JWT", "Vercel"],
  },
  {
    title: "JSON/YAML Formatter & Validator Pro",
    href: "https://json-yaml-formatter-pro.vercel.app/",
    desc: "Private, client-side JSON/YAML formatter and validator: beautify, minify, JSON⇄YAML, indent options, instant validation.",
    feats: "Format / beautify · Minify · JSON ⇄ YAML conversion · 2 / 4 space or tab indent · Instant validation",
    tags: ["JavaScript", "JSON", "YAML", "Vercel"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="alt">
      <div className="wrap">
        <span className="label" data-reveal="left">04 / Projects</span>
        <h2 data-reveal="left">In the Shop</h2>

        <article className="feat" data-reveal>
          <div className="shot">
            <Image
              src="/projects/ai-hq-overview.png"
              width={1600}
              height={1000}
              alt="AI Headquarters dashboard showing the Virtual Office with each agent at its desk and live run activity"
              sizes="(max-width: 960px) 100vw, 640px"
            />
          </div>
          <div className="feat-body">
            <span className="status">
              <i />
              Running locally · Private build
            </span>
            <h3>AI Headquarters</h3>
            <div className="co">Multi-Agent AI Workspace</div>
            <p>
              A personal multi-agent AI workspace I built and run on my own machine. You talk to one primary AI, Atlas,
              who plans the work, delegates to specialist agents, and reports back. A Virtual Office shows every agent at
              its desk, animated from the real state of its runs.
            </p>
            <ul className="checks">
              {aiHq.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="tags">
              {aiHq.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <p className="note">{"// Not public yet. It runs locally on my machine. Happy to demo it live."}</p>
          </div>
        </article>

        <article className="feat" data-reveal>
          <div className="shot">
            <Image
              src="/projects/whodey-tracker.png"
              width={1600}
              height={1000}
              alt="Who Dey Tracker home screen: next-game countdown against Carolina, where-to-watch card, 9-4 record, AFC North standings, and a news feed"
              sizes="(max-width: 960px) 100vw, 640px"
            />
          </div>
          <div className="feat-body">
            <span className="status">
              <i />
              Live · Free and ad-free
            </span>
            <h3>Who Dey Tracker</h3>
            <div className="co">Bengals Game Day Companion</div>
            <p>
              A fan-built Cincinnati Bengals companion app. One screen answers the game-day questions: when is kickoff,
              what channel is it on where I live, what is the score right now, and where do we stand in the division.
              Independent and unofficial, with all original graphics. The tiger in the corner of this site is its mascot.
            </p>
            <ul className="checks">
              {whoDey.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="tags">
              {whoDey.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <a href={whoDey.href} className="btn red" target="_blank" rel="noopener noreferrer">
              Open Who Dey Tracker
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <p className="note">{"// Independent fan app. Not affiliated with the Cincinnati Bengals or the NFL."}</p>
          </div>
        </article>

        <div className="duo" data-reveal-group>
          {tools.map((tool) => (
            <article key={tool.title} className="tool">
              <span className="live">● LIVE ON VERCEL</span>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
              <p className="feats">{tool.feats}</p>
              <div className="tags">
                {tool.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <a href={tool.href} className="btn red" target="_blank" rel="noopener noreferrer">
                Launch{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
