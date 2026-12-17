import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useScrollProgress } from './hooks/useScrollProgress';
import {
  PROJECTS,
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

        <section id="work" className="section work">
          <div className="container">
            <h2 className="section-title" data-reveal>Selected Work</h2>
            <p className="section-intro" data-reveal data-delay="1">
              Enterprise public-sector portals and international SaaS products delivered through a
              consistent User Story → Figma Design → UI Code workflow.
            </p>

            <div className="portfolio-grid">
              {PROJECTS.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onSelect={setActiveProject}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <h2 className="section-title" data-reveal>User Story → Figma Design → UI Code</h2>
            <p className="section-intro" data-reveal data-delay="1">
              A repeatable hybrid workflow—turning product requirements into Figma wireframes,
              interactive prototypes, and design mockups, then building accessible UI across
              Salesforce LWC, Angular, and React.
            </p>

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

        <section id="skills" className="section">
          <div className="container">
            <h2 className="section-title" data-reveal>Core Stack & Design Tools</h2>
            <div className="skills-grid">
              {TECHNICAL_SKILLS.map((group, idx) => (
                <div
                  key={group.category}
                  className="skill-card"
                  data-reveal
                  data-delay={idx + 1}
                >
                  <h3>{group.category}</h3>
                  <ul className="skill-card__list">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <h2 className="section-title" data-reveal>Career & Education</h2>
            <div className="experience-list">
              <article className="role-card" data-reveal data-delay="1">
                <div className="role-card__header">
                  <div>
                    <h3>Senior Consultant – UI/UX Designer & Frontend Engineer</h3>
                    <p className="role-card__company">MTX Group · Jaipur, India</p>
                  </div>
                  <span className="role-card__dates">Dec 2021 – Sep 2026</span>
                </div>
                <ul>
                  <li>
                    <strong>Figma Design & Salesforce LWC Portals:</strong> Created wireframes,
                    interactive prototypes, and UI mockups in Figma and built 30+ reusable LWC
                    components across{' '}
                    <strong>
                      VT TVRS, MA DESE, MO PRO, NYC MyCity Child Care, and NYC DCAS
                    </strong>{' '}
                    (1M+ public users).
                  </li>
                  <li>
                    <strong>Workflow Prototyping & Angular Modernization:</strong> Designed
                    multi-step workflows and screen mockups in Figma and modernized{' '}
                    <strong>IN SOS InBiz</strong> using Angular, semantic HTML5/SCSS, ES6+,
                    AI-assisted refactoring (Cursor IDE), and REST API UI integration—cutting
                    screen build cycles by up to 60% and boosting initial rendering speed by up to
                    50%.
                  </li>
                  <li>
                    <strong>WCAG 2.1 / 2.2 Accessibility:</strong> Enforced semantic HTML, keyboard
                    focus management, screen-reader landmarks, and cross-browser stability across
                    all releases.
                  </li>
                </ul>
              </article>

              <article className="role-card" data-reveal data-delay="2">
                <div className="role-card__header">
                  <div>
                    <h3>Senior Web Developer</h3>
                    <p className="role-card__company">Arcadix Infotech Pvt. Ltd. · Bengaluru, India</p>
                  </div>
                  <span className="role-card__dates">Mar 2020 – Nov 2021</span>
                </div>
                <ul>
                  <li>
                    <strong>Figma Prototypes & React UI Execution:</strong> Created wireframes,
                    interactive prototypes, and UI mockups in Figma and translated them into
                    responsive HTML5/SCSS layouts, reusable React.js components, and Jest layout
                    checks for the <strong>Lernlupe</strong> EdTech SaaS platform across European
                    markets.
                  </li>
                </ul>
              </article>

              <article className="role-card" data-reveal data-delay="3">
                <div className="role-card__header">
                  <div>
                    <h3>Master of Computer Applications (MCA)</h3>
                    <p className="role-card__company">
                      National Institute of Technology (NIT), Warangal
                    </p>
                  </div>
                  <span className="role-card__dates">2014 – 2017</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <h2 className="section-title" data-reveal>Bridging UI/UX Design & Frontend Engineering</h2>
            <div className="about-copy" data-reveal data-delay="1">
              <p>
                Great interfaces fail when design intent gets lost between static mockups and
                application logic. My strength lies in owning that full bridge—turning product
                requirements into Figma wireframes, interactive prototypes, and high-fidelity UI
                mockups, then building them into semantic HTML, disciplined SCSS, and accessible UI
                components across Salesforce LWC, Angular, or React.
              </p>
              <p>
                With strong foundations in layout architecture, WCAG 2.1 / 2.2 accessibility, and
                cross-browser precision, I deliver cohesive presentation layers that integrate
                smoothly with REST APIs and stay maintainable at enterprise scale.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer" data-reveal>
        <div className="container portfolio-footer__inner">
          <div>
            <h2>Vikram Singh</h2>
            <p>
              Jaipur, Rajasthan, India · Senior UI/UX Designer & Frontend Engineer · Open to
              Hybrid UI/UX Design, Frontend Engineering & Design Systems roles.
            </p>
          </div>
          <div className="portfolio-footer__links">
            <a href="mailto:vikrampatel1506@gmail.com">vikrampatel1506@gmail.com</a>
            <a href="tel:+919532367620">+91 95323 67620</a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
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
