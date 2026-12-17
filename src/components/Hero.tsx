import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/hero.scss';

const METRICS = [
  { value: '6.5+', label: 'Years of experience' },
  { value: '1M+', label: 'Portal users served' },
  { value: '30+', label: 'Reusable LWC components' },
];

const SKILLS = ['Figma & Prototyping', 'Design Systems', 'WCAG Practices', 'React & Angular', 'Salesforce LWC'];

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__pattern" aria-hidden="true" />
      <div className="container">
        <div className="hero__layout">
          <div className="hero__content">
            <p className="eyebrow-label hero__eyebrow"><span className="status-dot" /> SENIOR UI/UX DESIGNER & FRONTEND ENGINEER <span className="hero__location">· JAIPUR, INDIA</span></p>
            <h1 id="hero-title" className="hero__title">Designing experiences.<br /><span>Building interfaces.</span></h1>
            <p className="hero__sub">I translate user requirements into intuitive user flows, wireframes, Figma designs and prototypes — then bring those experiences to life through clean, accessible and responsive frontend code.</p>
            <div className="hero__actions">
              <a href="#work" className="button button--primary">Explore my work <span aria-hidden="true">↗</span></a>
              <a href="/Vikram_Singh_Resume.pdf" download className="button button--secondary">Download resume <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero__meta"><span><i aria-hidden="true">⌖</i> Jaipur, India</span><span><i aria-hidden="true">✳</i> Open to opportunities</span></div>
          </div>
          <div className="hero__visual" aria-label="Portrait of Vikram Singh">
            <div className="hero__visual-grid" aria-hidden="true" />
            <div className="hero__portrait-frame">
              <img src={profilePic} alt="Vikram Singh" className="hero__portrait" />
            </div>
            <div className="hero__floating hero__floating--design"><span className="hero__floating-icon">✳</span><span><strong>Design</strong><small>Think · Explore · Refine</small></span></div>
            <div className="hero__floating hero__floating--code"><span className="hero__code-mark">&lt;/&gt;</span><span><strong>Frontend</strong><small>Build · Test · Deliver</small></span></div>
            <svg className="hero__orbit" viewBox="0 0 520 420" fill="none" aria-hidden="true"><path d="M24 340C100 22 400 -30 490 145C570 300 350 440 170 360" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 8"/><path d="M36 365C120 72 390 24 462 160" stroke="currentColor" strokeWidth="1" opacity=".35"/><circle cx="490" cy="145" r="5" fill="#10B981"/></svg>
            <span className="hero__visual-caption">A thoughtful process. A practical outcome.</span>
          </div>
        </div>
        <div className="hero__bottom">
          <div className="hero__metrics" aria-label="Career highlights">
            {METRICS.map((metric) => <div className="hero__metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
          </div>
          <div className="hero__skills"><span className="hero__skills-label">CORE EXPERTISE</span><ul>{SKILLS.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
