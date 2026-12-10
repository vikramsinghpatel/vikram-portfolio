import { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Navbar, type Theme } from './components/Navbar';
import { PROJECTS, PROCESS_STEPS, type CaseStudy } from './data/portfolioData';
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
              A mix of live Figma-to-React design system engineering and sanitized case studies
              from enterprise US public-sector applications.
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
            <h2 className="section-title">How I Bridge Design and Engineering</h2>
            <p className="section-intro">
              I own the entire presentation layer—turning written user stories into structured
              Figma specs and clean, accessible UI components ready for API integration.
            </p>

            <div className="process-grid">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="process-card">
                  <span className="process-card__step">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <h2 className="section-title">Experience</h2>
            <div className="experience-list">
              <article className="role-card">
                <div className="role-card__header">
                  <div>
                    <h3>Senior Consultant — UI/UX Developer</h3>
                    <p className="role-card__company">MTX Group</p>
                  </div>
                  <span className="role-card__dates">Dec 2021 – Sep 2026 (4.5+ Years)</span>
                </div>
                <ul>
                  <li>
                    Owned the end-to-end presentation layer across 3–4 large-scale US state
                    government platforms, taking features from user stories to Figma designs and
                    production UI code.
                  </li>
                  <li>
                    Created wireframes, prototypes, and reusable Figma style guides for complex
                    forms, case management workflows, and data-dense tables.
                  </li>
                  <li>
                    Engineered modular HTML5, SCSS, and React / Salesforce LWC presentation
                    components structured for seamless API integration by logic teams.
                  </li>
                  <li>
                    Enforced WCAG 2.1 AA accessibility compliance across public-facing portals.
                  </li>
                </ul>
              </article>

              <article className="role-card">
                <div className="role-card__header">
                  <div>
                    <h3>Senior Frontend Developer</h3>
                    <p className="role-card__company">Arcadix Infotech Pvt. Ltd.</p>
                  </div>
                  <span className="role-card__dates">Mar 2020 – Nov 2021</span>
                </div>
                <ul>
                  <li>
                    Built responsive web interfaces and reusable UI components for educational
                    assessment platforms with cross-browser consistency and clean SCSS architecture.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <h2 className="section-title">
              A Developer Who Thinks in Systems—and a Designer Who Writes Production Code
            </h2>
            <div className="about-copy">
              <p>
                Over the past <strong>6.5+ years</strong>, I’ve specialized in the intersection
                where UX clarity meets frontend precision. While many designers stop at static
                mockups and many developers treat CSS as an afterthought, I enjoy owning both sides
                of the interface.
              </p>
              <p>
                During my <strong>4.5 years working on US state government platforms</strong>, I
                regularly started with nothing more than a written user story—structuring the UX
                flow, creating the Figma designs and style guides, and building the accessible HTML,
                SCSS, and component code that downstream engineering teams plugged into live APIs.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="container portfolio-footer__inner">
          <div>
            <h2>Let’s Build Clear, Accessible Interfaces Together</h2>
            <p>Open to Senior UI/UX Developer &amp; Design Systems Engineer roles.</p>
          </div>
          <div className="portfolio-footer__links">
            <a href="mailto:your.email@example.com">Email Me</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer">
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