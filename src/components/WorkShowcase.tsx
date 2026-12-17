import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type CaseStudy } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import '../styles/components/WorkShowcase.scss';

export function WorkShowcase() {
 const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
 const dialogRef = useRef<HTMLDialogElement>(null);
 const triggerRef = useRef<HTMLButtonElement | null>(null);

 useEffect(() => {
  if (selectedProject && dialogRef.current && !dialogRef.current.open) {
   dialogRef.current.showModal();
  }
 }, [selectedProject]);

 const closeDialog = () => {
  if (dialogRef.current?.open) dialogRef.current.close();
  else setSelectedProject(null);
 };

 const handleClose = () => {
  setSelectedProject(null);
  requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
 };

 return <section id="work" className="section work-section" aria-labelledby="work-title">
  <div className="container work-section__container">
   <div className="section-heading">
    <h2 id="work-title" className="section-title">Selected Work</h2>
    <p className="section-intro">Enterprise public-sector portals and international SaaS products delivered through a consistent User Story → Figma Design → UI Code workflow.</p>
   </div>

   <div className="work-project-grid">
    {PROJECTS.map((project, index) => <ProjectCard
     key={project.id}
     project={project}
     index={index + 1}
     onSelect={trigger => {
      triggerRef.current = trigger;
      setSelectedProject(project);
     }}
    />)}
   </div>
  </div>

  <dialog
   ref={dialogRef}
   className="project-dialog"
   aria-labelledby="project-dialog-title"
   onClose={handleClose}
   onClick={event => {
    if (event.target === dialogRef.current) closeDialog();
   }}
  >
   {selectedProject && <div className="project-dialog__content">
    <div className="project-dialog__top">
     <span>{selectedProject.category}</span>
     <button type="button" className="project-dialog__close" onClick={closeDialog} aria-label="Close project details">
      <span className="material-symbols-outlined" aria-hidden="true">close</span>
     </button>
    </div>
    <h2 id="project-dialog-title">{selectedProject.title}</h2>
    <p className="project-dialog__summary">{selectedProject.summary}</p>
    {selectedProject.screenshots && <div className="project-dialog__devices" aria-label={`${selectedProject.title} responsive website previews`}>
     <figure className="project-dialog__device project-dialog__device--laptop">
      <figcaption>Desktop</figcaption>
      <div className="device-laptop">
       <div className="device-laptop__display">
        <div className="device-laptop__screen">
         <div className="device-browser" aria-label="Desktop browser preview">
          <div className="device-browser__toolbar" aria-hidden="true">
           <div className="device-browser__traffic-lights"><span /><span /><span /></div>
           <div className="device-browser__navigation">
            <span className="device-browser__arrow">‹</span>
            <span className="device-browser__arrow device-browser__arrow--forward">›</span>
            <span className="device-browser__reload">↻</span>
           </div>
           <div className="device-browser__address">
            <span className="device-browser__lock">▣</span>
            <span>Website preview</span>
           </div>
           <span className="device-browser__menu">⋯</span>
          </div>
          <div className="device-browser__viewport">
           <img src={selectedProject.screenshots.desktop} alt={`${selectedProject.title} desktop website preview`} loading="lazy" decoding="async" />
          </div>
         </div>
        </div>
       </div>
       <div className="device-laptop__base"><span className="device-laptop__trackpad" /></div>
      </div>
     </figure>
     <figure className="project-dialog__device project-dialog__device--phone">
      <figcaption>Mobile</figcaption>
      <div className="device-phone">
       <div className="device-phone__screen">
        <div className="device-phone-browser" aria-label="Mobile browser preview">
         <div className="device-phone-status" aria-label="Phone status bar">
          <span className="device-phone-status__time">9:41</span>
          <span className="device-phone-status__indicators" aria-hidden="true">
           <span className="device-phone-status__signal"><i /><i /><i /><i /></span>
           <span className="device-phone-status__wifi">◔</span>
           <span className="device-phone-status__battery"><i /></span>
          </span>
         </div>
         <div className="device-phone-browser__toolbar" aria-hidden="true">
          <span className="device-phone-browser__lock">▣</span>
          <span className="device-phone-browser__address">Website preview</span>
          <span className="device-phone-browser__menu">⋯</span>
         </div>
         <div className="device-phone-browser__viewport">
          <img src={selectedProject.screenshots.mobile} alt={`${selectedProject.title} mobile website preview`} loading="lazy" decoding="async" />
         </div>
         <div className="device-phone-browser__bottom" aria-hidden="true">
          <span className="device-phone-browser__back">‹</span>
          <span className="device-phone-browser__forward">›</span>
          <span className="device-phone-browser__share">+</span>
          <span className="device-phone-browser__tabs">▢</span>
          <span className="device-phone-browser__more">•••</span>
         </div>
         <div className="device-phone-home"><span /></div>
        </div>
       </div>
      </div>
     </figure>
    </div>}
    <div className="project-dialog__grid">
     <section><h3>What was the work about?</h3><p>{selectedProject.context}</p></section>
     <section><h3>Where did I contribute to the design?</h3><p>{selectedProject.design}</p></section>
     <section><h3>How did I help bring it to life?</h3><p>{selectedProject.development}</p></section>
     <section><h3>What did the work support?</h3><p>{selectedProject.outcome}</p></section>
    </div>
    <div className="project-dialog__stack">
     <span>TOOLS I WORKED WITH</span>
     <p>{selectedProject.stack.join(' · ')}</p>
    </div>
   </div>}
  </dialog>
 </section>;
}
