import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiGithub, FiMail, FiMenu, FiTerminal, FiX } from 'react-icons/fi';

const links = [
  { name: 'Overview', to: '/#overview' },
  { name: 'Projects', to: '/#projects' },
  { name: 'About', to: '/#about' },
  { name: 'Blog', to: '/blog' },
];

export default function Header() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const onOutside = (event) => {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [menuOpen]);

  const activeLink = pathname === '/' ? '/' + (hash || '#overview')
    : pathname.startsWith('/blog') ? '/blog'
    : pathname.startsWith('/project') ? '/#projects' : '';

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-inner">
        <Link to="/#overview" className="brand-link" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><FiTerminal aria-hidden="true" /></span>
          Quadri Kobiowu
        </Link>
        <nav aria-label="Main navigation" id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          {links.map(({ name, to }) => (
            <Link key={name} to={to} aria-current={to === activeLink ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{name}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="github-link" href="https://github.com/kobiowuquadri" target="_blank" rel="noreferrer" aria-label="GitHub profile"><FiGithub /></a>
          <Link to="/#contact" className="contact-link" onClick={() => setMenuOpen(false)}><FiMail aria-hidden="true" /> Get in touch</Link>
          <button ref={menuButton} className="menu-trigger" type="button" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
