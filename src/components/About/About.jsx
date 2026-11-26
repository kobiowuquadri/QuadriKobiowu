import { FiAward, FiFileText, FiGitPullRequest, FiGlobe, FiCpu } from 'react-icons/fi';
import myCV from '../../assets/QUADRI_ KOBIOWU_ CV.pdf';
import profileImage from '../../assets/devquat01-profile.jpg';

const highlights = [
  { icon: FiGitPullRequest, type: 'Open source', title: 'Actual Budget', detail: 'I submitted a TypeScript migration for the sync server’s CORS proxy, with regression tests for URL validation and response handling.', link: 'https://github.com/actualbudget/actual/pull/9348', label: 'View pull request #9348' },
  { icon: FiGlobe, type: 'Hackathon · 14–15 Nov 2026', title: 'NASA Space Apps Challenge', detail: 'Received the Galactic Problem Solver certificate for participating in the 2026 challenge addressing problems on Earth and in space.' },
  { icon: FiCpu, type: 'Hackathon · Nov 2026', title: 'Wale Lab NextGen AI Hackathon', detail: 'Participated in Wale University’s hackathon on practical applications of AI. The university issued my participation certificate on 18 November.' },
  { icon: FiAward, type: 'Academic award', title: 'Overall Best Student in Mathematics', detail: 'My high school awarded me its top mathematics distinction.' },
];

export default function About() {
  return (
    <section id="about" className="section-block">
      <div className="shell about-layout">
        <div className="about-profile">
          <p className="eyebrow"><span className="eyebrow-line" />About</p>
          <h2 className="section-title">Behind the work</h2>
          <img src={profileImage} alt="Quadri Kobiowu" width="280" height="280" loading="lazy" />
          <p>I’m a software engineer based in Nigeria. I like working on questions with consequences. What happens if a payment request arrives twice? Who can read a customer’s data? How does the team know a worker has stopped?</p>
          <p>My work spans backend engineering, web and mobile development, and mentoring young developers.</p>
          <a className="button button-dark" href={myCV} target="_blank" rel="noreferrer"><FiFileText />View résumé</a>
        </div>
        <div className="about-highlights">
          <h3>Open source & recognition</h3>
          {highlights.map(({ icon: Icon, type, title, detail, link, label }) => <article key={title}>
            <span className="highlight-icon"><Icon aria-hidden="true" /></span>
            <div><span className="item-meta">{type}</span><h4>{title}</h4><p>{detail}</p>{link && <a href={link} className="text-link" target="_blank" rel="noreferrer">{label}</a>}</div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
