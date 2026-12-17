import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkShowcase } from './components/WorkShowcase';
import { TECHNICAL_SKILLS } from './data/portfolioData';
import { useScrollProgress } from './hooks/useScrollProgress';
import './styles/global.scss';
import './styles/app.scss';

const PROCESS = [
  { number: '01', title: 'Understand', text: 'Clarify requirements, business goals, user stories and acceptance criteria.' },
  { number: '02', title: 'Structure', text: 'Map user journeys, information architecture, edge cases and wireframes.' },
  { number: '03', title: 'Design', text: 'Create Figma mockups, prototypes, reusable components and design patterns.' },
  { number: '04', title: 'Build', text: 'Translate designs into responsive, semantic and reusable frontend components.' },
  { number: '05', title: 'Refine', text: 'Review accessibility, responsive behaviour, browser consistency and implementation details.' },
];

const EXPERTISE = [
  { icon: '✳', title: 'UI/UX Design', description: 'User flows, wireframes, Figma mockups, prototyping and responsive design.' },
  { icon: '▦', title: 'Design Systems', description: 'Reusable components, design tokens, Salesforce LWC and SLDS.' },
  { icon: '</>', title: 'Frontend Engineering', description: 'HTML, CSS, SCSS, JavaScript, React, Angular and REST API integration.' },
  { icon: '◎', title: 'Accessibility', description: 'WCAG 2.1/2.2 practices, semantic HTML and keyboard-friendly interfaces.' },
];

