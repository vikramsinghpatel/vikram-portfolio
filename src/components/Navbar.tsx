import type { ReactNode } from 'react';
import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/navbar.scss';

export type Theme = 'light' | 'dark' | 'high-contrast';
interface NavbarProps { theme: Theme; onThemeChange: (theme: Theme) => void; progress: number; activeSection: string; }
const LINKS = [{ id: 'work', label: 'Work' }, { id: 'process', label: 'Process' }, { id: 'about', label: 'About' }, { id: 'experience', label: 'Experience' }, { id: 'education', label: 'Education' }];
const THEME_OPTIONS: { id: Theme; label: string; icon: ReactNode }[] = [
 { id: 'light', label: 'Light theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41-1.41" /></svg> },
 { id: 'dark', label: 'Dark theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg> },
 { id: 'high-contrast', label: 'High-contrast theme', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" /></svg> },
];
export function Navbar({ theme, onThemeChange, progress, activeSection }: NavbarProps) {
 return <header className="navbar"><nav aria-label="Primary navigation" className="navbar__pill">
  <div className="navbar__links">{LINKS.map(link => <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'is-active' : ''}>{link.label}</a>)}</div>
  <a href="#home" className="navbar__avatar-link" aria-label="Vikram Singh — Back to top"><img src={profilePic} alt="" className="navbar__avatar" /></a>
  <div role="group" aria-label="Color theme switcher" className="navbar__theme-group">{THEME_OPTIONS.map(option => <button key={option.id} type="button" aria-label={option.label} title={option.label} aria-pressed={theme === option.id} onClick={() => onThemeChange(option.id)} className={`navbar__theme-btn ${theme === option.id ? 'is-active' : ''}`}>{option.icon}</button>)}</div>
  <div className="navbar__progress" aria-hidden="true"><span className="navbar__progress-fill" style={{ transform: `scaleX(${progress})` }} /></div>
 </nav></header>;
}