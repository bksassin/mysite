type Job = {
  year: string;
  title: string;
  company: string;
  location: string;
  dates: string;
  summary: string;
  bullets: string[];
  tags: string[];
  current?: boolean;
};

const jobs: Job[] = [
  {
    year: "2026",
    current: true,
    title: "Customer Experience Specialist (CXS)",
    company: "DealerOn",
    location: "Chesapeake, VA",
    dates: "Feb 2026 – Present",
    summary:
      "Subject matter expert for DealerOn's Customer Support team, validating support cases, guiding resolution strategy, and driving knowledge management and process improvement initiatives.",
    bullets: [
      "Serve as SME for Customer Support processes, reviewing and validating support cases for quality, accuracy, and adherence to workflows.",
      "Provide guidance and recommended resolution paths through detailed internal case reviews.",
      "Promote knowledge adoption by linking relevant Support Knowledge Base (SKB) resources.",
      "Identify documentation gaps and collaborate with knowledge management teams to create or update SKBs.",
      "Analyze recurring case trends and recommend workflow, intake, and consistency improvements.",
    ],
    tags: ["Support QA", "Knowledge Management", "Process Improvement", "Case Review", "Salesforce"],
  },
  {
    year: "2024",
    title: "Customer Specialist I",
    company: "DealerOn",
    location: "Virginia Beach, VA",
    dates: "Dec 2024 – Feb 2026",
    summary: "Advanced technical support for DealerOn's automotive website platform across phone, ticket, and email.",
    bullets: [
      "Delivered phone, ticket, and email technical support while consistently meeting SLA and quality targets.",
      "Resolved complex cases involving DealerOn's proprietary CMS, HTML, CSS, JavaScript, and third-party integrations.",
      "Diagnosed root causes of platform, content, and front-end issues.",
      "Developed internal tooling and documentation that improved support workflows.",
    ],
    tags: ["Proprietary CMS", "HTML", "CSS", "JavaScript", "Third-Party Integrations", "Internal Tooling"],
  },
  {
    year: "2023",
    title: "Support Developer",
    company: "Dealer Inspire (CARS Commerce)",
    location: "Virginia Beach, VA",
    dates: "Sep 2023 – Sep 2024",
    summary:
      "Advanced technical support for automotive dealership websites built on WordPress, handling escalations from Tier 1.",
    bullets: [
      "Resolved complex tickets using PHP, JavaScript, SCSS, and Advanced Custom Fields (ACF) in WordPress.",
      "Managed tickets through Salesforce, meeting or exceeding SLA targets.",
      "Collaborated with Tier 1 to streamline escalation and knowledge sharing.",
    ],
    tags: ["WordPress", "PHP", "JavaScript", "SCSS", "ACF", "Salesforce"],
  },
  {
    year: "2021",
    title: "Developer",
    company: "Chitra Productions",
    location: "Norfolk, VA",
    dates: "Feb 2021 – Jan 2023",
    summary: "Development team member at a woman-owned Defense Department contractor.",
    bullets: [
      "Designed and developed a scalable summer internship application using Node.js, Angular, and AWS Amplify for hundreds of thousands of users.",
      "Contributed to 200+ hours of interactive trainee courses in Adobe Captivate using JavaScript and CSS.",
    ],
    tags: ["Node.js", "Angular", "AWS Amplify", "JavaScript", "CSS", "Adobe Captivate"],
  },
  {
    year: "2016",
    title: "Technical Support 1E",
    company: "InMotion Hosting",
    location: "Virginia Beach, VA",
    dates: "Mar 2016 – 2021",
    summary: "Tier 1 expert in a LAMP hosting environment handling direct inquiries and escalations.",
    bullets: [
      "Used Linux CLI to troubleshoot website, email, and server issues.",
      "Supported popular CMS platforms, server configurations, email systems, and DNS.",
      "Performed WordPress installs, backups, restorations, and complex troubleshooting.",
    ],
    tags: ["Linux CLI", "LAMP", "WordPress", "DNS", "Email Systems", "cPanel"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="alt">
      <div className="wrap">
        <span className="label" data-reveal="left">02 / Experience</span>
        <h2 data-reveal="left">The Road So Far</h2>
        <div className="track" data-reveal-group>
          {jobs.map((job) => (
            <div key={job.title} className={job.current ? "job now" : "job"}>
              <span className="marker">{job.year}</span>
              <div className="jcard">
                <div className="jtop">
                  <div>
                    <h3>{job.title}</h3>
                    <div className="co">
                      {job.company} <em>· {job.location}</em>
                    </div>
                  </div>
                  <span className="when">{job.dates}</span>
                </div>
                <p>{job.summary}</p>
                <ul>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="tags">
                  {job.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