export function App() {
  const [theme, setTheme] = useState<Theme>('light');
  const { progress, activeSection } = useScrollProgress();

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

        <section id="process" className="section process-section" aria-labelledby="process-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow-label"><span className="eyebrow-dot" /> HOW I WORK</p><h2 id="process-title" className="section-title">From requirements<br /><span>to reality.</span></h2></div>
              <p className="section-intro">A connected design-to-development process keeps user needs, design decisions and implementation moving in the same direction.</p>
            </div>
            <ol className="process-flow">
              {PROCESS.map((item, index) => <li className="process-step" key={item.number}>
                <span className="process-step__number">{item.number}</span>
                <span className="process-step__connector" aria-hidden="true">{index < PROCESS.length - 1 ? '→' : '↘'}</span>
                <h3>{item.title}</h3><p>{item.text}</p>
              </li>)}
            </ol>
          </div>
        </section>

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="container">
            <div className="about-layout">
              <div className="about-copy">
                <p className="eyebrow-label"><span className="eyebrow-dot" /> A LITTLE ABOUT ME</p>
                <h2 id="about-title" className="section-title">Design thinking meets <span>frontend engineering.</span></h2>
                <p>I'm a UI/UX Designer and Frontend Engineer with 6.5+ years of experience working on public-sector portals and SaaS products.</p>
                <p>I enjoy translating complex requirements into clear user journeys, designing consistent interfaces and turning those designs into responsive, accessible frontend experiences.</p>
                <a className="text-link" href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer">More about my experience <span aria-hidden="true">↗</span></a>
              </div>
              <div className="about-principles">
                <span className="about-principles__label">WHAT GUIDES MY WORK</span>
                <div><span>01</span><strong>Start with the user's task.</strong></div>
                <div><span>02</span><strong>Make design decisions clear.</strong></div>
                <div><span>03</span><strong>Build for real-world use.</strong></div>
              </div>
            </div>
            <div className="expertise-heading"><p className="eyebrow-label">MY EXPERTISE</p><h3>Where design and code come together.</h3></div>
            <div className="expertise-grid">
              {EXPERTISE.map(item => <article className="expertise-card" key={item.title}>
                <span className="expertise-card__icon" aria-hidden="true">{item.icon}</span><h4>{item.title}</h4><p>{item.description}</p>
              </article>)}
            </div>
            <div className="skills-strip">
              <span>TOOLS & TECHNOLOGIES</span>
              <div>{TECHNICAL_SKILLS.flatMap(group => group.items).filter((item, index, items) => items.indexOf(item) === index).map(item => <span key={item}>{item}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="experience" className="section experience-section" aria-labelledby="experience-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow-label"><span className="eyebrow-dot" /> CAREER JOURNEY</p><h2 id="experience-title" className="section-title">Experience that<br /><span>shapes the work.</span></h2></div>
              <p className="section-intro">Working across public-sector services and SaaS products has shaped how I approach complex workflows, reusable systems and frontend delivery.</p>
            </div>
            <div className="experience-list">
              <article className="experience-item">
                <span className="experience-item__number">01</span>
                <div className="experience-item__role"><h3>MTX Group</h3><p>Senior Consultant — UI/UX Frontend Engineer</p><span>Jaipur, India · Dec 2021 – Sep 2026</span></div>
                <div className="experience-item__details">
                  <p>Designed user flows, Figma wireframes, mockups and prototypes, and built UI for five US government portals: VT TVRS, MA DESE, MO PRO, NYC MyCity and NYC DCAS, serving 1M+ users.</p>
                  <p>Built 30+ reusable Salesforce LWC components using SLDS tokens and WCAG 2.1/2.2 accessibility practices.</p>
                  <p>Modernized IN SOS InBiz screens using Angular, improving load time by up to <strong>50%</strong> and delivery time by up to <strong>60%</strong>. Collaborated with backend and QA teams on REST API integration and cross-browser fixes.</p>
                </div>
              </article>
              <article className="experience-item">
                <span className="experience-item__number">02</span>
                <div className="experience-item__role"><h3>Arcadix Infotech Pvt. Ltd.</h3><p>Senior Web Developer</p><span>Bengaluru, India · Mar 2020 – Nov 2021</span></div>
                <div className="experience-item__details">
                  <p>Created Figma mockups and responsive HTML5, SCSS and React.js components for Lernlupe, an education SaaS platform serving European markets.</p>
                  <p>Worked on shared responsive layout patterns and verified cross-breakpoint and cross-browser consistency.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="education" className="section education-section" aria-labelledby="education-title">
          <div className="container education-layout">
            <div><p className="eyebrow-label"><span className="eyebrow-dot" /> EDUCATION</p><h2 id="education-title" className="section-title">A strong foundation.</h2></div>
            <article className="education-card">
              <span className="education-card__icon" aria-hidden="true">✳</span>
              <div><h3>Master of Computer Applications</h3><p>National Institute of Technology, Warangal</p><span>MCA · 2014 – 2017</span></div>
            </article>
            <a href="/Vikram_Singh_Resume.pdf" download className="text-link education-resume">Download my resume <span aria-hidden="true">↓</span></a>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="contact-section__pattern" aria-hidden="true" />
        <div className="container contact-section__inner">
          <p className="eyebrow-label"><span className="eyebrow-dot" /> GET IN TOUCH</p>
          <h2 id="contact-title">Let's build something<br /><span>meaningful together.</span></h2>
          <p className="contact-section__intro">I'm open to opportunities where thoughtful design and strong frontend engineering come together.</p>
          <div className="contact-section__actions">
            <a href="mailto:vikrampatel1506@gmail.com" className="button button--light">Let's talk <span aria-hidden="true">↗</span></a>
            <a href="tel:+919532367620" className="contact-section__phone">+91 95323 67620</a>
          </div>
          <div className="contact-section__links">
            <a href="mailto:vikrampatel1506@gmail.com">vikrampatel1506@gmail.com</a>
            <div><a href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/vikramsinghpate" target="_blank" rel="noreferrer">GitHub ↗</a><a href="/Vikram_Singh_Resume.pdf" download>Resume ↓</a></div>
          </div>
          <div className="contact-section__footer"><a href="#home" className="contact-section__monogram">VS<span>.</span></a><span>© {new Date().getFullYear()} Vikram Singh · Jaipur, India</span><a href="#home">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}

export default App;
