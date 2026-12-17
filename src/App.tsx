import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkShowcase } from './components/WorkShowcase';
import { useScrollProgress } from './hooks/useScrollProgress';
import './styles/global.scss';
import './styles/app.scss';

const PROCESS = [
  { title: 'Understand', text: 'Clarify the requirements, user needs and constraints.' },
  { title: 'Design', text: 'Map the journey, then create wireframes and Figma prototypes.' },
  { title: 'Build & refine', text: 'Develop responsive interfaces and improve them through testing.' },
];

const EXPERTISE = [
  { title: 'UI/UX Design', items: 'User flows, wireframes, Figma mockups and prototypes' },
  { title: 'Design Systems', items: 'Reusable components, design tokens, Salesforce LWC and SLDS' },
  { title: 'Frontend Engineering', items: 'HTML, CSS, SCSS, JavaScript, React and Angular' },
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
              <div><p className="eyebrow-label">HOW I WORK</p><h2 id="process-title" className="section-title">From brief to <span>build.</span></h2></div>
              <p className="section-intro">I work across the design and development process, keeping the user's needs connected to the final interface.</p>
            </div>
            <ol className="process-flow">
              {PROCESS.map((item, index) => <li className="process-step" key={item.title}>
                <span className="process-step__number">0{index + 1}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </li>)}
            </ol>
          </div>
        </section>

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="container">
            <div className="about-layout">
              <div className="about-copy">
                <p className="eyebrow-label">ABOUT</p>
                <h2 id="about-title" className="section-title">Design thinking.<br /><span>Engineering detail.</span></h2>
              </div>
              <div className="about-description">
                <p>I'm a UI/UX Designer and Frontend Engineer with 6.5+ years of experience across public-sector portals and SaaS products.</p>
                <p>I translate complex requirements into clear user journeys, design consistent interfaces in Figma and bring them to life with responsive frontend code.</p>
              </div>
            </div>
            <div className="expertise-list">
              {EXPERTISE.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.items}</p></article>)}
            </div>
          </div>
        </section>

        <section id="experience" className="section experience-section" aria-labelledby="experience-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow-label">EXPERIENCE</p><h2 id="experience-title" className="section-title">Where I've worked.</h2></div>
            </div>
            <div className="experience-list">
              <article className="experience-item">
                <div className="experience-item__role"><h3>MTX Group</h3><p>Senior Consultant — UI/UX Frontend Engineer</p><span>Jaipur, India · Dec 2021 – Sep 2026</span></div>
                <ul className="experience-item__details">
                  <li>Designed user flows, Figma wireframes, mockups and prototypes, and built UI for five US government portals serving 1M+ users.</li>
                  <li>Built 30+ reusable Salesforce Lightning Web Components using SLDS and WCAG 2.1/2.2 accessibility practices.</li>
                  <li>Modernised IN SOS InBiz screens using Angular, improving load time by up to 50% and delivery time by up to 60%.</li>
                </ul>
              </article>
              <article className="experience-item">
                <div className="experience-item__role"><h3>Arcadix Infotech Pvt. Ltd.</h3><p>Senior Web Developer</p><span>Bengaluru, India · Mar 2020 – Nov 2021</span></div>
                <ul className="experience-item__details">
                  <li>Created Figma mockups and responsive HTML5, SCSS and React.js components for Lernlupe, an education SaaS platform serving European markets.</li>
                  <li>Developed shared responsive layout patterns and checked cross-breakpoint and cross-browser consistency.</li>
                </ul>
              </article>
            </div>
            <div className="education-row">
              <div><p className="eyebrow-label">EDUCATION</p><h3>Master of Computer Applications</h3><p>National Institute of Technology, Warangal · 2014–2017</p></div>
              <a href="/Vikram_Singh_Resume.pdf" download className="text-link">Download resume <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="container contact-section__inner">
          <p className="eyebrow-label">CONTACT</p>
          <h2 id="contact-title">Have a good project<br />in mind?</h2>
          <p className="contact-section__intro">I'm open to opportunities where thoughtful design and frontend engineering come together.</p>
          <a href="mailto:vikrampatel1506@gmail.com" className="contact-section__email">vikrampatel1506@gmail.com <span aria-hidden="true">↗</span></a>
          <div className="contact-section__bottom">
            <div><a href="tel:+919532367620">+91 95323 67620</a><span>Jaipur, India</span></div>
            <div><a href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/vikramsinghpate" target="_blank" rel="noreferrer">GitHub ↗</a></div>
            <span>© {new Date().getFullYear()} Vikram Singh</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
