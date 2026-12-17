import '../styles/components/hero.scss';

const HERO_METRICS = [
  { value: '6.5+ Years', label: 'UI/UX Design & Frontend Engineering' },
  { value: '1M+ Users', label: 'Across 5 US Public-Sector Portals' },
  { value: '30+ Components', label: 'WCAG 2.1 / 2.2 Compliant Systems' },
];

const CLIENT_LOGOS = [
  'MO PRO',
  'NYC MyCity',
  'MA DESE',
  'INBiz BSD',
  'NYC DCAS',
  'Lernlupe',
];

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero__center">
        <p className="eyebrow-label hero__eyebrow">
          SENIOR UI/UX DESIGNER AND FRONTEND ENGINEER <span>·</span> JAIPUR, INDIA
        </p>

        <h1 className="hero__title">
          From User Story to Figma.
          <span className="hero__title-muted">Clear by engineering.</span>
        </h1>

        <p className="hero__sub">
          I design intuitive <strong>Figma prototypes &amp; design systems</strong> and build them
          into accessible, production-ready UI with{' '}
          <strong>Salesforce LWC, React.js, and Angular</strong>.
        </p>

        <div className="hero__actions">
          <a href="#work" className="pill-cta">
            <span>Selected Works</span>
            <span className="pill-cta__icon" aria-hidden="true">↗</span>
          </a>
          <a href="/Vikram_Singh_Resume.pdf" download className="pill-cta pill-cta--outline">
            <span>Resume PDF</span>
            <span className="pill-cta__icon" aria-hidden="true">↓</span>
          </a>
        </div>

        {/* Clean 3-Stat Proof Strip */}
        <div className="hero__metrics" aria-label="Key career metrics">
          {HERO_METRICS.map((metric) => (
            <div key={metric.value} className="hero__metric-item">
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Monochrome Enterprise Strip */}
      <div className="container">
        <div className="hero__logos" aria-label="Platforms and portals delivered">
          {CLIENT_LOGOS.map((name) => (
            <span key={name} className="hero__logo-item">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
