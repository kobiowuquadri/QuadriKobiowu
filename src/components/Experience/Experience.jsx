import { FiAward, FiCpu, FiGitPullRequest, FiGlobe } from 'react-icons/fi';

const experiences = [
    {
        title: "Software Engineer",
        company: "Freelance & Contract Projects",
        location: "Nigeria / Remote",
        period: "Present",
        responsibilities: [
            "Build software solutions for startups, businesses, NGOs, educational organizations, and technology companies",
            "Engineer backend systems and APIs with a focus on payment workflows, idempotency, transaction safety, and race-condition prevention",
            "Design database models, authentication flows, third-party integrations, background jobs, and deployment pipelines",
            "Deliver complete web and mobile products while keeping backend reliability and operational correctness central",
            "Currently learning Java and deepening my understanding of backend architecture for fintech-scale systems"
        ]
    },
    {
        title: "Former CTO",
        company: "NAGIDA Foods",
        website: "https://www.nagidafoods.com/",
        location: "Hybrid",
        period: "2024 - 2025",
        responsibilities: [
            "Led technical strategy for a food and operations-driven business platform",
            "Worked with leadership and engineering collaborators to align product delivery with business goals",
            "Improved system planning, team coordination, and delivery processes for scalable internal operations"
        ]
    },
    {
        title: "Program Coordinator & Instructor",
        company: "Kodelift Initiative",
        website: "https://kodelift.ng/",
        location: "Ibadan, Nigeria",
        period: "2025",
        responsibilities: [
            "Coordinated a grassroots technology education program for secondary school students",
            "Designed practical learning paths, mentorship structures, and real-world software development activities",
            "Mentored young developers on engineering fundamentals, project building, and problem-solving discipline"
        ]
    }
];

const education = {
    degree: "Bachelor of Science - Computer Science",
    institution: "University of Ibadan"
};

const highlights = [
  { icon: FiGitPullRequest, type: 'Open source', title: 'Actual Budget', detail: 'I submitted a TypeScript migration for the sync server’s CORS proxy, with regression tests for URL validation and response handling.', link: 'https://github.com/actualbudget/actual/pull/9348', label: 'View pull request #9348' },
  { icon: FiGlobe, type: 'Hackathon · 14–15 Nov 2026', title: 'NASA Space Apps Challenge', detail: 'Received the Galactic Problem Solver certificate for participating in the 2026 challenge addressing problems on Earth and in space.' },
  { icon: FiCpu, type: 'Hackathon · Nov 2026', title: 'Wale Lab NextGen AI Hackathon', detail: 'Participated in Wale University’s hackathon on practical applications of AI. The university issued my participation certificate on 18 November.' },
  { icon: FiAward, type: 'Academic award', title: 'Overall Best Student in Mathematics', detail: 'My high school awarded me its top mathematics distinction.' },
];

export default function Experience() {
  return (
    <section id="experience" className="section-block">
      <div className="shell">
        <p className="eyebrow"><span className="eyebrow-line" />Background</p>
        <h2 className="section-title">Experience & education</h2>
        <div className="background-layout">
          <div className="experience-list">
            {experiences.map((role) => (
              <details key={role.company}>
                <summary>{role.title}<span>{role.company} · {role.period}</span></summary>
                <p className="item-meta mt-3">{role.location}</p>
                <ul>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
                {role.website && <a className="text-link" href={role.website} target="_blank" rel="noreferrer">{role.company} website</a>}
              </details>
            ))}
            <p className="education-entry">{education.degree}<span>{education.institution}</span></p>
          </div>
          <div className="recognition-list">
            <h3>Open source & recognition</h3>
            {highlights.map(({ icon: Icon, type, title, detail, link, label }) => <article key={title}>
              <span className="highlight-icon"><Icon aria-hidden="true" /></span>
              <div><span className="item-meta">{type}</span><h4>{title}</h4><p>{detail}</p>{link && <a href={link} className="text-link" target="_blank" rel="noreferrer">{label}</a>}</div>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
