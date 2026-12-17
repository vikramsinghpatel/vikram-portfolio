import '../styles/components/hero.scss';

const METRICS = [
  { value: '6.5+ Years', label: 'UI/UX Design & Frontend Engineering' },
  { value: '1M+ Users', label: 'Across five US public-sector portals' },
  { value: '30+ Components', label: 'Reusable Salesforce LWC components' },
];
const PROJECTS = ['VT TVRS', 'MA DESE', 'MO PRO', 'NYC MyCity', 'NYC DCAS', 'INBiz', 'Lernlupe', 'SA Health'];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__center">
        <p className="eyebrow-label hero__eyebrow">SENIOR UI/UX DESIGNER AND FRONTEND ENGINEER <span>·</span> JAIPUR, INDIA</p>
        <h1 id="hero-title" className="hero__title">From user stories to<span className="hero__title-muted">production-ready interfaces.</span></h1>
        <p className="hero__sub">I translate user requirements into intuitive <strong>user flows, wireframes, Figma mockups and prototypes</strong>—then turn those designs into clean, accessible and responsive frontend code.</p>
        <div className="hero__actions">
          <a href="#work" className="pill-cta"><span>Explore Selected Work</span><span className="pill-cta__icon" aria-hidden="true">↗</span></a>
          <a href="/Vikram_Singh_Resume.pdf" download className="pill-cta pill-cta--outline"><span>Download Resume</span><span className="pill-cta__icon" aria-hidden="true">↓</span></a>
        </div>
        <div className="hero__metrics" aria-label="Career highlights">{METRICS.map(metric => <div key={metric.value} className="hero__metric-item"><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
      </div>
      <div className="container"><div className="hero__logos" aria-label="Selected projects">{PROJECTS.map(name => <span key={name} className="hero__logo-item">{name}</span>)}</div></div>
    </section>
  );
}
