import { Link } from 'react-router-dom';
import { FiFolder, FiMapPin, FiUser } from 'react-icons/fi';
import PlatformExplorer from './PlatformExplorer';
import { useBirthday } from '../Birthday/BirthdayContext';

export default function Hero() {
  const { isBirthday, age, openCelebration } = useBirthday();
  return (
    <section id="overview" className="hero-section" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" />QUADRI KOBIOWU</p>
          <h1 id="hero-title">Software<br />Engineer<span>.</span></h1>
          <p className="hero-description">I build reliable backend systems, ship web and mobile products, and help businesses secure the platforms they run on.</p>
          <div className="hero-actions">
            <Link to="/#projects" className="button button-blue"><FiFolder aria-hidden="true" />Explore my work</Link>
            <Link to="/#about" className="button button-dark"><FiUser aria-hidden="true" />About me</Link>
          </div>
          <div className="hero-meta">
            <span><FiMapPin aria-hidden="true" />Nigeria, UTC+1</span><i aria-hidden="true" />
            <Link to="/#contact"><span className="availability-dot" />Open to collaboration</Link>
          </div>
          {isBirthday && <button className="birthday-link" onClick={openCelebration}>I’m {age} today. Celebrate with me!</button>}
        </div>
        <PlatformExplorer />
      </div>
    </section>
  );
}
