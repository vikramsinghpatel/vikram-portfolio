import '../styles/components/hero.scss';

const METRICS = [
  { value: '6.5+ Years', label: 'UI/UX Design & Frontend Engineering' },
  { value: '1M+ Users', label: 'Across five US public-sector portals' },
  { value: '30+ Components', label: 'Reusable Salesforce LWC components' },
];
const CORE_SKILLS = ['Figma & Prototyping', 'Design Systems', 'WCAG Accessibility', 'HTML · SCSS · JavaScript', 'Salesforce LWC · SLDS', 'React · Angular'];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__center">
        <p className="eyebrow-label hero__eyebrow">SENIOR UI/UX DESIGNER AND FRONTEND ENGINEER <span>·</span> JAIPUR, INDIA</p>
        <h1 id="hero-title" className="hero__title">From user stories to{" "}<span className="hero__title-muted">production-ready interfaces.</span></h1>
        <p className="hero__sub">I translate user requirements into intuitive <strong>user flows, wireframes, Figma mockups and prototypes</strong>—then turn those designs into clean, accessible and responsive frontend code.</p>
        <div className="hero__actions">
          <a href="/Vikram_Singh_Resume.pdf" download className="pill-cta"><span>Download Resume</span><span className="pill-cta__icon" aria-hidden="true">↓</span></a>
          <a href="#work" className="pill-cta pill-cta--outline"><span>Explore Projects</span><span className="pill-cta__icon" aria-hidden="true">↗</span></a>
        </div>
        <div className="hero__metrics" aria-label="Career highlights">{METRICS.map(metric => <div key={metric.value} className="hero__metric-item"><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
      </div>
      <div className="container">
        <div className="hero__skills" aria-label="Core skills"><span className="hero__skills-label">CORE SKILLS</span><ul>{CORE_SKILLS.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
        <p className="hero__credentials">MTX Group · 2021–2026 <span>·</span> Arcadix Infotech · 2020–2021 <span>·</span> MCA, NIT Warangal</p>
      </div>
    </section>
  );
}
