## src/App.tsx
```tsx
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

```

## src/components/CaseStudyModal.tsx
```tsx
import { useEffect, useRef } from 'react';
import type { CaseStudy } from '../data/portfolioData';
import { CaseStudyPreview } from './CaseStudyPreview';
import '../styles/components/CaseStudyModal.scss';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="case-modal__backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
    >
      <div className="case-modal__box" onClick={(e) => e.stopPropagation()}>
        <div className="case-modal__header">
          <span className="case-modal__tag">{project.tag}</span>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="case-modal__close"
          >
            ✕
          </button>
        </div>

        <h3 id="case-modal-title" className="case-modal__title">
          {project.title}
        </h3>

        <CaseStudyPreview projectId={project.id} />

        <div className="case-modal__section">
          <h4>01. User Story</h4>
          <p>{project.story}</p>
        </div>

        <div className="case-modal__section">
          <h4>02. Figma Design (Wireframes, Prototypes &amp; Mockups)</h4>
          <p>{project.design}</p>
        </div>

        <div className="case-modal__section">
          <h4>03. UI Code</h4>
          <p>{project.uiCode}</p>
        </div>

        <div className="case-modal__section">
          <h4>Outcome &amp; Impact</h4>
          <p>{project.impact}</p>
        </div>
      </div>
    </div>
  );
}

```

## src/components/CaseStudyPreview.tsx
```tsx
import '../styles/components/CaseStudyPreview.scss';

interface CaseStudyPreviewProps {
  projectId: string;
}

interface PreviewSpec {
  ariaLabel: string;
  wfBadge: string;
  uiBadge: string;
  topbarTitle: string;
  pillText: string;
  stat1Title: string;
  stat1Sub: string;
  stat2Title: string;
  stat2Sub: string;
  caption: string;
}

const PREVIEW_SPECS: Record<string, PreviewSpec> = {
  'nyc-mycity-childcare': {
    ariaLabel: 'Sanitized UI blueprint of NYC MyCity Child Care eligibility intake',
    wfBadge: '01 · Figma Mobile-First Flow',
    uiBadge: '02 · Accessible LWC + SLDS',
    topbarTitle: 'Child Care Eligibility Intake',
    pillText: 'WCAG 2.1 / 2.2 Ready',
    stat1Title: 'Guided Multi-Step Form',
    stat1Sub: 'Clear household rules & inline ARIA validation',
    stat2Title: 'Save & Resume States',
    stat2Sub: 'Mobile-first SLDS tokens & keyboard focus flow',
    caption:
      'Sanitized architectural representation: Figma wireframes & interactive prototypes translated into SLDS tokens and accessible Salesforce LWC.',
  },
  'mo-pro-licensing': {
    ariaLabel: 'Sanitized UI blueprint of Missouri Professional Licensing portal',
    wfBadge: '01 · Figma Component Variants',
    uiBadge: '02 · Reusable LWC Templates',
    topbarTitle: 'Professional License Renewal',
    pillText: '30+ LWC Components',
    stat1Title: 'Unified Credential Dashboard',
    stat1Sub: 'Standardized status badges & document drawers',
    stat2Title: 'REST API UI Integration',
    stat2Sub: 'Zero-regression state licensing workflows',
    caption:
      'Sanitized architectural representation: Figma component variants & prototypes engineered into scalable Salesforce LWC licensing screens.',
  },
  'ma-dese-sped': {
    ariaLabel: 'Sanitized UI blueprint of MA DESE Special Education forms and tables',
    wfBadge: '01 · Figma Form & Table Specs',
    uiBadge: '02 · Screen-Reader Semantic UI',
    topbarTitle: 'District Compliance Matrix',
    pillText: 'Screen-Reader Verified',
    stat1Title: 'Semantic Data Grids',
    stat1Sub: 'Accessible headers, landmarks & keyboard navigation',
    stat2Title: 'ARIA-Live Validation',
    stat2Sub: 'Structured error summaries for complex questionnaires',
    caption:
      'Sanitized architectural representation: Figma progressive-disclosure layouts built with strict WCAG screen-reader semantics.',
  },
  'vt-tvrs-vital-records': {
    ariaLabel: 'Sanitized UI blueprint of Vermont Vital Records tracking views',
    wfBadge: '01 · Figma Density & Hierarchy',
    uiBadge: '02 · Refactored LWC + SCSS',
    topbarTitle: 'Vital Records Registry View',
    pillText: 'High-Clarity Hierarchy',
    stat1Title: 'Scan-Optimized Layout',
    stat1Sub: 'Streamlined filter controls & record status cards',
    stat2Title: 'Zero-Shift SCSS Grid',
    stat2Sub: 'Cross-browser stability for daily public-health ops',
    caption:
      'Sanitized architectural representation: Figma information-architecture mockups translated into crisp, fast-scanning LWC views.',
  },
  'nyc-dcas-portal': {
    ariaLabel: 'Sanitized UI blueprint of NYC DCAS civil service portal',
    wfBadge: '01 · Figma Responsive Breakpoints',
    uiBadge: '02 · Municipal LWC + SLDS',
    topbarTitle: 'Civil Service Candidate Portal',
    pillText: 'Cross-Device Ready',
    stat1Title: 'Self-Service Application Flow',
    stat1Sub: 'Consistent responsive grids across mobile & desktop',
    stat2Title: 'Accessible Dialogs & Focus',
    stat2Sub: 'Strict municipal WCAG & keyboard compliance',
    caption:
      'Sanitized architectural representation: Responsive Figma prototypes built into high-traffic NYC municipal LWC interfaces.',
  },
  'lernlupe-platform': {
    ariaLabel: 'Sanitized UI blueprint of Lernlupe React component library',
    wfBadge: '01 · Figma Prototype & Mockup',
    uiBadge: '02 · React JSX + Responsive CSS',
    topbarTitle: 'Classroom Module Card',
    pillText: 'Cross-Breakpoint Verified',
    stat1Title: 'Tokenized Spacing & Type',
    stat1Sub: 'Pixel-accurate Figma-to-React execution',
    stat2Title: 'Cross-Browser Parity',
    stat2Sub: 'Consistent desktop, tablet & mobile European rollouts',
    caption:
      'Sanitized architectural representation: Figma wireframes, prototypes & mockups built into reusable React UI components and responsive SCSS grids.',
  },
  'sa-health-covid': {
    ariaLabel: 'Sanitized UI blueprint of SA Health COVID Case Tracking interface',
    wfBadge: '01 · Figma Rapid Triage Flows',
    uiBadge: '02 · High-Contrast LWC UI',
    topbarTitle: 'Case Triage & Contact Timeline',
    pillText: 'Rapid Deployment UI',
    stat1Title: 'Low-Friction Intake Screens',
    stat1Sub: 'Clear status hierarchy for health monitoring teams',
    stat2Title: 'Mobile & Desktop Parity',
    stat2Sub: 'Accessible form controls under peak traffic',
    caption:
      'Sanitized architectural representation: Rapid Figma triage prototypes translated into resilient, accessible Salesforce LWC views.',
  },
  'in-sos-inbiz': {
    ariaLabel: 'Sanitized UI blueprint of INBiz BSD Modernization',
    wfBadge: '01 · Figma Flow & Screen Mockup',
    uiBadge: '02 · Angular + Cursor IDE',
    topbarTitle: 'Entity Filing Dashboard',
    pillText: '-50% Load · -60% Build',
    stat1Title: 'Modular SCSS Grid',
    stat1Sub: 'Eliminated cross-browser layout shifts',
    stat2Title: 'REST API Integration',
    stat2Sub: 'Clean presentation & data state separation',
    caption:
      'Sanitized architectural representation: Figma prototypes & screen mockups refactored into responsive Angular view templates and modular SCSS.',
  },
};

export function CaseStudyPreview({ projectId }: CaseStudyPreviewProps) {
  const spec = PREVIEW_SPECS[projectId] ?? PREVIEW_SPECS['nyc-mycity-childcare'];

  return (
    <figure className="cs-preview" aria-label={spec.ariaLabel}>
      <div className="cs-preview__grid">
        <div className="cs-preview__pane cs-preview__pane--wireframe">
          <span className="cs-preview__badge">{spec.wfBadge}</span>
          <div className="cs-wf-stepper">
            <span className="is-done" />
            <span className="is-active" />
            <span />
          </div>
          <div className="cs-wf-block cs-wf-block--title" />
          <div className="cs-wf-row">
            <div className="cs-wf-input" />
            <div className="cs-wf-input" />
          </div>
          <div className="cs-wf-input cs-wf-input--full" />
        </div>

        <div className="cs-preview__pane cs-preview__pane--ui">
          <span className="cs-preview__badge">{spec.uiBadge}</span>
          <div className="cs-ui-topbar">
            <span>{spec.topbarTitle}</span>
            <span className="cs-ui-pill">{spec.pillText}</span>
          </div>
          <div className="cs-ui-cards">
            <div className="cs-ui-stat">
              <strong>{spec.stat1Title}</strong>
              <span>{spec.stat1Sub}</span>
            </div>
            <div className="cs-ui-stat">
              <strong>{spec.stat2Title}</strong>
              <span>{spec.stat2Sub}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="cs-preview__caption">{spec.caption}</figcaption>
    </figure>
  );
}

```

