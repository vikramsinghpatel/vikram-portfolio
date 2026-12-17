import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkShowcase } from './components/WorkShowcase';
import { CaseStudyModal } from './components/CaseStudyModal';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useScrollProgress } from './hooks/useScrollProgress';
import {
  PROCESS_STEPS,
  TECHNICAL_SKILLS,
  type CaseStudy,
} from './data/portfolioData';
import './styles/global.scss';
import './styles/app.scss';

export function App() {
  const [theme, setTheme] = useState<Theme>('light');
  const [activeProject, setActiveProject] = useState<CaseStudy | null>(null);
  const { progress, activeSection } = useScrollProgress();

  useScrollReveal();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onThemeChange={setTheme}
        progress={progress}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero />

        <WorkShowcase onSelect={setActiveProject} />

        {/* Concise Hybrid Workflow */}
        <section id="process" className="section">
          <div className="container">
            <p className="eyebrow-label" data-reveal>WORKFLOW</p>
            <h2 className="section-title" data-reveal data-delay="1">
              User Story → Figma → UI Code
            </h2>

            <div className="process-grid">
              {PROCESS_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="process-card"
                  data-reveal
                  data-delay={idx + 1}
                >
                  <span className="process-card__step">
                    {item.step} · {item.stage}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Focused Dark Editorial About & Core Skills */}
        <section id="about" className="about-band">
          <span className="about-band__watermark" aria-hidden="true">ABOUT</span>
          <div className="container about-band__grid">
            <div data-reveal>
              <p className="eyebrow-label about-band__eyebrow">ABOUT ME</p>
              <h2 className="about-band__heading">
                Curious about systems. At peace with complexity.
              </h2>
              <p className="about-band__copy">
                I own the full bridge between design and engineering—turning product requirements
                into Figma prototypes and design systems, then shipping semantic, WCAG 2.1 / 2.2
                accessible UI across Salesforce LWC, React.js, and Angular.
              </p>

              <div className="about-band__stack">
                {TECHNICAL_SKILLS.map((group) => (
                  <div key={group.category} className="about-band__stack-group">
                    <h4>{group.category}</h4>
                    <p>{group.items.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-band__pillars" data-reveal data-delay="1">
              <p className="eyebrow-label about-band__eyebrow">CORE PRINCIPLES</p>
              <ul className="pillar-list">
                <li>
                  <span>01</span>
                  <strong>Make complexity legible</strong>
                </li>
                <li>
                  <span>02</span>
                  <strong>Keep design &amp; code in sync</strong>
                </li>
                <li>
                  <span>03</span>
                  <strong>Build for every user (WCAG 2.1 / 2.2)</strong>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Scannable Experience & Education */}
        <section id="experience" className="section">
          <div className="container">
            <p className="eyebrow-label" data-reveal>CAREER &amp; EDUCATION</p>
            <h2 className="section-title" data-reveal data-delay="1">
              Experience <span>&amp;</span> Background
            </h2>

            <div className="editorial-list">
              <article className="editorial-row" data-reveal data-delay="1">
                <span className="editorial-row__num">01</span>
                <div className="editorial-row__title">
                  <h3>MTX Group</h3>
                  <p>Senior UI/UX Designer and Frontend Engineer · Dec 2021 – Sep 2026</p>
                </div>
                <div className="editorial-row__body">
                  <p>
                    Designed Figma flows, prototypes, and 30+ reusable Salesforce LWC components
                    with SLDS tokens and WCAG 2.1 / 2.2 compliance across 5 US government portals
                    serving <strong>1M+ users</strong>.
                  </p>
                  <p>
                    Modernized <strong>INBiz</strong> screens using Angular and Cursor IDE—cutting
                    load time by up to <strong>50%</strong> and delivery time by up to{' '}
                    <strong>60%</strong>.
                  </p>
                </div>
              </article>

              <article className="editorial-row" data-reveal data-delay="2">
                <span className="editorial-row__num">02</span>
                <div className="editorial-row__title">
                  <h3>Arcadix Infotech</h3>
                  <p>Senior Web Developer · Mar 2020 – Nov 2021</p>
                </div>
                <div className="editorial-row__body">
                  <p>
                    Built Figma mockups and responsive HTML5, SCSS, and React.js components for the{' '}
                    <strong>Lernlupe</strong> EdTech SaaS platform across European breakpoints.
                  </p>
                </div>
              </article>

              <article className="editorial-row" data-reveal data-delay="3">
                <span className="editorial-row__num">03</span>
                <div className="editorial-row__title">
                  <h3>NIT Warangal</h3>
                  <p>Master of Computer Applications (MCA) · 2014 – 2017</p>
                </div>
                <div className="editorial-row__body">
                  <p>
                    Postgraduate degree in computer science and software systems engineering.
                  </p>
                </div>
              </article>
            </div>

            <div className="experience-cta" data-reveal>
              <a href="/Vikram_Singh_Resume.pdf" download className="pill-cta">
                <span>Download Resume</span>
                <span className="pill-cta__icon" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="closing-footer">
        <div className="container">
          <p className="eyebrow-label closing-footer__eyebrow">OPEN TO OPPORTUNITIES</p>
          <h2 className="closing-footer__title">
            Let’s build
            <span>together</span>
          </h2>

          <div className="closing-footer__actions">
            <a href="mailto:vikrampatel1506@gmail.com" className="pill-cta pill-cta--outline">
              <span>vikrampatel1506@gmail.com</span>
              <span className="pill-cta__icon" aria-hidden="true">↗</span>
            </a>
            <a href="tel:+919532367620" className="closing-footer__secondary">
              +91 95323 67620
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="closing-footer__secondary"
            >
              LinkedIn
            </a>
          </div>

          <div className="closing-footer__bottom">
            <strong>VS®</strong>
            <span>Senior UI/UX Designer and Frontend Engineer · Jaipur, India</span>
            <a href="#">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}

export default App;
