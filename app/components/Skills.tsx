const specs: { title: string; rows: [string, string][] }[] = [
  {
    title: "Languages & Frameworks",
    rows: [
      ["Markup", "HTML, CSS / SCSS, TailwindCSS, Bootstrap"],
      ["Languages", "JavaScript, TypeScript, PHP"],
      ["Frameworks", "Angular, React, Next.js, jQuery"],
      ["Runtime", "Node.js"],
    ],
  },
  {
    title: "AI & Automation",
    rows: [
      ["Agents", "Claude Code, Claude Agent SDK"],
      ["Orchestration", "Multi-Agent Workflows"],
      ["Models", "Ollama (Local Models), OpenAI-Compatible APIs"],
      ["Craft", "Prompt Design"],
    ],
  },
  {
    title: "Platforms & Infrastructure",
    rows: [
      ["CMS", "WordPress, Drupal, Shopify, Proprietary CMS"],
      ["Data", "MySQL, SQLite"],
      ["Cloud", "AWS, Google Firebase, Vercel"],
      ["Systems", "Git, Linux / LAMP, Windows, Mac"],
    ],
  },
  {
    title: "Support Operations",
    rows: [
      ["Tools", "Salesforce, Zendesk, Jira"],
      ["Quality", "Case Review & QA, Root-Cause Diagnosis"],
      ["Knowledge", "Knowledge Base Management, Internal Tooling & Docs"],
      ["Process", "SLA & Escalation Workflows, De-escalation"],
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <span className="label" data-reveal="left">03 / Skills</span>
        <h2 data-reveal="left">Spec Sheet</h2>
        <div className="specs" data-reveal-group>
          {specs.map((spec, i) => (
            <div key={spec.title} className="spec">
              <h3>
                {spec.title} <small>{`SPEC-0${i + 1}`}</small>
              </h3>
              <dl>
                {spec.rows.map(([k, v]) => [<dt key={`${k}-k`}>{k}</dt>, <dd key={`${k}-v`}>{v}</dd>])}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
