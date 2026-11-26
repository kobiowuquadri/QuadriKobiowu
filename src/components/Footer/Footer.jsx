import { FiGithub, FiLinkedin, FiCoffee } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer"><div className="shell">
      <span>© {new Date().getFullYear()} Quadri Kobiowu</span>
      <nav aria-label="Footer navigation">
        <a href="https://github.com/kobiowuquadri" target="_blank" rel="noreferrer"><FiGithub />GitHub</a>
        <a href="https://www.linkedin.com/in/quadri-kobiowu-955313233" target="_blank" rel="noreferrer"><FiLinkedin />LinkedIn</a>
        <a href="https://x.com/quadrikobiowu" target="_blank" rel="noreferrer">X</a>
        <a href="https://buymeacoffee.com/quarikobiowu" target="_blank" rel="noreferrer"><FiCoffee />Buy me a coffee</a>
        <Link to="/#overview">Back to top</Link>
      </nav>
    </div></footer>
  );
}
