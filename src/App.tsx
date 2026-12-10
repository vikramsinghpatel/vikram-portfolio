import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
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

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={theme} onThemeChange={setTheme} />

      <main id="main-content">
        <Hero />

        <section id="work" className="section">
          <div className="container">
            <h2 className="section-title">Selected Work</h2>
            <p className="section-intro">
              Enterprise public-sector portals and international SaaS products delivered through a
              consistent User Story → Design → UI Code workflow.
            </p>

            <div className="portfolio-grid">
              {PROJECTS.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setActiveProject}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <h2 className="section-title">User Story → Design → UI Code</h2>
            <p className="section-intro">
              A repeatable presentation-layer process built on Figma, semantic HTML/SCSS, and
              accessibility—adaptable across Salesforce LWC, Angular, and React.
            </p>

            <div className="process-grid">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="process-card">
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
            <h2 className="section-title">Core Stack & Frameworks</h2>
            <div className="skills-grid">
              {TECHNICAL_SKILLS.map((group) => (
                <div key={group.category} className="skill-card">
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
            <h2 className="section-title">Career & Education</h2>
            <div className="experience-list">
              <article className="role-card">
                <div className="role-card__header">
                  <div>
                    <h3>Senior Consultant – UI/UX Frontend Engineer</h3>
                    <p className="role-card__company">MTX Group · Jaipur, India</p>
                  </div>
                  <span className="role-card__dates">Dec 2021 – Sep 2026</span>
                </div>
                <ul>
                  <li>
                    <strong>Salesforce LWC & SLDS Portals:</strong> Owned User Story → Figma →
                    UI Code delivery and 30+ reusable LWC components across{' '}
                    <strong>
                      VT TVRS, MA DESE, MO PRO, NYC MyCity Child Care, and NYC DCAS
                    </strong>{' '}
                    (100,000+ public users).
                  </li>
                  <li>
                    <strong>Angular, AI Workflows & API Integration:</strong> Modernized UI
                    templates for <strong>IN SOS InBiz</strong> using Angular, HTML5/SCSS, ES6+,
                    AI-assisted refactoring (Cursor IDE), and REST API integration—cutting screen
                    build cycles by up to 60% and boosting initial rendering speed by up to 50%.
                  </li>
                  <li>
                    <strong>WCAG 2.1/2.2 Accessibility:</strong> Enforced semantic HTML, keyboard
                    focus flow, screen-reader support, and cross-browser stability across all
                    releases.
                  </li>
                </ul>
              </article>

              <article className="role-card">
                <div className="role-card__header">
                  <div>
                    <h3>Senior UI Developer</h3>
                    <p className="role-card__company">Arcadix Infotech Pvt. Ltd. · Bengaluru, India</p>
                  </div>
                  <span className="role-card__dates">Mar 2020 – Nov 2021</span>
                </div>
                <ul>
                  <li>
                    <strong>React & Figma-to-UI Execution:</strong> Built reusable React UI
                    components, responsive HTML5/SCSS layouts, and Jest layout checks for the{' '}
                    <strong>Lernlupe</strong> EdTech SaaS platform across European markets.
                  </li>
                </ul>
              </article>

              <article className="role-card">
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
            <h2 className="section-title">Why I Focus on the Presentation Layer</h2>
            <div className="about-copy">
              <p>
                Great interfaces fail when design intent gets lost between Figma files and
                application logic. My strength lies in owning that boundary—turning user stories
                and Figma specs into semantic HTML, disciplined SCSS, and accessible UI components
                across Salesforce LWC, Angular, or React.
              </p>
              <p>
                With strong foundations in layout architecture, WCAG accessibility, and
                cross-browser precision, I build clean presentation layers that integrate smoothly
                with REST APIs and stay maintainable at enterprise scale.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="container portfolio-footer__inner">
          <div>
            <h2>Vikram Singh</h2>
            <p>
              Jaipur, Rajasthan, India · Senior UI/UX Frontend Engineer · Open to Senior UI/UX
              Developer & Design Systems roles.
            </p>
          </div>
          <div className="portfolio-footer__links">
            <a href="mailto:vikrampatel1506@gmail.com">vikrampatel1506@gmail.com</a>
            <a href="tel:+919532367620">+91 95323 67620</a>
            <a
              href="https://linkedin.com/in/vikram-singh-patel"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/vikramsinghpatel"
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