import '../styles/components/navbar.scss';

export type Theme = 'light' | 'dark' | 'high-contrast';

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function Navbar({ theme, onThemeChange }: NavbarProps) {
  const themes: Theme[] = ['light', 'dark', 'high-contrast'];

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#" className="navbar__brand">
          Vikram Singh<span className="navbar__dot">.ui</span>
        </a>

        <nav aria-label="Primary Navigation" className="navbar__links">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>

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
      </div>
    </header>
  );
}