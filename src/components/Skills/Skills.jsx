const stack = [
  ['Backend & data', 'Go (Golang), Node.js, NestJS, Express, Prisma, PostgreSQL, MongoDB, Redis, and BullMQ.'],
  ['Web & mobile', 'TypeScript, React, Next.js, React Native, Expo, and Flutter.'],
  ['Infrastructure', 'Linux, Docker, Nginx, PM2, AWS, Git, and GitHub.'],
];

export default function Skills() {
  return (
    <section id="skills" className="section-block">
      <div className="shell"><h2 className="section-title">Tools I work with</h2>
        <div className="stack-list">{stack.map(([name, detail]) => <div key={name}><h3>{name}</h3><p>{detail}</p></div>)}</div>
      </div>
    </section>
  );
}
