import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkShowcase } from './components/WorkShowcase';
import { useScrollProgress } from './hooks/useScrollProgress';
import './styles/global.scss';
import './styles/app.scss';

const SKILLS = [
 { icon:'design_services', title:'UI/UX Design & Prototyping', skills:['Figma (Wireframes & Prototypes)','High-Fidelity Design Mockups','Component Variants & Design Systems','Information Architecture','Responsive Layout Grids'] },
 { icon:'web', title:'Core UI & Styling', skills:['HTML5','CSS3 / SCSS (Sass)','JavaScript (ES6+)','SLDS Design Tokens','Cross-Browser Compatibility'] },
 { icon:'accessibility_new', title:'Accessibility & Quality', skills:['WCAG 2.1 / 2.2 Practices','Semantic HTML','Keyboard Navigation & Focus Flow','Screen Reader Landmarks','Jest Layout Validation'] },
 { icon:'terminal', title:'Frameworks & Workflow', skills:['Salesforce LWC & OmniStudio','Angular','React.js (UI Views & JSX)','REST API UI Integration','Git / GitHub'] },
];
export function App() {
 const [theme,setTheme]=useState<Theme>('light');
 const {progress,activeSection}=useScrollProgress();
 useEffect(()=>{document.documentElement.setAttribute('data-theme',theme);},[theme]);
 useEffect(()=>{
  const targets=document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
  if(!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('is-visible'));return;}
  document.documentElement.classList.add('motion-ready');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'});
  targets.forEach(el=>observer.observe(el));
  return()=>{observer.disconnect();document.documentElement.classList.remove('motion-ready');};
 },[]);
 return <>
  <a href="#main-content" className="skip-link">Skip to main content</a>
  <Navbar theme={theme} onThemeChange={setTheme} progress={progress} activeSection={activeSection}/>
  <main id="main-content">
   <Hero/>
   <WorkShowcase/>
   <section id="process" className="section process-section" aria-labelledby="process-title"><div className="container">
    <div className="section-heading reveal-on-scroll"><p className="eyebrow-label">USER STORY → FIGMA DESIGN → UI CODE</p><h2 id="process-title" className="section-title">From requirements to refined interfaces.</h2><p className="section-intro">A repeatable hybrid workflow—turning product requirements into Figma wireframes, interactive prototypes and design mockups, then building accessible UI across Salesforce LWC, Angular and React.</p></div>
    <div className="process-flow">
     <article className="process-step reveal-on-scroll"><span className="process-step__number">01</span><span className="material-symbols-outlined process-step__icon" aria-hidden="true">account_tree</span><p className="eyebrow-label">USER STORY</p><h3>Requirements &amp; Flow Mapping</h3><p>Break down product requirements and acceptance criteria—mapping user journeys, edge cases, validation states and responsive breakpoints upfront.</p></article>
     <article className="process-step reveal-on-scroll"><span className="process-step__number">02</span><span className="material-symbols-outlined process-step__icon" aria-hidden="true">draw</span><p className="eyebrow-label">DESIGN</p><h3>Wireframes, Prototypes &amp; Mockups</h3><p>Design wireframes, clickable prototypes and high-fidelity UI mockups in Figma with reusable component variants and SLDS or custom tokens.</p></article>
     <article className="process-step reveal-on-scroll"><span className="process-step__number">03</span><span className="material-symbols-outlined process-step__icon" aria-hidden="true">code</span><p className="eyebrow-label">UI CODE</p><h3>Semantic, Accessible Components</h3><p>Translate Figma designs into semantic HTML5, modular SCSS and accessible UI components across Salesforce LWC, Angular or React.</p></article>
    </div>
   </div></section>
   <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="container">
    <div className="section-heading reveal-on-scroll"><p className="eyebrow-label">CORE STACK &amp; DESIGN TOOLS</p><h2 id="skills-title" className="section-title">The tools behind the work.</h2></div>
    <div className="skills-grid">{SKILLS.map(group=><article className="skill-card reveal-on-scroll" key={group.title}><div className="skill-card__heading"><span className="material-symbols-outlined" aria-hidden="true">{group.icon}</span><h3>{group.title}</h3></div><ul>{group.skills.map(skill=><li key={skill}>{skill}</li>)}</ul></article>)}</div>
   </div></section>
   <section id="experience" className="section experience-section" aria-labelledby="experience-title"><div className="container">
    <div className="section-heading reveal-on-scroll"><p className="eyebrow-label">CAREER &amp; EDUCATION</p><h2 id="experience-title" className="section-title">Experience that bridges design and code.</h2></div>
    <div className="experience-list">
     <article className="experience-item reveal-on-scroll"><div className="experience-item__role"><p className="experience-item__period">DEC 2021 — SEP 2026</p><h3>Senior Consultant – UI/UX Designer &amp; Frontend Engineer</h3><p>MTX Group</p><span>Jaipur, India</span></div><div className="experience-item__body"><ul className="experience-item__details"><li><strong>Figma Design &amp; Salesforce LWC Portals:</strong> Created wireframes, interactive prototypes and UI mockups in Figma and built 30+ reusable LWC components across <strong>VT TVRS, MA DESE, MO PRO, NYC MyCity Child Care and NYC DCAS</strong> (100,000+ public users).</li><li><strong>Workflow Prototyping &amp; Angular Modernization:</strong> Designed multi-step workflows and screen mockups in Figma and modernized <strong>IN SOS InBiz</strong> using Angular, semantic HTML5/SCSS, ES6+ and REST API UI integration—cutting screen build cycles by up to 60% and boosting initial rendering speed by up to 50%.</li><li><strong>WCAG 2.1 / 2.2 Accessibility:</strong> Applied semantic HTML, keyboard focus management, screen-reader landmarks and cross-browser stability across releases.</li></ul></div></article>
     <article className="experience-item reveal-on-scroll"><div className="experience-item__role"><p className="experience-item__period">MAR 2020 — NOV 2021</p><h3>Senior Web Developer</h3><p>Arcadix Infotech Pvt. Ltd.</p><span>Bengaluru, India</span></div><div className="experience-item__body"><ul className="experience-item__details"><li><strong>Figma Prototypes &amp; React UI Execution:</strong> Created wireframes, interactive prototypes and UI mockups in Figma and translated them into responsive HTML5/SCSS layouts, reusable React.js components and Jest layout checks for the <strong>Lernlupe</strong> EdTech SaaS platform across European markets.</li></ul></div></article>
    </div>
    <div className="education-inline reveal-on-scroll"><p className="eyebrow-label">EDUCATION</p><article className="education-card"><span className="education-card__degree">Master of Computer Applications (MCA)</span><strong>National Institute of Technology (NIT), Warangal</strong><span>2014 — 2017</span></article></div>
   </div></section>
   <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container about-inner">
    <div className="section-heading reveal-on-scroll"><p className="eyebrow-label">DESIGN × ENGINEERING</p><h2 id="about-title" className="section-title">Bridging UI/UX Design &amp; Frontend Engineering.</h2></div>
    <div className="about-copy reveal-on-scroll"><p>Great interfaces fail when design intent gets lost between static mockups and application logic. My strength lies in owning that full bridge—turning product requirements into Figma wireframes, interactive prototypes and high-fidelity UI mockups, then building them into semantic HTML, disciplined SCSS and accessible UI components across Salesforce LWC, Angular or React.</p><p>With strong foundations in layout architecture, WCAG 2.1 / 2.2 accessibility and cross-browser precision, I deliver cohesive presentation layers that integrate smoothly with REST APIs and stay maintainable at enterprise scale.</p></div>
   </div></section>
  </main>
  <footer id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container contact-section__inner">
   <p className="eyebrow-label reveal-on-scroll">CONTACT</p><h2 id="contact-title" className="reveal-on-scroll">Let’s build something<br/>meaningful.</h2><p className="contact-section__intro reveal-on-scroll">Jaipur, Rajasthan, India · Senior UI/UX Designer &amp; Frontend Engineer · Open to Hybrid UI/UX Design, Frontend Engineering &amp; Design Systems roles.</p>
   <a href="mailto:vikrampatel1506@gmail.com" className="contact-section__email reveal-on-scroll">vikrampatel1506@gmail.com</a>
   <div className="contact-links">
    <a href="tel:+919532367620" className="contact-link"><span className="contact-link__label">PHONE</span><strong>+91 95323 67620</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
    <a href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link__label">LINKEDIN</span><strong>LinkedIn</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
    <a href="https://github.com/vikramsinghpate" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link__label">GITHUB</span><strong>GitHub</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
   </div>
   <div className="contact-actions"><a href="/Vikram_Singh_Resume.pdf" download className="button button--light">Download resume <span className="material-symbols-outlined" aria-hidden="true">download</span></a></div>
   <div className="contact-section__bottom"><span>© 2026 Vikram Singh</span></div>
  </div></footer>
 </>;
}
export default App;
