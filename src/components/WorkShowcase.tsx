import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS, type CaseStudy } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import '../styles/components/WorkShowcase.scss';

export function WorkShowcase() {
 const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
 const [activeIndex, setActiveIndex] = useState(0);
 const sectionRef = useRef<HTMLElement>(null);
 const viewportRef = useRef<HTMLDivElement>(null);
 const trackRef = useRef<HTMLDivElement>(null);
 const dialogRef = useRef<HTMLDialogElement>(null);
 const triggerRef = useRef<HTMLButtonElement | null>(null);
 const travelRef = useRef(0);
 const sectionTopRef = useRef(0);

 useEffect(() => {
  const measure = () => {
   const section = sectionRef.current;
   const viewport = viewportRef.current;
   const track = trackRef.current;
   if (!section || !viewport || !track) return;
   travelRef.current = Math.max(0, track.scrollWidth - viewport.clientWidth);
   sectionTopRef.current = section.getBoundingClientRect().top + window.scrollY;
   section.style.setProperty('--carousel-travel', `${travelRef.current}px`);
   section.style.height = `${window.innerHeight + travelRef.current}px`;
  };
  let frame = 0;
  const update = () => {
   cancelAnimationFrame(frame);
   frame = requestAnimationFrame(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const range = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, (window.scrollY - sectionTopRef.current) / range));
    track.style.transform = `translate3d(-${progress * travelRef.current}px, 0, 0)`;
    setActiveIndex(Math.min(PROJECTS.length - 1, Math.round(progress * (PROJECTS.length - 1))));
   });
  };
  measure();
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('resize', update);
  const observer = new ResizeObserver(() => { measure(); update(); });
  if (viewportRef.current) observer.observe(viewportRef.current);
  if (trackRef.current) observer.observe(trackRef.current);
  return () => {
   cancelAnimationFrame(frame);
   window.removeEventListener('scroll', update);
   window.removeEventListener('resize', measure);
   window.removeEventListener('resize', update);
   observer.disconnect();
   sectionRef.current?.style.removeProperty('height');
   sectionRef.current?.style.removeProperty('--carousel-travel');
   if (trackRef.current) trackRef.current.style.removeProperty('transform');
  };
 }, []);

 const goToProject = useCallback((index: number) => {
  const section = sectionRef.current;
  if (!section) return;
  const target = sectionTopRef.current + (Math.max(0, Math.min(PROJECTS.length - 1, index)) / Math.max(1, PROJECTS.length - 1)) * Math.max(0, section.offsetHeight - window.innerHeight);
  window.scrollTo({ top: target, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
 }, []);

 useEffect(() => { if (selectedProject && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal(); }, [selectedProject]);
 const closeDialog = () => { const dialog = dialogRef.current; if (dialog?.open) dialog.close(); else setSelectedProject(null); };
 const handleClose = () => { setSelectedProject(null); requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true })); };

 return <section ref={sectionRef} id="work" className="section work-section work-carousel" aria-labelledby="work-title">
  <div className="work-carousel__sticky">
   <div className="container work-carousel__container">
    <div className="section-heading"><p className="eyebrow-label">SELECTED PROJECTS</p><h2 id="work-title" className="section-title">Selected Work</h2><p className="section-intro">Enterprise public-sector portals and international SaaS products delivered through a consistent User Story → Figma Design → UI Code workflow.</p></div>
    <div className="work-carousel__viewport" ref={viewportRef}>
     <div className="work-carousel__track" ref={trackRef}>{PROJECTS.map((project, index) => <div className="work-carousel__slide" key={project.id}><ProjectCard project={project} index={index + 1} onSelect={trigger => { triggerRef.current = trigger; setSelectedProject(project); }} /></div>)}</div>
    </div>
    <div className="work-carousel__controls" aria-label="Project carousel controls">
     <span className="work-carousel__counter"><strong>{String(activeIndex + 1).padStart(2, '0')}</strong> / {String(PROJECTS.length).padStart(2, '0')}</span>
     <div className="work-carousel__arrows">
      <button type="button" onClick={() => goToProject(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous project"><span className="material-symbols-outlined" aria-hidden="true">arrow_back</span></button>
      <button type="button" onClick={() => goToProject(activeIndex + 1)} disabled={activeIndex === PROJECTS.length - 1} aria-label="Next project"><span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span></button>
     </div>
    </div>
   </div>
  </div>
  <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onClose={handleClose} onClick={event => { if (event.target === dialogRef.current) closeDialog(); }}>
   {selectedProject && <div className="project-dialog__content">
    <div className="project-dialog__top"><span>{selectedProject.category}</span><button type="button" className="project-dialog__close" onClick={closeDialog} aria-label="Close project details"><span className="material-symbols-outlined" aria-hidden="true">close</span></button></div>
    <h2 id="project-dialog-title">{selectedProject.title}</h2><p className="project-dialog__summary">{selectedProject.summary}</p>
    <div className="project-dialog__grid"><section><h3>What was the work about?</h3><p>{selectedProject.context}</p></section><section><h3>Where did I contribute to the design?</h3><p>{selectedProject.design}</p></section><section><h3>How did I help bring it to life?</h3><p>{selectedProject.development}</p></section><section><h3>What did the work support?</h3><p>{selectedProject.outcome}</p></section></div>
    <div className="project-dialog__stack"><span>TOOLS I WORKED WITH</span><p>{selectedProject.stack.join(' · ')}</p></div>
   </div>}
  </dialog>
 </section>;
}