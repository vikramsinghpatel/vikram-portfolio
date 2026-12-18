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
 { icon:'accessibility_new', title:'Accessibility & Quality', skills:['WCAG 2.1 / 2.2 Practices','Semantic HTML','Keyboard Navigation & Focus Flow','Screen Reader Landmarks'] },
 { icon:'terminal', title:'Frameworks & Workflow', skills:['Salesforce LWC & OmniStudio','Angular','React.js (UI Views & JSX)','UI Events & Interaction States','Git / GitHub'] },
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
    <div className="section-heading reveal-on-scroll"><p className="eyebrow-label">MY WORKFLOW</p><h2 id="process-title" className="section-title">From User Story to Production-Ready UI</h2><p className="section-intro">I own the UI delivery lifecycle: understanding requirements, shaping the design, establishing reusable foundations, implementing responsive and accessible interfaces, then validating the UI before handover.</p></div>
    <div className="process-flow">
     <article className="process-step reveal-on-scroll"><span className="process-step__number">01</span><span className="material-symbols-outlined process-step__icon" aria-hidden="true">account_tree</span><p className="eyebrow-label">DISCOVER</p><h3>Understand Requirements</h3><p>Review user stories, functional requirements and existing product patterns to understand user journeys, content needs and interface behaviour.</p></article>
     <article className="process-step reveal-on-scroll"><span className="process-step__number">02</span><span className="material-symbols-outlined process-step__icon" aria-hidden="true">draw</span><p className="eyebrow-label">DESIGN</p><h3>Figma Flows &amp; Prototypes</h3><p>Analyse mockups and style guides, then create user flows, wireframes, high-fidelity UI designs and interactive prototypes for functional-team review and approval.</p></article>
     <article className="process-step reveal-on-scroll"><span className="process-step__number">03</span><span className="material-symbols-outlined process-step__icon" aria-hidden="true">widgets</span><p className="eyebrow-label">SYSTEMISE &amp; IMPLEMENT</p><h3>Design Systems &amp; Responsive UI</h3><p>Set up project structure, align design tokens and styles, then build reusable themes, layouts and semantic frontend components. Implement responsive behaviour and accessibility into each component from day one.</p></article>
     <article className="process-step reveal-on-scroll"><span className="process-step__number">04</span><span className="material-symbols-outlined process-step__icon" aria-hidden="true">fact_check</span><p className="eyebrow-label">VALIDATE</p><h3>Test &amp; Handover</h3><p>Run component-level unit tests and end-to-end system checks, verify responsive and accessibility behaviour, then hand over the validated UI layer for integration.</p></article>
    </div>
   </div></section>
   <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="container">
    <div className="section-heading reveal-on-scroll"><h2 id="skills-title" className="section-title">Core Stack &amp; Design Tools</h2></div>
    <div className="skills-grid">{SKILLS.map(group=><article className="skill-card reveal-on-scroll" key={group.title}><div className="skill-card__heading"><span className="material-symbols-outlined" aria-hidden="true">{group.icon}</span><h3>{group.title}</h3></div><ul>{group.skills.map(skill=><li key={skill}>{skill}</li>)}</ul></article>)}</div>
   </div></section>
   <section id="accessibility" className="section accessibility-section" aria-labelledby="accessibility-title"><div className="container">
    <div className="section-heading reveal-on-scroll"><p className="eyebrow-label">BUILT FOR EVERYONE</p><h2 id="accessibility-title" className="section-title">Accessibility by Design</h2><p className="section-intro">Accessibility is part of how I design and build interfaces—not a final-stage check. These are the key practices I apply throughout UI implementation and validation.</p></div>
    <div className="accessibility-grid">
     <article className="accessibility-card reveal-on-scroll"><div className="accessibility-card__heading"><span className="material-symbols-outlined" aria-hidden="true">code</span><h3>Semantic HTML &amp; Content</h3></div><ul><li>Semantic elements and clear heading hierarchy</li><li>Meaningful link names; announce when links open in a new tab</li><li>Useful image alt text, form labels and structured tables</li><li>Captions for tables and figures where appropriate</li></ul></article>
     <article className="accessibility-card reveal-on-scroll"><div className="accessibility-card__heading"><span className="material-symbols-outlined" aria-hidden="true">keyboard</span><h3>Keyboard Accessibility</h3></div><ul><li>Logical tab order without duplicate stops</li><li>Keyboard access to interactive elements</li><li>Visible focus indicators</li><li>Skip link to main content</li></ul></article>
     <article className="accessibility-card reveal-on-scroll"><div className="accessibility-card__heading"><span className="material-symbols-outlined" aria-hidden="true">web_asset</span><h3>Accessible Components</h3></div><ul><li>Accessible names, roles and states</li><li>Move focus into dialogs and keep it within the modal</li><li>Support Escape to close dismissible dialogs</li><li>Return focus to the trigger when the dialog closes</li></ul></article>
     <article className="accessibility-card reveal-on-scroll"><div className="accessibility-card__heading"><span className="material-symbols-outlined" aria-hidden="true">contrast</span><h3>Visual Accessibility</h3></div><ul><li>Check text and interface colour contrast</li><li>Maintain readable typography and clear hierarchy</li><li>Do not rely on colour alone to convey meaning</li></ul></article>
     <article className="accessibility-card reveal-on-scroll"><div className="accessibility-card__heading"><span className="material-symbols-outlined" aria-hidden="true">record_voice_over</span><h3>Screen Reader Support</h3></div><ul><li>Test with system screen readers and macOS VoiceOver</li><li>Check landmarks, headings and reading order</li><li>Verify meaningful names and interaction feedback</li></ul></article>
     <article className="accessibility-card reveal-on-scroll"><div className="accessibility-card__heading"><span className="material-symbols-outlined" aria-hidden="true">fact_check</span><h3>Testing &amp; Validation</h3></div><ul><li>Manual keyboard navigation checks</li><li>Chrome DevTools Lighthouse accessibility audits</li><li>Responsive and cross-browser validation</li><li>Audio/video accessibility checks when media is present</li></ul></article>
    </div>
   </div></section>
   <section id="experience" className="section experience-section" aria-labelledby="experience-title"><div className="container">
    <div className="section-heading reveal-on-scroll"><h2 id="experience-title" className="section-title">Career &amp; Education</h2></div>
    <div className="experience-list">
     <article className="experience-item reveal-on-scroll"><div className="experience-item__role"><p className="experience-item__period">DEC 2021 — SEP 2026</p><h3>Senior Consultant – UI/UX Designer &amp; Frontend Engineer</h3><p>MTX Group</p><span>Jaipur, India</span></div><div className="experience-item__body"><ul className="experience-item__details"><li><strong>Figma Design &amp; Salesforce LWC Portals:</strong> Created wireframes, interactive prototypes and UI mockups in Figma and built 30+ reusable LWC components across <strong>VT TVRS, MA DESE, MO PRO, NYC MyCity Child Care and NYC DCAS</strong> (1M+ public users).</li><li><strong>Workflow Prototyping &amp; Angular Modernization:</strong> Designed multi-step workflows and screen mockups in Figma and modernized <strong>IN SOS InBiz</strong> using Angular, semantic HTML5/SCSS and ES6+—cutting screen build cycles by up to 60% and boosting initial rendering speed by up to 50%.</li><li><strong>WCAG 2.1 / 2.2 Accessibility:</strong> Applied semantic HTML, keyboard focus management, screen-reader landmarks and cross-browser stability across releases.</li></ul></div></article>
     <article className="experience-item reveal-on-scroll"><div className="experience-item__role"><p className="experience-item__period">MAR 2020 — NOV 2021</p><h3>Senior Web Developer</h3><p>Arcadix Infotech Pvt. Ltd.</p><span>Bengaluru, India</span></div><div className="experience-item__body"><ul className="experience-item__details"><li><strong>Figma Prototypes &amp; React UI Execution:</strong> Designed wireframes, interactive prototypes, and UI mockups in Figma, translating them into responsive HTML5/SCSS layouts and reusable React.js components while ensuring cross-browser and cross-breakpoint consistency for the <strong>Lernlupe</strong> EdTech SaaS platform across European markets.</li></ul></div></article>
    </div>
    <div className="education-inline reveal-on-scroll"><p className="eyebrow-label">EDUCATION</p><article className="education-card"><span className="education-card__degree">Master of Computer Applications (MCA)</span><strong>National Institute of Technology (NIT), Warangal</strong><span>2014 — 2017</span></article></div>
   </div></section>
   <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container about-inner">
    <div className="section-heading reveal-on-scroll"><p className="eyebrow-label">MY APPROACH</p><h2 id="about-title" className="section-title">Bridging UI/UX Design &amp; Frontend Engineering</h2></div>
    <div className="about-copy reveal-on-scroll"><p>I take ownership of the UI delivery lifecycle—from understanding functional user stories and shaping them into Figma wireframes, prototypes and approved mockups, to building the production-ready presentation layer across Salesforce LWC, Angular and React.</p><p>Before implementation, I study the full design language, establish project structure and reusable design-system foundations, then build responsive and accessible components from day one. I validate the UI through unit and system testing before handing it over to integration teams. I have also helped establish reusable Salesforce LWC design-system foundations adopted across client projects and internal products.</p></div>
   </div></section>
  </main>
  <footer id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container contact-section__inner">
   <p className="eyebrow-label reveal-on-scroll">CONTACT</p><h2 id="contact-title" className="reveal-on-scroll">Let’s build something<br/>meaningful.</h2><p className="contact-section__intro reveal-on-scroll">Jaipur, Rajasthan, India · Senior UI/UX Designer &amp; Frontend Engineer · Open to Hybrid UI/UX Design, Frontend Engineering &amp; Design Systems roles.</p>
   <a href="mailto:vikrampatel1506@gmail.com" className="contact-section__email reveal-on-scroll">vikrampatel1506@gmail.com</a>
   <div className="contact-links">
    <a href="tel:+919532367620" className="contact-link"><span className="contact-link__label">PHONE</span><strong>+91 95323 67620</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
    <a href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link__label">LINKEDIN</span><strong>LinkedIn</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
    <a href="https://github.com/vikramsinghpatel" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link__label">GITHUB</span><strong>GitHub</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
   </div>
   <div className="contact-actions"><a href="/Vikram_Singh_Resume.pdf" download className="button button--light">Download resume <span className="material-symbols-outlined" aria-hidden="true">download</span></a></div>
   <div className="contact-section__bottom"><span>© 2026 Vikram Singh</span></div>
  </div></footer>
 </>;
}
export default App;
