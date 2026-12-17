import type { ReactNode } from 'react';
import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/navbar.scss';

export type Theme = 'light' | 'dark' | 'high-contrast';

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  progress: number;
  activeSection: string;
}

const THEME_OPTIONS: { id: Theme; label: string; icon: ReactNode }[] = [
  {
    id: 'light',
    label: 'Light theme',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    ),
  },
  {
    id: 'dark',
    label: 'Dark theme',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    ),
  },
  {
    id: 'high-contrast',
    label: 'High-contrast accessibility theme',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" />
      </svg>
    ),
  },
];

export function Navbar({ theme, onThemeChange, progress, activeSection }: NavbarProps) {
  return (
    <header className="navbar">
      <nav aria-label="Primary Navigation" className="navbar__pill">
        <div className="navbar__group">
          <a href="#work" className={activeSection === 'work' ? 'is-active' : ''}>
            Projects
          </a>
          <a href="#process" className={activeSection === 'process' ? 'is-active' : ''}>
            Process
          </a>
        </div>

        <a href="#" className="navbar__avatar-link" aria-label="Vikram Singh — Back to top">
          <img src={profilePic} alt="Vikram Singh" className="navbar__avatar" />
        </a>

        <div className="navbar__group">
          <a href="#about" className={activeSection === 'about' ? 'is-active' : ''}>
            About
          </a>
          <a href="#experience" className={activeSection === 'experience' ? 'is-active' : ''}>
            Experience
          </a>
          <a href="#education" className={activeSection === 'education' ? 'is-active' : ''}>
            Education
          </a>
          <a href="#contact" className={activeSection === 'contact' ? 'is-active' : ''}>
            Contact
          </a>
        </div>

        <div role="group" aria-label="Color theme switcher" className="navbar__theme-group">
          {THEME_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-label={opt.label}
              title={opt.label}
              aria-pressed={theme === opt.id}
              onClick={() => onThemeChange(opt.id)}
              className={`navbar__theme-btn ${theme === opt.id ? 'is-active' : ''}`}
            >
              {opt.icon}
            </button>
          ))}
        </div>

        <div className="navbar__progress" aria-hidden="true">
          <span
            className="navbar__progress-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </nav>
    </header>
  );
}
