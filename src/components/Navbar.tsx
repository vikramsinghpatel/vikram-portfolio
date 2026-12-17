import type { ReactNode } from 'react';
import '../styles/components/navbar.scss';

export type Theme = 'light' | 'dark' | 'high-contrast';

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  progress: number;
  activeSection: string;
}

const THEME_OPTIONS: { id: Theme; label: string; icon: ReactNode }[] = [
  { id: 'light', label: 'Light theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg> },
  { id: 'dark', label: 'Dark theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 9 9 0 1 0 20.5 15.5Z" /></svg> },
  { id: 'high-contrast', label: 'High contrast theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 3v18a9 9 0 0 0 0-18Z" /></svg> },
];

const LINKS = [
  { label: 'Work', id: 'work' },
  { label: 'Process', id: 'process' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

export function Navbar({ theme, onThemeChange, progress, activeSection }: NavbarProps) {
  return (
    <header className="navbar">
      <nav aria-label="Primary navigation" className="navbar__inner">
        <a className="navbar__brand" href="#home" aria-label="Vikram Singh, home"><span>VS</span><i aria-hidden="true">.</i></a>
        <div className="navbar__links">
          {LINKS.map(link => <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'is-active' : ''}>{link.label}</a>)}
        </div>
        <div className="navbar__actions">
          <a className="navbar__resume" href="/Vikram_Singh_Resume.pdf" download>Resume <span aria-hidden="true">↓</span></a>
          <div role="group" aria-label="Color theme" className="navbar__theme">
            {THEME_OPTIONS.map(option => <button key={option.id} type="button" aria-label={option.label} title={option.label} aria-pressed={theme === option.id} onClick={() => onThemeChange(option.id)} className={theme === option.id ? 'is-active' : ''}>{option.icon}</button>)}
          </div>
        </div>
        <div className="navbar__progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
      </nav>
    </header>
  );
}
