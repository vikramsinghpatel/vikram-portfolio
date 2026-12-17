import '../styles/components/navbar.scss';

export type Theme = 'light' | 'dark' | 'high-contrast';

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  progress: number;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
];

export function Navbar({ theme, onThemeChange, progress, activeSection }: NavbarProps) {
  const themes: Theme[] = ['light', 'dark', 'high-contrast'];

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a href="#" className="navbar__brand">
          Vikram Singh<span className="navbar__dot">.ui</span>
        </a>

        <nav aria-label="Primary Navigation" className="navbar__links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
              className={activeSection === item.id ? 'is-active' : ''}
            >
              {item.label}
            </a>
          ))}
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

        {/* Scroll-linked hairline progress bar */}
        <div className="navbar__progress" aria-hidden="true">
          <span
            className="navbar__progress-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </header>
  );
}