## src/components/Hero.tsx
```tsx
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

```

## src/components/Navbar.tsx
```tsx
import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/navbar.scss';

export type Theme = 'light' | 'dark' | 'high-contrast';

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  progress: number;
  activeSection: string;
}

const THEME_OPTIONS: { id: Theme; label: string; icon: JSX.Element }[] = [
  {
    id: 'light',
    label: 'Light theme',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    ),
  },
  {
    id: 'dark',
    label: 'Dark theme',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    ),
  },
  {
    id: 'high-contrast',
    label: 'High-contrast accessibility theme',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" />
      </svg>
    ),
  },
];

export function Navbar({ theme, onThemeChange, progress, activeSection }: NavbarProps) {
  return (
    <header className="navbar">
      <nav aria-label="Primary Navigation" className="navbar__pill">
        <div className="navbar__group">
          <a href="#work" className={activeSection === 'work' ? 'is-active' : ''}>
            Work
          </a>
          <a href="#process" className={activeSection === 'process' ? 'is-active' : ''}>
            Process
          </a>
        </div>

        <a href="#" className="navbar__avatar-link" aria-label="Vikram Singh — Back to top">
          <img src={profilePic} alt="Vikram Singh" className="navbar__avatar" />
        </a>

        <div className="navbar__group">
          <a href="#about" className={activeSection === 'about' ? 'is-active' : ''}>
            About
          </a>
          <a href="#experience" className={activeSection === 'experience' ? 'is-active' : ''}>
            Experience
          </a>
        </div>

        <div role="group" aria-label="Color theme switcher" className="navbar__theme-group">
          {THEME_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-label={opt.label}
              title={opt.label}
              aria-pressed={theme === opt.id}
              onClick={() => onThemeChange(opt.id)}
              className={`navbar__theme-btn ${theme === opt.id ? 'is-active' : ''}`}
            >
              {opt.icon}
            </button>
          ))}
        </div>

        <div className="navbar__progress" aria-hidden="true">
          <span
            className="navbar__progress-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </nav>
    </header>
  );
}

```

## src/components/ProjectCard.tsx
```tsx
import type { MouseEvent } from 'react';
import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';

interface ProjectCardProps {
  project: CaseStudy;
  index: number;
  onSelect: (project: CaseStudy) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      className="project-card"
      data-reveal
      data-delay={(index % 2) + 1}
      onMouseMove={handleMouseMove}
    >
      <span className="project-card__tag">{project.tag}</span>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__summary">{project.summary}</p>

      <ul className="project-card__tags" aria-label="Design tools and technologies used">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <button
        type="button"
        className="project-card__cta"
        onClick={() => onSelect(project)}
      >
        <span>View Case Study: User Story → Figma → UI Code</span>
        <span className="project-card__arrow" aria-hidden="true">↗</span>
      </button>
    </article>
  );
}

```

