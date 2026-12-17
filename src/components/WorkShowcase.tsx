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
         <div className="device-browser" aria-label="Chrome browser preview">
          <div className="device-browser__tabbar" aria-hidden="true">
           <div className="device-browser__tab"><span className="device-browser__tab-icon">●</span><span className="device-browser__tab-title">Website preview</span><span className="device-browser__tab-close">×</span></div>
           <span className="device-browser__new-tab">+</span>
           <span className="device-browser__window-controls">−　□　×</span>
          </div>
          <div className="device-browser__toolbar" aria-hidden="true">
           <div className="device-browser__navigation">
            <svg viewBox="0 0 24 24"><path d="M14.5 5 7.5 12l7 7" /></svg>
            <svg viewBox="0 0 24 24"><path d="m9.5 5 7 7-7 7" /></svg>
            <svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0 1 4M20 4v7h-7" /></svg>
           </div>
           <div className="device-browser__address">
            <svg className="device-browser__site-icon" viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.2c0 4.7 3.2 8.1 7.5 9.8 4.3-1.7 7.5-5.1 7.5-9.8V6L12 3Z" /><path d="m9 12 2 2 4-4" /></svg>
            <span>Website preview</span>
            <svg className="device-browser__bookmark" viewBox="0 0 24 24"><path d="M6 4.5h12v16l-6-4-6 4z" /></svg>
           </div>
           <span className="device-browser__profile">V</span>
           <svg className="device-browser__more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg>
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
            <svg className="device-phone-status__cellular" viewBox="0 0 16 12"><path d="M1 11V8.5h2V11zM5 11V6h2v5zM9 11V3.5h2V11zM13 11V1h2v10z" /></svg>
            <svg className="device-phone-status__wifi" viewBox="0 0 16 12"><path d="M1.2 3.8a10.8 10.8 0 0 1 13.6 0M3.7 6.4a7 7 0 0 1 8.6 0M6.2 8.8a3.2 3.2 0 0 1 3.6 0" /><circle cx="8" cy="10.5" r="1" /></svg>
            <span className="device-phone-status__battery"><i /></span>
           </span>
         </div>
         <div className="device-phone-browser__toolbar" aria-hidden="true">
          <span className="device-phone-browser__lock"><svg viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.2c0 4.7 3.2 8.1 7.5 9.8 4.3-1.7 7.5-5.1 7.5-9.8V6L12 3Z" /><path d="m9 12 2 2 4-4" /></svg></span>
          <span className="device-phone-browser__address">Website preview</span>
          <span className="device-phone-browser__menu"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg></span>
         </div>
         <div className="device-phone-browser__viewport">
          <img src={selectedProject.screenshots.mobile} alt={`${selectedProject.title} mobile website preview`} loading="lazy" decoding="async" />
         </div>
         <div className="device-phone-browser__bottom" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M14.5 5 7.5 12l7 7" /></svg>
          <svg className="device-phone-browser__forward" viewBox="0 0 24 24"><path d="m9.5 5 7 7-7 7" /></svg>
          <svg viewBox="0 0 24 24"><path d="M12 16V4m-4 4 4-4 4 4M5 14v5h14v-5" /></svg>
          <svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2" /><path d="M9 8h6" /></svg>
          <svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg>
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
