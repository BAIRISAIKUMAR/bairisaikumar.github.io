import { useState, useEffect } from 'react';
import { Moon, Sun, Download } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import Signature from './Signature';

const NAV_ITEMS = [
  { id: 'home', label: 'Overview', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'experience', label: 'Experience', num: '03' },
  { id: 'projects', label: 'Projects', num: '04' },
  { id: 'education', label: 'Education', num: '05' },
  { id: 'contact', label: 'Contact', num: '06' }
];

const Navbar = ({ theme, toggleTheme, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pullPx, setPullPx] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleCordToggle = () => {
    setPullPx(22);
    setTimeout(() => setPullPx(0), 220);
    setMenuOpen((prev) => !prev);
  };

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => handleLinkClick('home')}
          aria-label="Back to top"
          style={{ width: '148px' }}
        >
          <Signature />
        </button>

        <div className="topbar__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.6} /> : <Moon size={16} strokeWidth={1.6} />}
          </button>

          <a
            href="/resume.docx"
            download="BAIRI_SAIKUMAR_RESUME.docx"
            className="btn btn--ghost btn--sm"
          >
            <Download size={14} strokeWidth={1.75} />
            Résumé
          </a>
        </div>
      </header>

      <div className="cord" style={{ '--pull': `${pullPx}px` }}>
        <div className="cord__line" />
        <button
          type="button"
          className={`cord__knob ${menuOpen ? '' : 'cord__knob--off'}`}
          onClick={handleCordToggle}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <span className="cord__bead" />
        </button>
        <span className="cord__hint" aria-hidden="true">Menu</span>
      </div>

      <div
        className={`menu ${menuOpen ? 'menu--open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="menu__board">
          <span className="eyebrow">Navigation</span>
          <ol>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => handleLinkClick(item.id)}>
                  <em>{item.num}</em>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="menu__foot">
            {resumeData.personalInfo.name} · {resumeData.personalInfo.location}
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