## src/components/WorkShowcase.tsx
```tsx
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type CaseStudy } from '../data/portfolioData';
import '../styles/components/WorkShowcase.scss';

interface WorkShowcaseProps {
  onSelect: (project: CaseStudy) => void;
}

interface OrbitItem {
  projectIndex: number;
  label: string;
  sublabel: string;
  variant: 'dark' | 'light';
}

const ORBIT_CARDS: OrbitItem[] = [
  { projectIndex: 0, label: 'NYC MyCity', sublabel: 'Child Care Intake', variant: 'dark' },
  { projectIndex: 1, label: 'MO PRO', sublabel: 'Licensing Portal', variant: 'light' },
  { projectIndex: 2, label: 'MA DESE', sublabel: 'Special Ed A11y', variant: 'light' },
  { projectIndex: 3, label: 'VT TVRS', sublabel: 'Vital Records UI', variant: 'dark' },
  { projectIndex: 4, label: 'NYC DCAS', sublabel: 'Municipal Services', variant: 'light' },
  { projectIndex: 5, label: 'Lernlupe', sublabel: 'React EdTech SaaS', variant: 'light' },
  { projectIndex: 6, label: 'SA Health', sublabel: 'COVID Case Tracking', variant: 'dark' },
  { projectIndex: 7, label: 'INBiz BSD', sublabel: 'Angular Modernization', variant: 'light' },
];

export function WorkShowcase({ onSelect }: WorkShowcaseProps) {
  const stageRef = useRef<HTMLElement>(null);
  const [stageProgress, setStageProgress] = useState(0);
  const [baseRadius, setBaseRadius] = useState(295);

  useEffect(() => {
    let ticking = false;

    const handleResize = () => {
      // Wide ring with compact cards leaves generous open center for "Selected works"
      const safeRadius = Math.min(315, Math.max(245, window.innerHeight * 0.32));
      setBaseRadius(safeRadius);
    };

    const handleScroll = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = -rect.top / scrollable;
      setStageProgress(Math.min(Math.max(raw, 0), 1));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    handleResize();
    handleScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const totalProjects = PROJECTS.length;
  const stepAngle = 360 / ORBIT_CARDS.length;

  const introOpacity = Math.max(0, 1 - stageProgress / 0.07);
  const focusBlend = Math.min(Math.max((stageProgress - 0.07) / 0.09, 0), 1);
  const carouselProgress = Math.min(Math.max((stageProgress - 0.16) / 0.84, 0), 1);

  const continuousIndex = carouselProgress * (totalProjects - 1);
  const activeIndex = Math.round(continuousIndex);
  const activeProject = PROJECTS[activeIndex];

  const orbitRotation = 180 - continuousIndex * stepAngle;
  const formatNum = (n: number) => String(n).padStart(2, '0');

  const jumpToProject = (targetIdx: number) => {
    if (!stageRef.current) return;
    const clamped = Math.min(Math.max(targetIdx, 0), totalProjects - 1);
    const stageTop = window.scrollY + stageRef.current.getBoundingClientRect().top;
    const scrollable = stageRef.current.offsetHeight - window.innerHeight;
    const targetProgress = 0.16 + (clamped / (totalProjects - 1)) * 0.84;
    window.scrollTo({
      top: stageTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  return (
    <section id="work" ref={stageRef} className="work-stage">
      <div className="work-stage__sticky">
        {/* Centered Header */}
        <div
          className="work-stage__intro"
          style={{
            opacity: introOpacity,
            visibility: introOpacity <= 0.01 ? 'hidden' : 'visible',
            transform: `translate(-50%, calc(-50% - ${(1 - introOpacity) * 24}px))`,
            pointerEvents: introOpacity < 0.5 ? 'none' : 'auto',
          }}
        >
          <p className="eyebrow-label">2020 — TODAY · {totalProjects} CASE STUDIES</p>
          <h2 className="section-title">Selected works</h2>
          <p className="work-stage__sub">
            A few complex systems I’ve had the joy of making clearer
          </p>
        </div>

        {/* Left Spotlight Info Panel */}
        <div
          className="work-stage__spotlight"
          style={{
            opacity: focusBlend,
            visibility: focusBlend <= 0.01 ? 'hidden' : 'visible',
            transform: `translateY(calc(-50% + ${(1 - focusBlend) * 18}px))`,
            pointerEvents: focusBlend < 0.6 ? 'none' : 'auto',
          }}
        >
          <div className="work-stage__nav-row">
            <div
              className="work-stage__counter"
              aria-label={`Project ${activeIndex + 1} of ${totalProjects}`}
            >
              <span className="is-current">{formatNum(activeIndex + 1)}</span>
              <span className="work-stage__ticks" aria-hidden="true">
                {Array.from({ length: totalProjects }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    tabIndex={-1}
                    onClick={() => jumpToProject(i)}
                    className={i === activeIndex ? 'is-lit' : ''}
                  />
                ))}
              </span>
              <span>{formatNum(totalProjects)}</span>
            </div>

            <div className="work-stage__arrows">
              <button
                type="button"
                aria-label="Previous project"
                disabled={activeIndex === 0}
                onClick={() => jumpToProject(activeIndex - 1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next project"
                disabled={activeIndex === totalProjects - 1}
                onClick={() => jumpToProject(activeIndex + 1)}
              >
                →
              </button>
            </div>
          </div>

          <h3 className="work-stage__project-title">{activeProject.title}</h3>
          <p className="work-stage__project-tag">{activeProject.tag}</p>

          <button
            type="button"
            className="work-stage__cta"
            onClick={() => onSelect(activeProject)}
          >
            <span className="work-stage__cta-circle" aria-hidden="true">↗</span>
            <span>VIEW CASE STUDY</span>
          </button>
        </div>
        {/* Orbiting 3D Monochrome UI Cards */}
        <div
          className="work-stage__orbit"
          style={{
            transform: `translate(calc(-50% + ${focusBlend * 22}vw), -50%)`,
          }}
        >
          {ORBIT_CARDS.map((card, idx) => {
            const angleDeg = idx * stepAngle + orbitRotation;
            const angleRad = (angleDeg * Math.PI) / 180;
            const x = Math.cos(angleRad) * baseRadius;
            const y = Math.sin(angleRad) * baseRadius;

            const diff = Math.abs((((angleDeg - 180) % 360) + 540) % 360 - 180);
            const rawProximity = Math.max(0, 1 - diff / 95);
            // Sharp falloff so ONLY the active 9 o'clock card enlarges while neighbors stay compact
            const focusCurve = Math.pow(rawProximity, 2.2);
            const isFeatured = focusBlend > 0.5 && diff < 18;

            const ringTilt = Math.sin(angleRad) * -18;
            const spotlightTiltZ = (1 - focusCurve) * (Math.sin(angleRad) * 8);
            const cardTiltZ = focusBlend > 0.2 ? spotlightTiltZ : ringTilt;

            const verticalFactor = Math.sin(angleRad);
            const rotateX = focusBlend * (-verticalFactor * 24);
            const rotateY = focusBlend * ((1 - focusCurve) * -20);
            const translateZ = focusBlend * ((focusCurve - 0.4) * 120);

            // Compact 0.58 scale in circle -> 0.58 neighbors & 1.38 featured card in spotlight
            const circleScale = 0.58;
            const spotlightScale = 0.58 + focusCurve * 0.8;
            const cardScale = circleScale + focusBlend * (spotlightScale - circleScale);
            const cardOpacity = focusBlend > 0.2 ? 0.32 + rawProximity * 0.68 : 1;

            return (
              <button
                key={card.label}
                type="button"
                onClick={() =>
                  isFeatured
                    ? onSelect(PROJECTS[card.projectIndex])
                    : jumpToProject(card.projectIndex)
                }
                className={`orbit-card orbit-card--${card.variant} ${isFeatured ? 'is-featured' : ''}`}
                style={{
                  opacity: cardOpacity,
                  transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${cardTiltZ}deg) scale(${cardScale})`,
                  zIndex: Math.round(focusCurve * 30) + 1,
                }}
              >
                <div className="orbit-card__chrome">
                  <span />
                  <span />
                  <span />
                  <small>{card.sublabel}</small>
                </div>

                <div className="orbit-card__ui">
                  <div className="ui-mock__nav">
                    <span className="ui-mock__pill is-active" />
                    <span className="ui-mock__pill" />
                    <span className="ui-mock__pill" />
                  </div>
                  <div className="ui-mock__body">
                    <div className="ui-mock__hero-box">
                      <i />
                      <i />
                    </div>
                    <div className="ui-mock__grid">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>

                <div className="orbit-card__label">
                  <strong>{card.label}</strong>
                  <span>{card.sublabel}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Stack */}
        <div className="container work-stage__mobile-grid">
          <p className="eyebrow-label">2020 — TODAY · {totalProjects} CASE STUDIES</p>
          <h2 className="section-title">Selected works</h2>
          <div className="work-stage__mobile-list">
            {PROJECTS.map((project, idx) => (
              <article key={project.id} className="mobile-work-card">
                <span className="eyebrow-label">
                  {formatNum(idx + 1)} · {project.tag}
                </span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <button
                  type="button"
                  className="pill-cta"
                  onClick={() => onSelect(project)}
                >
                  <span>View Case Study</span>
                  <span className="pill-cta__icon" aria-hidden="true">↗</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

```

## src/data/portfolioData.ts
```ts
export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  summary: string;
  stack: string[];
  story: string;
  design: string;
  uiCode: string;
  impact: string;
}

export interface ProcessStep {
  step: string;
  stage: "User Story" | "Design" | "UI Code";
  title: string;
  desc: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const TECHNICAL_SKILLS: SkillGroup[] = [
  {
    category: "UI/UX Design",
    items: [
      "User Flows",
      "Wireframing",
      "Figma Mockups",
      "Prototyping",
      "Design Systems",
      "Design Tokens",
      "Responsive Design",
    ],
  },
  {
    category: "Accessibility",
    items: [
      "WCAG 2.1",
      "WCAG 2.2",
      "Semantic HTML",
      "Keyboard Navigation",
      "Screen Reader Support",
    ],
  },
  {
    category: "Frontend Engineering",
    items: [
      "HTML5",
      "CSS3 / SCSS",
      "JavaScript (ES6+)",
      "Salesforce LWC",
      "SLDS",
      "React.js",
      "Angular",
      "REST APIs",
    ],
  },
  {
    category: "AI & Tools",
    items: [
      "Cursor IDE",
      "AI-Assisted Coding",
      "Prompt Engineering",
      "Git",
      "Bitbucket",
    ],
  },
];

export const PROJECTS: CaseStudy[] = [
  {
    id: "nyc-mycity-childcare",
    tag: "MTX Group · Figma Design, Salesforce LWC & WCAG 2.1/2.2",
    title: "NYC MyCity Child Care",
    summary:
      "Streamlined municipal child-care assistance discovery and multi-step eligibility intake for New York City families with mobile-first Figma prototypes and accessible Salesforce LWC.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "ES6+",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Translated complex NYC household eligibility criteria and document checklists into a guided, mobile-first application journey for working parents.",
    design:
      "Designed step-by-step wireframes, interactive click-through prototypes, and high-contrast form states in Figma—defining clear progress indicators, inline validation, and save-and-resume flows.",
    uiCode:
      "Built modular Salesforce LWC components using semantic HTML5, SLDS design tokens, and keyboard-first focus management with full screen-reader ARIA announcements.",
    impact:
      "Part of the 5-portal US government suite serving 1M+ users with 100% WCAG 2.1 / 2.2 compliance across desktop and mobile browsers.",
  },
  {
    id: "mo-pro-licensing",
    tag: "MTX Group · Figma Prototyping, LWC & Design Systems",
    title: "MO PRO (Missouri Professional Licensing)",
    summary:
      "End-to-end digital licensing workflows and reusable UI components enabling Missouri professionals to apply, renew, and track credentials online.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "REST APIs",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Mapped multi-board licensing rules, renewal cycles, and fee structures into unified applicant and reviewer workflows to replace paper-heavy processes.",
    design:
      "Created component variants, responsive dashboard wireframes, and interactive prototypes in Figma—standardizing status badges, upload drawers, and multi-step forms.",
    uiCode:
      "Engineered reusable LWC templates with modular SCSS and clean REST API integration, ensuring consistent rendering and accessible tab order across complex forms.",
    impact:
      "Scaled statewide professional licensing operations with zero-regression UI releases and significantly reduced manual processing overhead.",
  },
  {
    id: "ma-dese-sped",
    tag: "MTX Group · Screen-Reader Architecture & Salesforce LWC",
    title: "MA DESE (Special Education Program)",
    summary:
      "Accessible educator and district reporting workflows engineered around complex form structures, dynamic data tables, and strict screen-reader rules.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "Semantic HTML5",
      "SCSS",
      "ES6+",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Partnered with education program stakeholders to structure dense compliance questionnaires and district data grids without overwhelming users.",
    design:
      "Prototyped progressive disclosure patterns, accessible table headers, and clear error summary banners in Figma before engineering.",
    uiCode:
      "Authored semantic HTML5 form landmarks, ARIA-live regions, and keyboard-navigable data tables in Salesforce LWC tested against screen readers.",
    impact:
      "Delivered fully compliant, screen-reader-verified education workflows across Massachusetts school districts.",
  },
  {
    id: "vt-tvrs-vital-records",
    tag: "MTX Group · Dashboard Visualization & Salesforce LWC",
    title: "VT TVRS (Vermont Vital Records & Tracking)",
    summary:
      "Refactored data-heavy public-health and vital-records views to improve visual hierarchy, scanability, and cross-browser stability.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML5", "CSS3 / SCSS", "ES6+"],
    story:
      "Reorganized high-density public-health tracking screens where staff needed rapid status filtering and zero-latency record verification.",
    design:
      "Redesigned information hierarchy, card density, and filter controls in Figma—creating high-contrast mockups tailored for extended daily operational use.",
    uiCode:
      "Refactored LWC view layers with clean SCSS grid architecture and modular JavaScript to eliminate layout shifts and speed up daily workflows.",
    impact:
      "Improved visual clarity and operational speed for state public-health monitors and vital-records staff.",
  },
  {
    id: "nyc-dcas-portal",
    tag: "MTX Group · Municipal Portal UX & Salesforce LWC",
    title: "NYC DCAS (Citywide Administrative Services)",
    summary:
      "Responsive municipal workforce and civil-service portal components built for high-volume public access and cross-device consistency.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Unified fragmented civil-service candidate journeys into predictable, mobile-ready self-service screens for New York City applicants.",
    design:
      "Produced responsive Figma wireframes and high-fidelity UI mockups aligned with NYC municipal accessibility and typography guidelines.",
    uiCode:
      "Developed reusable LWC UI components with disciplined SCSS breakpoints, keyboard focus traps for modals, and resilient cross-browser styling.",
    impact:
      "Delivered a consistent, accessible citizen experience across high-traffic municipal service releases.",
  },
  {
    id: "lernlupe-platform",
    tag: "Arcadix Infotech · Figma Design & React SaaS UI",
    title: "Lernlupe",
    summary:
      "Figma mockups, responsive HTML5/SCSS layouts, and reusable React.js components for European educational assessment rollouts.",
    stack: [
      "Figma",
      "React.js",
      "HTML5",
      "CSS3 / SCSS",
      "ES6+",
      "Responsive Design",
    ],
    story:
      "Mapped classroom and student assessment workflows from product requirements for an international EdTech SaaS platform scaling across European browsers and tablets.",
    design:
      "Established shared responsive layout patterns and high-fidelity Figma mockups with product designers to keep UI consistent across desktop, tablet, and mobile breakpoints.",
    uiCode:
      "Developed modular React.js UI components and SCSS stylesheets with verified cross-breakpoint layouts and cross-browser consistency prior to release.",
    impact:
      "Delivered a stable, consistent UI layer across European market rollouts with zero cross-browser regressions.",
  },
  {
    id: "sa-health-covid",
    tag: "MTX Group · Rapid Public-Health UI & Salesforce LWC",
    title: "SA Health – COVID Case Tracking",
    summary:
      "High-clarity case tracking, contact-tracing intake, and public-health monitoring interfaces designed for rapid deployment under peak demand.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "ES6+",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Translated urgent public-health reporting and case-management requirements into intuitive, low-friction intake and triage screens.",
    design:
      "Rapidly prototyped high-contrast triage dashboards, timeline views, and mobile citizen check-in screens in Figma for immediate stakeholder validation.",
    uiCode:
      "Engineered responsive Salesforce LWC components with strict semantic structure, fast rendering, and accessible form controls across devices.",
    impact:
      "Enabled reliable, high-volume case tracking and public reporting with clear data hierarchy for health teams.",
  },
  {
    id: "in-sos-inbiz",
    tag: "MTX Group · Figma Prototyping, Angular & AI Workflows",
    title: "INBiz BSD Modernization",
    summary:
      "Multi-step workflow prototyping, high-fidelity screen mockups, Angular template modernization, AI-assisted development in Cursor IDE, and REST API integration.",
    stack: [
      "Figma",
      "Angular",
      "HTML5",
      "SCSS",
      "ES6+",
      "REST APIs",
      "Cursor IDE",
    ],
    story:
      "Analyzed multi-step Indiana Secretary of State business registration user stories where dense screens suffered from multi-browser layout shifts and slow rendering.",
    design:
      "Built wireframes, interactive user flows, and clean screen mockups in Figma to simplify step grouping, error/empty states, and responsive breakpoints.",
    uiCode:
      "Modernized modular Angular UI views using semantic HTML5/SCSS, AI-assisted coding and prompt engineering in Cursor IDE, and clean REST API integration.",
    impact:
      "Eliminated multi-browser layout shifts, cut load time by up to 50%, and reduced screen delivery time by up to 60%.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    stage: "User Story",
    title: "Requirements & Flow Mapping",
    desc: "Break down product requirements and acceptance criteria—mapping user flows, edge cases, validation states, and responsive breakpoints upfront.",
  },
  {
    step: "02",
    stage: "Design",
    title: "Wireframes, Prototypes & Mockups",
    desc: "Design user flows, wireframes, clickable prototypes, and high-fidelity UI mockups in Figma with reusable component variants and SLDS/custom tokens.",
  },
  {
    step: "03",
    stage: "UI Code",
    title: "Semantic, Accessible Components",
    desc: "Translate Figma designs into semantic HTML5, modular SCSS, and WCAG 2.1/2.2-accessible UI components across Salesforce LWC, Angular, or React.",
  },
];

```

## src/hooks/useScrollProgress.ts
```ts
import { useEffect, useState } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(pct);

      const sectionIds = ['work', 'process', 'about', 'experience'];
      let currentSection = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 120) {
            currentSection = id;
          }
        }
      }
      setActiveSection(currentSection);

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { progress, activeSection };
}
```

## src/hooks/useScrollReveal.ts
```ts
import { useEffect } from 'react';

