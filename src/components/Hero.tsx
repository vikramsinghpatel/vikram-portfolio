import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/hero.scss';
const HIGHLIGHTS = [
 { value: '6.5+', label: 'Years', detail: 'Figma prototypes, HTML/SCSS & JavaScript' },
 { value: '1M+', label: 'Users', detail: 'Enterprise LWC, Angular & React UI' },
 { value: '30+', label: 'Components', detail: 'Reusable components built with WCAG practices' },
];
export function Hero() {
 return <section className="hero" id="home" aria-labelledby="hero-title">
  <div className="container hero__layout">
   <div className="hero__content">
    <p className="eyebrow-label">SENIOR UI/UX DESIGNER &amp; FRONTEND ENGINEER · DESIGN SYSTEMS &amp; ACCESSIBILITY</p>
    <h1 id="hero-title">From User Story to Figma to <span>Production-Ready UI.</span></h1>
    <p className="hero__description">Hi, I’m Vikram—a Senior UI/UX Designer &amp; Frontend Engineer with <strong>6.5+ years of experience</strong> turning product requirements into <strong>Figma wireframes, interactive prototypes and design mockups</strong>, then building semantic, accessible UI layers with HTML5, CSS3/SCSS and JavaScript (ES6+) across Salesforce LWC, Angular and React.</p>
    <div className="hero__actions"><a href="#work" className="button button--primary">View selected work <span className="material-symbols-outlined" aria-hidden="true">arrow_outward</span></a><a href="/Vikram_Singh_Resume.pdf" download className="button button--secondary">Download resume <span className="material-symbols-outlined" aria-hidden="true">download</span></a></div>
   </div>
   <div className="hero__profile">
    <div className="hero__portrait"><img src={profilePic} alt="Vikram Singh, Senior UI/UX Designer and Frontend Engineer" /></div>
    <h2>Vikram Singh</h2>
    <p className="hero__role">Senior UI/UX Designer &amp; Frontend Engineer</p>
    <p className="hero__location"><span className="material-symbols-outlined" aria-hidden="true">location_on</span> Jaipur, Rajasthan, India</p>
    <p className="hero__availability">Open to Hybrid UI/UX Design, Frontend Engineering &amp; Design Systems roles</p>
   </div>
  </div>
  <div className="container hero__highlights">{HIGHLIGHTS.map(item => <div className="hero__highlight" key={item.label}><div className="hero__highlight-heading"><strong>{item.value}</strong><span>{item.label}</span></div><p>{item.detail}</p></div>)}</div>
 </section>;
}