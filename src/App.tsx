import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkShowcase } from './components/WorkShowcase';
import { useScrollProgress } from './hooks/useScrollProgress';
import './styles/global.scss';
import './styles/app.scss';

const PROCESS = [
 { title: 'Understand', text: 'Clarify requirements, user needs and constraints before shaping the experience.' },
 { title: 'Design', text: 'Map user journeys and turn them into considered wireframes and Figma prototypes.' },
 { title: 'Build & refine', text: 'Develop responsive interfaces, test across devices and refine the details.' },
];
const EXPERTISE = [
 { title: 'UI/UX Design', items: 'User flows, wireframes, Figma mockups and prototypes' },
 { title: 'Design Systems', items: 'Reusable components, design tokens, Salesforce LWC and SLDS' },
 { title: 'Frontend Engineering', items: 'HTML, CSS, SCSS, JavaScript, React and Angular' },
];
export function App() {
 const [theme, setTheme] = useState<Theme>('light');
 const { progress, activeSection } = useScrollProgress();
 useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);
 return <>
  <a href="#main-content" className="skip-link">Skip to main content</a>
  <Navbar theme={theme} onThemeChange={setTheme} progress={progress} activeSection={activeSection} />
  <main id="main-content">
   <Hero />
   <WorkShowcase />
   <section id="process" className="section process-section" aria-labelledby="process-title"><div className="container">
    <div className="section-heading"><p className="eyebrow-label">HOW I WORK</p><h2 id="process-title" className="section-title">From brief to build.</h2><p className="section-intro">A connected approach that carries the user's needs from the first conversation through to the finished interface.</p></div>
    <ol className="process-flow">{PROCESS.map((item,index)=><li className="process-step" key={item.title}><span className="process-step__number">0{index+1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
   </div></section>
   <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container">
    <div className="section-heading"><p className="eyebrow-label">ABOUT</p><h2 id="about-title" className="section-title">Design thinking. Engineering detail.</h2><p className="section-intro">I'm a UI/UX Designer and Frontend Engineer with 6.5+ years of experience across public-sector portals and SaaS products. I translate complex requirements into clear user journeys, design consistent interfaces in Figma and bring them to life with responsive frontend code.</p></div>
    <div className="expertise-list">{EXPERTISE.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.items}</p></article>)}</div>
   </div></section>
   <section id="experience" className="section experience-section" aria-labelledby="experience-title"><div className="container">
    <div className="section-heading"><p className="eyebrow-label">CAREER</p><h2 id="experience-title" className="section-title">Professional experience.</h2><p className="section-intro">Working across public services and SaaS products, from early design decisions to production-ready frontend interfaces.</p></div>
    <div className="experience-list">
     <article className="experience-item"><div className="experience-item__role"><h3>MTX Group</h3><p>Senior Consultant — UI/UX Frontend Engineer</p><span>Jaipur, India · Dec 2021 – Sep 2026</span></div><ul className="experience-item__details"><li>Designed user flows, Figma wireframes, mockups and prototypes, and built UI for five US government portals serving 1M+ users.</li><li>Built 30+ reusable Salesforce Lightning Web Components using SLDS and WCAG 2.1/2.2 accessibility practices.</li><li>Modernised IN SOS InBiz screens using Angular, improving load time by up to 50% and delivery time by up to 60%.</li></ul></article>
     <article className="experience-item"><div className="experience-item__role"><h3>Arcadix Infotech Pvt. Ltd.</h3><p>Senior Web Developer</p><span>Bengaluru, India · Mar 2020 – Nov 2021</span></div><ul className="experience-item__details"><li>Created Figma mockups and responsive HTML5, SCSS and React.js components for Lernlupe, an education SaaS platform serving European markets.</li><li>Developed shared responsive layout patterns and checked cross-breakpoint and cross-browser consistency.</li></ul></article>
    </div>
   </div></section>
   <section id="education" className="section education-section" aria-labelledby="education-title"><div className="container education-inner">
    <div><p className="eyebrow-label">EDUCATION</p><h2 id="education-title" className="section-title">A foundation in technology.</h2></div>
    <article className="education-card"><span className="education-card__degree">Master of Computer Applications</span><strong>National Institute of Technology, Warangal</strong><span>2014—2017</span></article>
   </div></section>
  </main>
  <footer id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container contact-section__inner">
   <p className="eyebrow-label">CONTACT</p><h2 id="contact-title">Let's make something<br />meaningful.</h2>
   <p className="contact-section__intro">Open to opportunities where thoughtful design and frontend engineering come together.</p>
   <a href="mailto:vikrampatel1506@gmail.com" className="contact-section__email">vikrampatel1506@gmail.com <span aria-hidden="true">↗</span></a>
   <div className="contact-links">
    <a href="tel:+919532367620" className="contact-link"><span className="contact-link__label">PHONE</span><strong>+91 95323 67620</strong><span aria-hidden="true">↗</span></a>
    <a href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link__label">LINKEDIN</span><strong>Connect professionally</strong><span aria-hidden="true">↗</span></a>
    <a href="https://github.com/vikramsinghpate" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link__label">GITHUB</span><strong>Explore my code</strong><span aria-hidden="true">↗</span></a>
   </div>
   <div className="contact-actions"><a href="/Vikram_Singh_Resume.pdf" download className="button button--light">Download resume <span aria-hidden="true">↓</span></a><span className="contact-location">⌖ Jaipur, India</span></div>
   <div className="contact-section__bottom"><span>© 2026 Vikram Singh</span></div>
  </div></footer>
 </>;
}
export default App;