export function useScrollReveal(dependency?: unknown) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 0px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    const fallbackTimer = window.setTimeout(() => {
      elements.forEach((el) => el.classList.add('is-revealed'));
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [dependency]);
}

```

## src/main.tsx
```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

```

## src/styles/app.scss
```scss
@use './base/tokens' as *;
@use './base/mixins' as *;

.process-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: $space-md;

  @include respond(md) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.process-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: $radius-lg;
  padding: $space-md;
  transition: transform 0.4s $ease-apple, box-shadow 0.4s $ease-apple, border-color 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-card);
    border-color: var(--accent-primary);
  }

  &__step {
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-secondary);
  }

  h3 {
    font-family: $font-serif;
    font-weight: 400;
    margin: 0.5rem 0 0.6rem;
    font-size: 1.55rem;
    line-height: 1.15;
  }

  p {
    color: var(--text-secondary);
    font-size: 0.94rem;
  }
}

.about-band {
  position: relative;
  overflow: hidden;
  background: var(--bg-inverted);
  color: var(--text-inverted);
  padding: 6rem 0;
  scroll-margin-top: 4.5rem;

  &__watermark {
    position: absolute;
    top: -1.5rem;
    left: 2rem;
    font-weight: 800;
    font-size: clamp(6rem, 18vw, 15rem);
    line-height: 0.85;
    letter-spacing: -0.04em;
    color: rgba(255, 255, 255, 0.04);
    pointer-events: none;
    user-select: none;
  }

  &__grid {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-xl;

    @include respond(lg) {
      grid-template-columns: 1.15fr 0.85fr;
      align-items: start;
    }
  }

  &__eyebrow {
    color: rgba(255, 255, 255, 0.55);
    margin-bottom: $space-sm;
  }

  &__heading {
    font-family: $font-serif;
    font-weight: 400;
    font-size: clamp(2.5rem, 4.8vw, 4.1rem);
    line-height: 1.03;
    letter-spacing: -0.02em;
    margin-bottom: $space-md;
  }

  &__copy {
    color: rgba(255, 255, 255, 0.72);
    font-size: 1rem;
    line-height: 1.7;
    max-width: 540px;

    & + & {
      margin-top: $space-sm;
    }
  }

  &__pillars {
    padding-top: $space-sm;
  }

  &__stack {
    margin-top: $space-lg;
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-sm;

    @include respond(sm) {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__stack-group {
    border-top: 1px solid rgba(255, 255, 255, 0.14);
    padding-top: 0.65rem;

    h4 {
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    p {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.62);
      line-height: 1.45;
    }
  }
}

.pillar-list {
  list-style: none;
  border-top: 1px solid rgba(255, 255, 255, 0.16);

  li {
    display: flex;
    align-items: baseline;
    gap: 1.25rem;
    padding: 1.1rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.16);

    span {
      font-size: 0.75rem;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.55);
    }

    strong {
      font-family: $font-serif;
      font-weight: 400;
      font-size: 1.45rem;
      color: #ffffff;
    }
  }
}

