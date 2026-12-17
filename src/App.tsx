import { useEffect, useState } from 'react';
import { Navbar, type Theme } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkShowcase } from './components/WorkShowcase';
import { useScrollProgress } from './hooks/useScrollProgress';
import './styles/global.scss';
import './styles/app.scss';

const PROCESS = [
 { icon:'assignment', title:'User Story', heading:'Requirements & Flow Mapping', text:'I break down product requirements and acceptance criteria, then map user journeys, edge cases, validation states and responsive behaviour before design begins.' },
 { icon:'draw', title:'Figma Design', heading:'Wireframes, Prototypes & Mockups', text:'I shape the experience through wireframes, clickable prototypes and high-fidelity mockups, using reusable component variants and design tokens.' },
 { icon:'code', title:'UI Code', heading:'Semantic, Accessible Components', text:'I translate designs into semantic HTML, modular SCSS and accessible UI components across Salesforce LWC, Angular and React.' },
];
const SKILLS = [
 { icon:'design_services', title:'UI/UX Design & Prototyping', skills:['Figma — wireframes & prototypes','High-fidelity design mockups','Component variants & design systems','Information architecture','Responsive layout grids'] },
 { icon:'web', title:'Core UI & Styling', skills:['HTML5','CSS3 / SCSS (Sass)','JavaScript (ES6+)','SLDS design tokens','Cross-browser compatibility'] },
 { icon:'accessibility_new', title:'Accessibility & Quality', skills:['WCAG 2.1 / 2.2 practices','Semantic HTML','Keyboard navigation & focus flow','Screen-reader landmarks','Jest layout validation'] },
 { icon:'terminal', title:'Frameworks & Workflow', skills:['Salesforce LWC & OmniStudio','Angular','React.js — UI views & JSX','REST API UI integration','Git & GitHub'] },
];
export function App() {
 const [theme,setTheme]=useState<Theme>('light');
 const {progress,activeSection}=useScrollProgress();
 useEffect(()=>{document.documentElement.setAttribute('data-theme',theme);},[theme]);
 return <>
  <a href="#main-content" className="skip-link">Skip to main content</a>
  <Navbar theme={theme} onThemeChange={setTheme} progress={progress} activeSection={activeSection}/>
  <main id="main-content">
   <Hero/>
   <WorkShowcase/>
   <section id="process" className="section process-section" aria-labelledby="process-title"><div className="container">
    <div className="section-heading"><p className="eyebrow-label">HOW I WORK</p><h2 id="process-title" className="section-title">From user story to production UI.</h2><p className="section-intro">A practical design-to-development workflow that keeps the original user need intact at every step.</p></div>
    <ol className="process-flow">{PROCESS.map((item,index)=><li className="process-step" key={item.title}><div className="process-step__visual"><span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span><span className="process-step__number">0{index+1}</span></div><div className="process-step__copy"><span className="process-step__label">{item.title}</span><h3>{item.heading}</h3><p>{item.text}</p></div>{index<PROCESS.length-1&&<span className="process-step__connector material-symbols-outlined" aria-hidden="true">arrow_forward</span>}</li>)}</ol>
   </div></section>
   <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="container">
    <div className="section-heading"><p className="eyebrow-label">CORE STACK &amp; DESIGN TOOLS</p><h2 id="skills-title" className="section-title">The tools behind the work.</h2><p className="section-intro">A hybrid skill set across experience design, frontend implementation, accessibility and modern UI workflows.</p></div>
    <div className="skills-grid">{SKILLS.map(group=><article className="skill-card" key={group.title}><div className="skill-card__heading"><span className="material-symbols-outlined" aria-hidden="true">{group.icon}</span><h3>{group.title}</h3></div><ul>{group.skills.map(skill=><li key={skill}>{skill}</li>)}</ul></article>)}</div>
   </div></section>
   <section id="experience" className="section experience-section" aria-labelledby="experience-title"><div className="container">
    <div className="section-heading"><p className="eyebrow-label">CAREER &amp; EDUCATION</p><h2 id="experience-title" className="section-title">Experience that bridges design and code.</h2><p className="section-intro">Across government platforms and education SaaS, I have worked from early user flows and prototypes through to production frontend delivery.</p></div>
    <div className="experience-list">
     <article className="experience-item"><div className="experience-item__role"><p className="experience-item__period">DEC 2021 — SEP 2026</p><h3>MTX Group</h3><p>Senior Consultant — UI/UX Designer &amp; Frontend Engineer</p><span>Jaipur, India</span></div><div className="experience-item__body"><p>At MTX, I worked across public-sector portals, combining Figma design and frontend engineering to turn complex service requirements into usable digital experiences.</p><ul className="experience-item__details"><li><strong>Figma design &amp; Salesforce LWC:</strong> Created wireframes, interactive prototypes and UI mockups, then built 30+ reusable LWC components across VT TVRS, MA DESE, MO PRO, NYC MyCity Child Care and NYC DCAS.</li><li><strong>Angular modernisation:</strong> Designed multi-step workflows and screen mockups, then modernised IN SOS InBiz using Angular, semantic HTML5/SCSS, ES6+ and REST API UI integration. Work contributed to up to 50% faster initial rendering and up to 60% shorter screen delivery cycles.</li><li><strong>Accessibility &amp; quality:</strong> Applied WCAG 2.1/2.2 practices including semantic structure, keyboard focus management, screen-reader landmarks and cross-browser stability.</li></ul></div></article>
     <article className="experience-item"><div className="experience-item__role"><p className="experience-item__period">MAR 2020 — NOV 2021</p><h3>Arcadix Infotech Pvt. Ltd.</h3><p>Senior Web Developer</p><span>Bengaluru, India</span></div><div className="experience-item__body"><p>At Arcadix, I helped shape and build responsive product interfaces for Lernlupe, an education SaaS platform serving European markets.</p><ul className="experience-item__details"><li><strong>Figma to React UI:</strong> Created wireframes, interactive prototypes and UI mockups, then translated them into responsive HTML5/SCSS layouts and reusable React.js components.</li><li><strong>Responsive quality:</strong> Developed shared layout patterns and used Jest layout checks alongside cross-breakpoint and cross-browser verification.</li></ul></div></article>
    </div>
   </div></section>
   <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container">
    <div className="section-heading"><p className="eyebrow-label">ABOUT</p><h2 id="about-title" className="section-title">Bridging UI/UX design &amp; frontend engineering.</h2></div>
    <div className="about-copy"><p>Great interfaces can lose their value when design intent gets lost between static mockups and application logic. My strength lies in owning that bridge—turning product requirements into clear user flows, Figma wireframes, interactive prototypes and high-fidelity mockups, then building them into semantic HTML, disciplined SCSS and accessible UI components.</p><p>With strong foundations in layout architecture, WCAG 2.1/2.2 accessibility and cross-browser precision, I focus on presentation layers that integrate smoothly with REST APIs and remain consistent, responsive and maintainable at enterprise scale.</p></div>
    <div className="about-principles"><div><span className="material-symbols-outlined" aria-hidden="true">account_tree</span><strong>Clear user journeys</strong></div><div><span className="material-symbols-outlined" aria-hidden="true">layers</span><strong>Consistent design systems</strong></div><div><span className="material-symbols-outlined" aria-hidden="true">accessibility_new</span><strong>Accessible interfaces</strong></div></div>
   </div></section>
   <section id="education" className="section education-section" aria-labelledby="education-title"><div className="container education-inner"><div><p className="eyebrow-label">EDUCATION</p><h2 id="education-title" className="section-title">A foundation in technology.</h2></div><article className="education-card"><span className="education-card__degree">Master of Computer Applications (MCA)</span><strong>National Institute of Technology (NIT), Warangal</strong><span>2014—2017</span></article></div></section>
  </main>
  <footer id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container contact-section__inner">
   <p className="eyebrow-label">CONTACT</p><h2 id="contact-title">Let’s build something<br/>meaningful.</h2><p className="contact-section__intro">Jaipur, Rajasthan, India · Open to Hybrid UI/UX Design, Frontend Engineering &amp; Design Systems roles.</p>
   <a href="mailto:vikrampatel1506@gmail.com" className="contact-section__email"><span className="material-symbols-outlined" aria-hidden="true">mail</span>vikrampatel1506@gmail.com</a>
   <div className="contact-links">
    <a href="tel:+919532367620" className="contact-link"><span className="material-symbols-outlined" aria-hidden="true">call</span><span className="contact-link__label">PHONE</span><strong>+91 95323 67620</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
    <a href="https://www.linkedin.com/in/vikram-singh-patel/" target="_blank" rel="noreferrer" className="contact-link"><span className="material-symbols-outlined" aria-hidden="true">work</span><span className="contact-link__label">LINKEDIN</span><strong>Connect professionally</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
    <a href="https://github.com/vikramsinghpate" target="_blank" rel="noreferrer" className="contact-link"><span className="material-symbols-outlined" aria-hidden="true">code</span><span className="contact-link__label">GITHUB</span><strong>Explore my code</strong><span className="material-symbols-outlined contact-link__arrow" aria-hidden="true">arrow_outward</span></a>
   </div>
   <div className="contact-actions"><a href="/Vikram_Singh_Resume.pdf" download className="button button--light">Download resume <span className="material-symbols-outlined" aria-hidden="true">download</span></a></div>
   <div className="contact-section__bottom"><span>© 2026 Vikram Singh</span></div>
  </div></footer>
 </>;
}
export default App;
