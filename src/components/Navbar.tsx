import type { ReactNode } from 'react';
import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/navbar.scss';
export type Theme = 'light' | 'dark' | 'high-contrast';
interface NavbarProps { theme: Theme; onThemeChange: (theme: Theme) => void; progress: number; activeSection: string; }
const LINKS = [{ id: 'work', label: 'Work' }, { id: 'process', label: 'Process' }, { id: 'skills', label: 'Skills' }, { id: 'accessibility', label: 'Accessibility' }, { id: 'experience', label: 'Experience' }, { id: 'about', label: 'About' }];
const THEME_OPTIONS: { id: Theme; label: string; icon: ReactNode }[] = [
 { id: 'light', label: 'Light theme', icon: <span className="material-symbols-outlined" aria-hidden="true">light_mode</span> },
 { id: 'dark', label: 'Dark theme', icon: <span className="material-symbols-outlined" aria-hidden="true">dark_mode</span> },
 { id: 'high-contrast', label: 'High-contrast theme', icon: <span className="material-symbols-outlined" aria-hidden="true">contrast</span> },
];
export function Navbar({ theme, onThemeChange, progress, activeSection }: NavbarProps) {
 return <header className="navbar"><nav aria-label="Primary navigation" className="navbar__pill">
  <div className="navbar__links">{LINKS.map(link => <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'is-active' : ''}>{link.label}</a>)}</div>
  {activeSection !== '' && <a href="#home" className="navbar__avatar-link" aria-label="Vikram Singh — Back to top"><img src={profilePic} alt="" className="navbar__avatar" /></a>}
  <div role="group" aria-label="Color theme switcher" className="navbar__theme-group">{THEME_OPTIONS.map(option => <button key={option.id} type="button" aria-label={option.label} title={option.label} aria-pressed={theme === option.id} onClick={() => onThemeChange(option.id)} className={`navbar__theme-btn ${theme === option.id ? 'is-active' : ''}`}>{option.icon}</button>)}</div>
  <div className="navbar__progress" aria-hidden="true"><span className="navbar__progress-fill" style={{ transform: `scaleX(${progress})` }} /></div>
 </nav></header>;
}