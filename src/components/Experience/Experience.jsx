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

export default function Experience() {
  return (
    <section id="experience" className="section-block">
      <div className="shell">
        <p className="eyebrow"><span className="eyebrow-line" />Background</p>
        <h2 className="section-title">Experience & education</h2>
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
      </div>
    </section>
  );
}
