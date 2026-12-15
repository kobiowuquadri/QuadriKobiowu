import EngineeringDrawing from '../EngineeringDrawing/EngineeringDrawing';

const services = [
  { variant: 'backend', title: 'Backend systems', description: 'APIs, queues, and payment workflows that handle retries and keep records consistent.', tags: ['Go', 'Node.js', 'PostgreSQL', 'Redis'] },
  { variant: 'security', title: 'Platform security', description: 'Access controls, scoped permissions, and audit trails for businesses adopting AI tools.', tags: ['Authorization', 'AI security'] },
  { variant: 'linux', title: 'Linux & infrastructure', description: 'Linux environments, reverse proxies, and deployment workflows for production services.', tags: ['Linux', 'Docker', 'Nginx'] },
  { variant: 'product', title: 'Web & mobile products', description: 'Marketplaces, dashboards, and mobile apps that connect customers and operators to the same backend.', tags: ['React', 'React Native', 'Flutter'] },
];

export default function Services() {
  return (
    <section id="services" className="section-block capability-section">
      <div className="shell">
        <p className="eyebrow"><span className="eyebrow-line" />Capabilities</p>
        <h2 className="section-title">Engineering focus</h2>
        <div className="capability-grid">
          {services.map(({ variant, title, description, tags }) => (
            <article className={`capability-card capability-${variant}`} key={variant}>
              <h3>{title}</h3>
              <EngineeringDrawing variant={variant} />
              <div className="capability-body">
                <p>{description}</p>
                <ul className="tech-tags" aria-label="Technologies and methods">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