.editorial-list {
  margin-top: $space-lg;
  border-top: 1px solid var(--border-subtle);
}

.editorial-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: $space-sm;
  padding: $space-lg 0;
  border-bottom: 1px solid var(--border-subtle);

  @include respond(md) {
    grid-template-columns: 56px 1fr 1.25fr;
    gap: $space-md;
    align-items: baseline;
  }

  &__num {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--text-secondary);
  }

  &__title {
    h3 {
      font-family: $font-serif;
      font-weight: 400;
      font-size: clamp(1.75rem, 3vw, 2.35rem);
      line-height: 1.1;
      color: var(--text-primary);
    }

    p {
      font-size: 0.85rem;
      color: var(--text-secondary);
      margin-top: 0.3rem;
    }
  }

  &__body {
    color: var(--text-secondary);
    font-size: 0.96rem;
    line-height: 1.65;

    p + p {
      margin-top: 0.65rem;
    }

    strong {
      color: var(--text-primary);
      font-weight: 600;
    }
  }
}

.experience-cta {
  margin-top: $space-lg;
}

.closing-footer {
  background: var(--bg-inverted);
  color: var(--text-inverted);
  border-top: 1px solid var(--border-subtle);
  padding: 5.5rem 0 2.5rem;

  &__eyebrow {
    color: rgba(255, 255, 255, 0.58);
    margin-bottom: $space-sm;
  }

  &__title {
    font-family: $font-serif;
    font-weight: 400;
    font-size: clamp(3.5rem, 9vw, 7.25rem);
    line-height: 0.94;
    letter-spacing: -0.03em;
    color: #ffffff;
    margin-bottom: $space-lg;

    span {
      display: block;
      color: rgba(255, 255, 255, 0.55);
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: $space-md;
    margin-bottom: $space-xl;
  }

  &__secondary {
    color: rgba(255, 255, 255, 0.78);
    text-decoration: none;
    font-size: 0.92rem;
    font-weight: 500;
    transition: color 0.2s ease;

    &:hover {
      color: #ffffff;
      text-decoration: underline;
    }
  }

  &__bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.14);
    padding-top: $space-md;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: $space-sm;
    font-size: 0.82rem;
    color: rgba(255, 255, 255, 0.62);

    strong {
      color: #ffffff;
      font-size: 1rem;
    }

    a {
      color: #ffffff;
      text-decoration: none;
      font-weight: 600;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}

```

## src/styles/base/_mixins.scss
```scss
// Existing mobile-first (min-width) mixin example
@mixin respond($breakpoint) {
  @if $breakpoint == sm {
    @media (min-width: 576px) { @content; }
  } @else if $breakpoint == md {
    @media (min-width: 768px) { @content; }
  } @else if $breakpoint == lg {
    @media (min-width: 992px) { @content; }
  } @else if $breakpoint == xl {
    @media (min-width: 1200px) { @content; }
  }
}

// Max-width (at or below breakpoint) mixin
@mixin respond-below($width) {
  @if $width == sm {
    @media (max-width: 575.98px) { @content; }
  } @else if $width == md {
    @media (max-width: 768px) { @content; }
  } @else if $width == lg {
    @media (max-width: 991.98px) { @content; }
  } @else if $width == xl {
    @media (max-width: 1199.98px) { @content; }
  } @else {
    @media (max-width: $width) { @content; }
  }
}

@mixin focus-visible-ring {
  &:focus-visible {
    outline: 3px solid var(--focus-ring);
    outline-offset: 3px;
  }
}

@mixin dot-grid(
  $bg: var(--bg-page),
  $dot-color: var(--border-subtle),
  $dot-size: 1.5px,
  $space: $space-lg
) {
  background-color: $bg;
  background-image: radial-gradient($dot-color $dot-size, transparent $dot-size);
  background-size: $space $space;
}

@mixin glass-surface(
  $blur: 8px,
  $radius: $radius-lg,
  $bg: var(--bg-glass),
  $border: var(--border-glass),
  $shadow: var(--shadow-card)
) {
  background: $bg;
  border: 1px solid $border;
  border-radius: $radius;
  box-shadow: $shadow;
  backdrop-filter: blur($blur);
  -webkit-backdrop-filter: blur($blur);

  [data-theme='high-contrast'] & {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
```

## src/styles/base/_tokens.scss
```scss
:root,
[data-theme='light'] {
  --bg-page: #f5f5f3;
  --bg-surface: #ffffff;
  --bg-subtle: #ebebea;
  --bg-inverted: #121212;
  --text-primary: #111111;
  --text-secondary: #5c5c5a;
  --text-inverted: #f5f5f3;

  --accent-primary: #111111;
  --accent-fg: #ffffff;
  --accent-hover: #2e2e2e;
  --accent-soft: #e4e4e2;
  --border-subtle: #dededc;
  --dot-color: #d6d6d2;
  --focus-ring: #111111;

  --shadow-card: 0 12px 32px -8px rgba(17, 17, 17, 0.08);
  --shadow-hover: 0 24px 48px -12px rgba(17, 17, 17, 0.16);
  --bg-glass: rgba(255, 255, 255, 0.78);
  --border-glass: rgba(255, 255, 255, 0.92);
}

[data-theme='dark'] {
  --bg-page: #0c0c0d;
  --bg-surface: #151517;
  --bg-subtle: #1f1f22;
  --bg-inverted: #161618;
  --text-primary: #f5f5f3;
  --text-secondary: #9e9e9c;
  --text-inverted: #f5f5f3;

  --accent-primary: #f5f5f3;
  --accent-fg: #0c0c0d;
  --accent-hover: #d4d4d2;
  --accent-soft: rgba(255, 255, 255, 0.1);
  --border-subtle: #262629;
  --dot-color: #232326;
  --focus-ring: #ffffff;

  --shadow-card: 0 14px 36px -10px rgba(0, 0, 0, 0.65);
  --shadow-hover: 0 28px 60px -12px rgba(0, 0, 0, 0.85);
  --bg-glass: rgba(21, 21, 23, 0.78);
  --border-glass: rgba(255, 255, 255, 0.14);
}

[data-theme='high-contrast'] {
  --bg-page: #000000;
  --bg-surface: #000000;
  --bg-subtle: #141414;
  --bg-inverted: #000000;
  --text-primary: #ffffff;
  --text-secondary: #facc15;
  --text-inverted: #ffffff;

  --accent-primary: #ffffff;
  --accent-fg: #000000;
  --accent-hover: #e4e4e7;
  --accent-soft: #27272a;
  --border-subtle: #ffffff;
  --dot-color: transparent;
  --focus-ring: #facc15;

  --shadow-card: none;
  --shadow-hover: none;
  --bg-glass: #000000;
  --border-glass: #ffffff;
}

$font-serif: 'Instrument Serif', Georgia, 'Times New Roman', serif;
$font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

$ease-apple: cubic-bezier(0.16, 1, 0.3, 1);
$ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

$space-xs: 0.5rem;
$space-sm: 1rem;
$space-md: 1.5rem;
$space-lg: 2.5rem;
$space-xl: 5.5rem;
$radius-md: 0.75rem;
$radius-lg: 1.25rem;
$max-width: 1140px;

```

## src/styles/components/CaseStudyModal.scss
```scss
@use '../base/tokens' as *;

@keyframes modalFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes modalScaleUp {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.case-modal__backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(9, 9, 11, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $space-sm;
  animation: modalFadeIn 0.25s $ease-apple;
}

.case-modal__box {
  width: min(92vw, 820px);
  max-height: 88vh;
  overflow-y: auto;
  background: var(--bg-surface);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: $radius-lg;
  padding: $space-lg;
  box-shadow: var(--shadow-hover);
  animation: modalScaleUp 0.35s $ease-apple;
}

.case-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $space-sm;
  margin-bottom: 0.4rem;
}

.case-modal__tag {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.case-modal__close {
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--text-primary);
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s $ease-spring;

  &:hover {
    background: var(--accent-primary);
    color: var(--accent-fg);
    transform: rotate(90deg);
  }
}

.case-modal__title {
  font-size: 1.45rem;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin-bottom: $space-xs;
}

.case-modal__section {
  margin-top: $space-md;

  h4 {
    font-size: 0.92rem;
    font-weight: 700;
    color: var(--accent-primary);
    margin-bottom: 0.3rem;
  }

  p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: var(--text-secondary);
  }
}

```

## src/styles/components/CaseStudyPreview.scss
```scss
@use '../base/mixins' as *;
@use '../base//tokens' as *;

.cs-preview {
  margin: $space-md 0 $space-lg;
  border: 1px solid var(--border-subtle);
  border-radius: $radius-lg;
  background: var(--bg-subtle);
  padding: $space-md;

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-md;

    @include respond(md) {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__pane {
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 0.65rem;
    padding: 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;

    &--wireframe {
      border-style: dashed;
    }
  }

  &__badge {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--accent-primary);
  }

  &__caption {
    margin-top: 0.65rem;
    font-size: 0.82rem;
    color: var(--text-secondary);
    line-height: 1.45;
  }
}

/* Wireframe primitives */
.cs-wf-stepper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.4rem;

  span {
    height: 6px;
    border-radius: 99px;
    background: var(--border-subtle);

    &.is-done,
    &.is-active {
      background: var(--text-secondary);
    }
  }
}

.cs-wf-block,
.cs-wf-input,
.cs-wf-header,
.cs-wf-sidebar,
.cs-wf-card {
  background: var(--bg-subtle);
  border: 1px dashed var(--border-subtle);
  border-radius: 0.35rem;
}

.cs-wf-block--title {
  height: 14px;
  width: 65%;
}

.cs-wf-row,
.cs-wf-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
}

