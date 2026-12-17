import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkShowcase } from './components/WorkShowcase';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useScrollProgress } from './hooks/useScrollProgress';
import { PROCESS_STEPS, TECHNICAL_SKILLS } from './data/portfolioData';
import './styles/global.scss';
import './styles/app.scss';

export function App() {
  const [theme, setTheme] = useState<Theme>('light');
  const { progress, activeSection } = useScrollProgress();
  useScrollReveal();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar theme={theme} onThemeChange={setTheme} progress={progress} activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <WorkShowcase />
        <section id="process" className="section">
          <div className="container">
            <p className="eyebrow-label" data-reveal>HOW I WORK</p>
            <h2 className="section-title" data-reveal data-delay="1">From requirements to <span>real interfaces.</span></h2>
            <p className="section-intro" data-reveal data-delay="2">A practical design-to-development workflow that keeps user needs, design decisions and implementation connected.</p>
            <ol className="process-grid">
              {PROCESS_STEPS.map((item, index) => (
                <li key={item.step} className="process-card" data-reveal data-delay={(index % 3) + 1}>
                  <span className="process-card__step">{item.step} · {item.stage}</span>
                  <h3>{item.title}</h3><p>{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="about" className="about-band">
          <span className="about-band__watermark" aria-hidden="true">ABOUT</span>
          <div className="container about-band__grid">
            <div data-reveal>
              <p className="eyebrow-label about-band__eyebrow">ABOUT ME</p>
              <h2 className="about-band__heading">Design thinking, backed by frontend execution.</h2>
              <p className="about-band__copy">I translate user stories and product requirements into clear user flows, wireframes, Figma mockups and prototypes—then turn those designs into responsive, accessible frontend interfaces. My work spans public-sector portals and SaaS products.</p>
              <div className="about-band__stack">
                {TECHNICAL_SKILLS.map(group => <div key={group.category} className="about-band__stack-group"><h4>{group.category}</h4><p>{group.items.join(' · ')}</p></div>)}
              </div>
            </div>
            <div className="about-band__pillars" data-reveal data-delay="1">
              <p className="eyebrow-label about-band__eyebrow">WHAT GUIDES MY WORK</p>
              <ul className="pillar-list">
                <li><span>01</span><strong>Start with the user’s task</strong></li>
                <li><span>02</span><strong>Make design decisions clear</strong></li>
                <li><span>03</span><strong>Build accessible, responsive UI</strong></li>
              </ul>
            </div>
          </div>
        </section>
        <section id="experience" className="section">
          <div className="container">
            <p className="eyebrow-label" data-reveal>CAREER</p>
            <h2 className="section-title" data-reveal data-delay="1">Professional <span>experience.</span></h2>
            <div className="editorial-list">
              <article className="editorial-row" data-reveal data-delay="1">
                <span className="editorial-row__num">01</span>
                <div className="editorial-row__title"><h3>MTX Group</h3><p>Senior Consultant – UI/UX Frontend Engineer · Jaipur, India · Dec 2021 – Sep 2026</p></div>
                <div className="editorial-row__body">
                  <p>Designed user flows, Figma wireframes, mockups and prototypes, and built UI for five US state government portals: VT TVRS, MA DESE, MO PRO, NYC MyCity and NYC DCAS, serving 1M+ users.</p>
                  <p>Built 30+ reusable Salesforce LWC components using SLDS tokens and WCAG 2.1 / 2.2 accessibility practices. Modernized IN SOS InBiz screens using Angular, improving load time by up to <strong>50%</strong> and delivery time by up to <strong>60%</strong>.</p>
                  <p>Worked with backend and QA teams on REST API UI integration and cross-browser fixes.</p>
                </div>
              </article>
              <article className="editorial-row" data-reveal data-delay="2">
                <span className="editorial-row__num">02</span>
                <div className="editorial-row__title"><h3>Arcadix Infotech Pvt. Ltd.</h3><p>Senior Web Developer · Bengaluru, India · Mar 2020 – Nov 2021</p></div>
                <div className="editorial-row__body"><p>Created Figma mockups and responsive HTML5, SCSS and React.js components for Lernlupe, an EdTech SaaS platform serving European markets. Worked with product designers on shared responsive patterns and verified cross-breakpoint and cross-browser consistency.</p></div>
              </article>
            </div>
            <div className="experience-cta" data-reveal><a href="/Vikram_Singh_Resume.pdf" download className="pill-cta"><span>Download Resume</span><span className="pill-cta__icon" aria-hidden="true">↓</span></a></div>
          </div>
        </section>
        <section id="education" className="section education-section">
          <div className="container">
            <p className="eyebrow-label" data-reveal>EDUCATION</p>
            <h2 className="section-title" data-reveal data-delay="1">Academic <span>background.</span></h2>
            <div className="editorial-list">
              <article className="editorial-row" data-reveal data-delay="2">
                <span className="editorial-row__num">01</span>
                <div className="editorial-row__title"><h3>National Institute of Technology, Warangal</h3><p>Master of Computer Applications · 2014 – 2017</p></div>
                <div className="editorial-row__body"><p>Master of Computer Applications (MCA).</p></div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="closing-footer">
        <div className="container">
          <p className="eyebrow-label closing-footer__eyebrow">CONTACT</p>
          <h2 className="closing-footer__title">Let’s build<span>something useful.</span></h2>
          <div className="closing-footer__actions">
            <a href="mailto:vikrampatel1506@gmail.com" className="pill-cta pill-cta--outline"><span>vikrampatel1506@gmail.com</span><span className="pill-cta__icon" aria-hidden="true">↗</span></a>
            <a href="tel:+919532367620" className="closing-footer__secondary">+91 95323 67620</a>
          </div>
          <div className="closing-footer__socials" aria-label="Social profiles">
            <a href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/vikramsinghpate" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <div className="closing-footer__bottom"><strong>VS®</strong><span>Vikram Singh · Senior UI/UX Designer and Frontend Engineer · Jaipur, India</span><a href="#main-content">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
export default App;
