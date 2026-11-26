import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiBox, FiFolder, FiLayers, FiMapPin } from 'react-icons/fi';
import EngineeringDrawing from '../EngineeringDrawing/EngineeringDrawing';
import { useBirthday } from '../Birthday/BirthdayContext';

export default function Hero() {
  const [exploded, setExploded] = useState(true);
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
            <Link to="/blog" className="button button-dark"><FiBookOpen aria-hidden="true" />Read the blog</Link>
          </div>
          <div className="hero-meta">
            <span><FiMapPin aria-hidden="true" />Nigeria, UTC+1</span><i aria-hidden="true" />
            <Link to="/#contact"><span className="availability-dot" />Open to collaboration</Link>
          </div>
          {isBirthday && <button className="birthday-link" onClick={openCelebration}>I’m {age} today. Celebrate with me!</button>}
        </div>
        <figure className="blueprint">
          <figcaption className="blueprint-bar"><span><FiLayers aria-hidden="true" />Platform architecture</span><span className="drawing-type">Isometric view</span></figcaption>
          <div className="blueprint-canvas" role="img" aria-label={exploded ? 'Exploded view of the API gateway, service layer and storage in a platform stack.' : 'The gateway, service layer and storage fitted together into a compact platform stack.'}>
            <EngineeringDrawing variant="platform" exploded={exploded} />
          </div>
          <div className="drawing-controls" role="group" aria-label="Architecture diagram view">
            <button type="button" onClick={() => setExploded(true)} aria-pressed={exploded}><FiLayers aria-hidden="true" />Exploded</button>
            <button type="button" onClick={() => setExploded(false)} aria-pressed={!exploded}><FiBox aria-hidden="true" />Assembled</button>
          </div>
        </figure>
      </div>
    </section>
  );
}