.cs-wf-input {
  height: 24px;
}

.cs-wf-btn {
  height: 24px;
  border-radius: 0.35rem;
  border: 1px dashed var(--border-subtle);

  &--primary {
    background: var(--bg-subtle);
  }
}

.cs-wf-header {
  height: 18px;
}

.cs-wf-split {
  display: grid;
  grid-template-columns: 0.35fr 1fr;
  gap: 0.45rem;
}

.cs-wf-sidebar {
  min-height: 68px;
}

.cs-wf-main {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.cs-wf-card {
  height: 31px;
}

/* Tokenized UI primitives */
.cs-ui-stepper {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.cs-ui-step {
  font-size: 0.72rem;
  padding: 0.2rem 0.5rem;
  border-radius: 0.35rem;
  background: var(--bg-subtle);
  color: var(--text-secondary);

  &.is-active {
    background: var(--accent-primary);
    color: var(--bg-surface);
    font-weight: 600;
  }
}

.cs-ui-field {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  label {
    font-size: 0.72rem;
    font-weight: 600;
  }
}

.cs-ui-control {
  font-size: 0.75rem;
  padding: 0.32rem 0.55rem;
  border-radius: 0.35rem;
  border: 1.5px solid var(--border-subtle);

  &.is-focused {
    border-color: var(--accent-primary);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent-primary) 22%, transparent);
  }

  &.is-error {
    border-color: #d93025;
    color: #d93025;
    font-weight: 500;
  }
}

.cs-ui-footer,
.cs-ui-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.cs-ui-pill {
  font-size: 0.7rem;
  padding: 0.18rem 0.48rem;
  border-radius: 99px;
  background: var(--bg-subtle);
  color: var(--accent-primary);
}

.cs-ui-cta {
  font-size: 0.72rem;
  padding: 0.25rem 0.6rem;
  border-radius: 0.35rem;
  background: var(--accent-primary);
  color: var(--bg-surface);
}

.cs-ui-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.45rem;
}

.cs-ui-stat {
  border: 1px solid var(--border-subtle);
  border-radius: 0.4rem;
  padding: 0.45rem 0.6rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;

  strong {
    font-size: 0.78rem;
  }

  span {
    font-size: 0.72rem;
    color: var(--text-secondary);
  }
}

.cs-preview__pane {
  height: 100%;
}

.cs-preview__badge {
  white-space: nowrap;
}

.cs-ui-pill,
.cs-ui-cta {
  white-space: nowrap;
  flex-shrink: 0;
}
```

## src/styles/components/ProjectCard.scss
```scss
@use '../base/tokens' as *;
@use '../base/mixins' as *;

