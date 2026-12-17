import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/navbar.scss';

export type Theme = 'light' | 'dark' | 'high-contrast';

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  progress: number;
  activeSection: string;
}

export function Navbar({ theme, onThemeChange, progress, activeSection }: NavbarProps) {
  const themes: Theme[] = ['light', 'dark', 'high-contrast'];

  return (
    <header className="navbar">
      <nav aria-label="Primary Navigation" className="navbar__pill">
        <div className="navbar__group">
          <a href="#work" className={activeSection === 'work' ? 'is-active' : ''}>
            Work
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
        </div>

        <div role="group" aria-label="Color theme switcher" className="navbar__theme-group">
          {themes.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={theme === t}
              onClick={() => onThemeChange(t)}
              className={`navbar__theme-btn ${theme === t ? 'is-active' : ''}`}
            >
              {t === 'high-contrast' ? 'A11y' : t.charAt(0).toUpperCase() + t.slice(1)}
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