.project-card {
  position: relative;
  overflow: hidden;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: $radius-lg;
  padding: $space-md;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  transition:
    transform 0.45s $ease-apple,
    box-shadow 0.45s $ease-apple,
    border-color 0.35s $ease-apple;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(
      520px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
      var(--spotlight-color),
      transparent 45%
    );
    opacity: 0;
    transition: opacity 0.35s ease;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: var(--shadow-hover);
    border-color: color-mix(in srgb, var(--accent-primary) 35%, var(--border-subtle));

    &::before {
      opacity: 1;
    }

    .project-card__arrow {
      transform: translate(3px, -3px);
    }
  }

  &__tag {
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--text-secondary);
    margin-bottom: 0.55rem;
  }

  &__title {
    font-size: 1.3rem;
    letter-spacing: -0.02em;
    line-height: 1.3;
    margin-bottom: 0.65rem;
  }

  &__summary {
    color: var(--text-secondary);
    margin-bottom: $space-md;
    flex-grow: 1;
  }

  &__tags {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: $space-md;

    li {
      background: var(--bg-subtle);
      border: 1px solid var(--border-subtle);
      font-size: 0.76rem;
      font-weight: 500;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      transition: background-color 0.25s ease, transform 0.25s $ease-apple;

      &:hover {
        transform: translateY(-1px);
      }
    }
  }

  &__cta {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    background: var(--bg-subtle);
    border: 1px solid var(--border-subtle);
    border-radius: 999px;
    color: var(--accent-primary);
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
    padding: 0.5rem 1rem;
    transition:
      background-color 0.25s $ease-apple,
      color 0.25s $ease-apple,
      border-color 0.25s $ease-apple;

    &:hover {
      background: var(--accent-primary);
      color: var(--accent-fg);
      border-color: var(--accent-primary);
    }
  }

  &__arrow {
    display: inline-block;
    transition: transform 0.3s $ease-spring;
  }
}

section.work {
  @include dot-grid($bg: var(--bg-page), $space: $space-lg);
}

```

## src/styles/components/WorkShowcase.scss
```scss
@use '../base/tokens' as *;
@use '../base/mixins' as *;

.work-stage {
  position: relative;
  scroll-margin-top: 4rem;

  @include respond(lg) {
    height: 300vh;
  }

  &__sticky {
    @include respond(lg) {
      position: sticky;
      top: 0;
      height: 100vh;
      overflow: hidden;
    }
  }

  &__intro {
    display: none;

    @include respond(lg) {
      display: block;
      position: absolute;
      top: 54%;
      left: 50%;
      text-align: center;
      z-index: 10;
      width: min(90vw, 310px);
      transition: opacity 0.2s linear;

      .section-title {
        font-size: clamp(2.15rem, 3.6vw, 3.1rem);
      }
    }
  }

  &__sub {
    color: var(--text-secondary);
    font-size: 0.96rem;
  }

  &__spotlight {
    display: none;

    @include respond(lg) {
      display: flex;
      flex-direction: column;
      justify-content: center;
      position: absolute;
      top: 50%;
      left: max(2.5rem, calc((100vw - #{$max-width}) / 2 + 1.5rem));
      width: min(35vw, 410px);
      z-index: 35;
      transition: opacity 0.25s linear;
    }
  }

  &__nav-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-sm;
    margin-bottom: $space-sm;
  }

  &__counter {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--text-secondary);

    .is-current {
      color: var(--text-primary);
    }
  }

  &__ticks {
    display: inline-flex;
    align-items: center;
    gap: 5px;

    button {
      display: block;
      width: 2px;
      height: 10px;
      border: none;
      padding: 0;
      cursor: pointer;
      background: var(--border-subtle);
      transition: background-color 0.2s ease, height 0.2s ease;

      &.is-lit {
        height: 16px;
        background: var(--text-primary);
      }
    }
  }

  &__arrows {
    display: inline-flex;
    gap: 0.35rem;

    button {
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-primary);
      font-size: 0.85rem;
      cursor: pointer;
      transition: background-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;

      &:hover:not(:disabled) {
        background: var(--accent-primary);
        color: var(--accent-fg);
        border-color: var(--accent-primary);
      }

      &:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
    }
  }

  &__project-title {
    font-family: $font-serif;
    font-weight: 400;
    font-size: clamp(2.1rem, 3.3vw, 2.9rem);
    line-height: 1.06;
    color: var(--text-primary);
    margin-bottom: 0.55rem;
  }

  &__project-tag {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    color: var(--text-secondary);
    margin-bottom: $space-sm;
  }

  &__project-summary {
    font-size: 0.95rem;
    line-height: 1.6;
    color: var(--text-secondary);
    margin-bottom: $space-md;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: var(--text-primary);

    &-circle {
      width: 2.75rem;
      height: 2.75rem;
      border-radius: 50%;
      background: var(--accent-primary);
      color: var(--accent-fg);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.05rem;
      transition: transform 0.3s $ease-spring;
    }

    &:hover &-circle {
      transform: scale(1.08) rotate(45deg);
    }
  }

    &__orbit {
    display: none;

    @include respond(lg) {
      display: block;
      position: absolute;
      top: 54%;
      left: 50%;
      width: 10px;
      height: 10px;
      perspective: 1100px;
      transform-style: preserve-3d;
      transition: transform 0.25s linear;
    }
  }


  &__mobile-grid {
    padding: $space-xl $space-md;

    @include respond(lg) {
      display: none;
    }
  }

  &__mobile-list {
    display: flex;
    flex-direction: column;
    gap: $space-md;
    margin-top: $space-lg;
  }
}

.orbit-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 250px;
  height: 164px;
  border-radius: 0.95rem;
  padding: 0.8rem;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform, opacity;
  transition: box-shadow 0.35s $ease-apple, border-color 0.3s ease;

  &--light {
    background: var(--bg-surface);
    color: var(--text-primary);
  }

  &--dark {
    background: #141416;
    color: #f5f5f3;
    border-color: #2c2c30;
  }

  &.is-featured {
    box-shadow: var(--shadow-hover);
    border-color: var(--accent-primary);
  }

  &__chrome {
    display: flex;
    align-items: center;
    gap: 4px;

    span {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: currentColor;
      opacity: 0.35;
    }

    small {
      margin-left: auto;
      font-size: 0.54rem;
      letter-spacing: 0.04em;
      opacity: 0.55;
      text-transform: uppercase;
    }
  }

  &__ui {
    border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
    border-radius: 0.45rem;
    padding: 0.38rem;
    display: flex;
    flex-direction: column;
    gap: 0.32rem;
    background: color-mix(in srgb, currentColor 3%, transparent);
  }

  &__label {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.4rem;

    strong {
      font-size: 0.74rem;
      font-weight: 700;
    }

    span {
      font-size: 0.62rem;
      opacity: 0.65;
    }
  }
}

.ui-mock__nav {
  display: flex;
  gap: 4px;
}

.ui-mock__pill {
  height: 4px;
  width: 15px;
  border-radius: 99px;
  background: currentColor;
  opacity: 0.18;

  &.is-active {
    width: 22px;
    opacity: 0.65;
  }
}

.ui-mock__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ui-mock__hero-box {
  padding: 5px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  display: flex;
  flex-direction: column;
  gap: 3px;

  i {
    display: block;
    height: 4px;
    width: 72%;
    border-radius: 2px;
    background: currentColor;
    opacity: 0.35;

    &:last-child {
      width: 48%;
      opacity: 0.2;
    }
  }
}

.ui-mock__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;

  span {
    height: 15px;
    border-radius: 3px;
    background: color-mix(in srgb, currentColor 8%, transparent);
  }
}

.mobile-work-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: $radius-lg;
  padding: $space-md;
  box-shadow: var(--shadow-card);

  h3 {
    font-family: $font-serif;
    font-weight: 400;
    font-size: 1.65rem;
    margin: 0.45rem 0 0.65rem;
  }

  p {
    color: var(--text-secondary);
    margin-bottom: $space-md;
  }
}
```

## src/styles/components/hero.scss
```scss
@use '../base/tokens' as *;
@use '../base/mixins' as *;

@keyframes heroFadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero {
  padding: 4.25rem 0 2rem;

  &__center {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__eyebrow {
    margin-bottom: $space-sm;
    animation: heroFadeUp 0.65s $ease-apple backwards;
  }

  &__title {
    font-family: $font-serif;
    font-weight: 400;
    font-size: clamp(2.9rem, 6.8vw, 5.25rem);
    line-height: 0.98;
    letter-spacing: -0.025em;
    color: var(--text-primary);
    margin-bottom: $space-md;
    animation: heroFadeUp 0.75s $ease-apple 70ms backwards;

    &-muted {
      display: block;
      color: var(--text-secondary);
    }
  }

  &__sub {
    max-width: 540px;
    font-size: 1.08rem;
    line-height: 1.6;
    color: var(--text-secondary);
    margin-bottom: $space-lg;
    animation: heroFadeUp 0.75s $ease-apple 140ms backwards;

    strong {
      color: var(--text-primary);
      font-weight: 600;
    }
  }

    &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: $space-sm;
    margin-bottom: $space-lg;
    animation: heroFadeUp 0.75s $ease-apple 210ms backwards;
  }

  &__metrics {
    width: 100%;
    max-width: 820px;
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-sm;
    margin-bottom: $space-lg;
    animation: heroFadeUp 0.75s $ease-apple 280ms backwards;

    @include respond(sm) {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  &__metric-item {
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: $radius-md;
    padding: 1rem 1.15rem;
    box-shadow: var(--shadow-card);
    display: flex;
    flex-direction: column;
    justify-content: center;

    strong {
      display: block;
      font-family: $font-serif;
      font-weight: 400;
      font-size: clamp(1.5rem, 2.2vw, 1.75rem);
      line-height: 1.15;
      white-space: nowrap;
      color: var(--text-primary);
      margin-bottom: 0.25rem;
    }

    span {
      font-size: 0.78rem;
      color: var(--text-secondary);
    }
  }

  &__logos {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: $space-md;
    padding: $space-md 0;
    border-top: 1px solid var(--border-subtle);
    border-bottom: 1px solid var(--border-subtle);
  }

  &__logo-item {
    font-family: $font-serif;
    font-size: clamp(1.25rem, 2.2vw, 1.7rem);
    color: var(--text-secondary);
    opacity: 0.72;
    transition: opacity 0.25s ease, color 0.25s ease;

    &:hover {
      opacity: 1;
      color: var(--text-primary);
    }
  }
}

```

## src/styles/components/navbar.scss
```scss
@use '../base/tokens' as *;
@use '../base/mixins' as *;

.navbar {
  position: sticky;
  top: 1.15rem;
  z-index: 60;
  display: flex;
  justify-content: center;
  padding: 0 $space-sm;

  &__pill {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.4rem 0.5rem 0.4rem 0.9rem;
    @include glass-surface($blur: 16px, $radius: 999px);

    @include respond-below(sm) {
      gap: 0.5rem;
      padding: 0.35rem 0.45rem 0.35rem 0.55rem;
    }
  }

  &__group {
    display: flex;
    align-items: center;
    gap: 0.2rem;

    a {
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-secondary);
      padding: 0.35rem 0.8rem;
      border-radius: 999px;
      white-space: nowrap;
      transition: background-color 0.25s $ease-apple, color 0.25s $ease-apple;

      @include respond-below(sm) {
        font-size: 0.76rem;
        padding: 0.28rem 0.55rem;
      }

      &:hover {
        color: var(--text-primary);
      }

      &.is-active {
        background: var(--accent-primary);
        color: var(--accent-fg);
        font-weight: 600;
      }
    }
  }

  &__avatar-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    flex-shrink: 0;
    transition: transform 0.3s $ease-spring;

    &:hover {
      transform: scale(1.08);
    }
  }

  &__avatar {
    width: 2.35rem;
    height: 2.35rem;
    border-radius: 50%;
    object-fit: cover;
    filter: grayscale(100%) contrast(1.08);
    border: 2px solid var(--border-subtle);

    @include respond-below(sm) {
      width: 2rem;
      height: 2rem;
    }
  }

  &__theme-group {
    display: inline-flex;
    align-items: center;
    gap: 0.15rem;
    background: var(--bg-subtle);
    padding: 0.2rem;
    border-radius: 999px;
    border: 1px solid var(--border-subtle);
    margin-left: 0.15rem;
  }

  &__theme-btn {
    width: 1.85rem;
    height: 1.85rem;
    border: none;
    background: transparent;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--text-secondary);
    transition:
      background-color 0.25s $ease-apple,
      color 0.25s $ease-apple,
      transform 0.25s $ease-spring;

    @include respond-below(sm) {
      width: 1.65rem;
      height: 1.65rem;
    }

    &:hover:not(.is-active) {
      color: var(--text-primary);
    }

    &.is-active {
      background: var(--accent-primary);
      color: var(--accent-fg);
      transform: scale(1.04);
    }
  }

  &__progress {
    position: absolute;
    left: 1.5rem;
    right: 1.5rem;
    bottom: 0;
    height: 2px;
    pointer-events: none;
  }

  &__progress-fill {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--accent-primary);
    transform-origin: left center;
    transition: transform 80ms linear;
  }
}

```

## src/styles/global.scss
```scss
@use './base/tokens' as *;
@use './base/mixins' as *;

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-family: $font-sans;
  background-color: var(--bg-page);
  color: var(--text-primary);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

body {
  @include dot-grid($bg: var(--bg-page), $dot-color: var(--dot-color), $dot-size: 1.5px, $space: 28px);
  color: var(--text-primary);
  transition: background-color 0.3s $ease-apple, color 0.3s $ease-apple;
  overflow-x: hidden;
}

a,
button {
  font: inherit;
  color: inherit;
  @include focus-visible-ring;
}

.skip-link {
  position: absolute;
  left: -9999px;
  padding: 0.75rem 1.25rem;
  background: var(--accent-primary);
  color: var(--accent-fg);
  font-weight: 600;
  z-index: 1000;

  &:focus {
    left: 1rem;
    top: 1rem;
    border-radius: 0.5rem;
  }
}

.container {
  width: 100%;
  max-width: $max-width;
  margin: 0 auto;
  padding: 0 $space-md;
}

.section {
  padding: $space-xl 0;
  position: relative;
  scroll-margin-top: 5.5rem;
}

.eyebrow-label {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.section-title {
  font-family: $font-serif;
  font-weight: 400;
  font-size: clamp(2.5rem, 5vw, 4.15rem);
  letter-spacing: -0.02em;
  line-height: 1.05;
  margin-bottom: $space-sm;
  color: var(--text-primary);

  span {
    color: var(--text-secondary);
  }
}

.section-intro {
  color: var(--text-secondary);
  max-width: 620px;
  margin-bottom: $space-lg;
  font-size: 1.05rem;
}

/* Signature Pill Button with Circular ↗ Badge */
.pill-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  background: var(--accent-primary);
  color: var(--accent-fg);
  padding: 0.45rem 0.5rem 0.45rem 1.35rem;
  border-radius: 999px;
  border: 1px solid var(--accent-primary);
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  box-shadow: var(--shadow-card);
  transition: transform 0.3s $ease-spring, box-shadow 0.3s $ease-apple;

  &__icon {
    width: 2.15rem;
    height: 2.15rem;
    border-radius: 50%;
    background: var(--accent-fg);
    color: var(--accent-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.95rem;
    font-weight: 700;
    transition: transform 0.3s $ease-spring;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-hover);

    .pill-cta__icon {
      transform: rotate(45deg);
    }
  }

  &--outline {
    background: var(--bg-surface);
    color: var(--text-primary);
    border-color: var(--border-subtle);

    .pill-cta__icon {
      background: var(--accent-primary);
      color: var(--accent-fg);
    }
  }
}

/* Scroll Reveal */
[data-reveal] {
  opacity: 0;
  transform: translateY(26px);
  transition: opacity 0.8s $ease-apple, transform 0.8s $ease-apple;

  &.is-revealed {
    opacity: 1;
    transform: translateY(0);
  }

  &[data-delay='1'] { transition-delay: 80ms; }
  &[data-delay='2'] { transition-delay: 160ms; }
  &[data-delay='3'] { transition-delay: 240ms; }
  &[data-delay='4'] { transition-delay: 320ms; }

  [data-theme='high-contrast'] & {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}

```

