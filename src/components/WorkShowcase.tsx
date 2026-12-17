import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type CaseStudy } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import '../styles/components/WorkShowcase.scss';
export function WorkShowcase() {
 const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
 const dialogRef = useRef<HTMLDialogElement>(null);
 const triggerRef = useRef<HTMLButtonElement | null>(null);
 useEffect(() => { if (selectedProject && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal(); }, [selectedProject]);
 const closeDialog = () => { const dialog = dialogRef.current; if (dialog?.open) dialog.close(); else setSelectedProject(null); };
 const handleClose = () => { setSelectedProject(null); requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true })); };
 return <section id="work" className="section work-section" aria-labelledby="work-title"><div className="container">
  <div className="section-heading"><p className="eyebrow-label">SELECTED WORK · 2020—2026</p><h2 id="work-title" className="section-title">Projects shaped by people and purpose.</h2><p className="section-intro">A selection of public-sector and SaaS projects where I contributed across user experience, interface design and frontend development.</p></div>
  <div className="work-grid">{PROJECTS.map((project, index) => <ProjectCard key={project.id} project={project} index={index + 1} onSelect={trigger => { triggerRef.current = trigger; setSelectedProject(project); }} />)}</div>
 </div>
 <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onClose={handleClose} onClick={event => { if (event.target === dialogRef.current) closeDialog(); }}>
  {selectedProject && <div className="project-dialog__content">
   <div className="project-dialog__top"><span>{selectedProject.category}</span><button type="button" className="project-dialog__close" onClick={closeDialog} aria-label="Close project details"><span aria-hidden="true">×</span></button></div>
   <h2 id="project-dialog-title">{selectedProject.title}</h2><p className="project-dialog__summary">{selectedProject.summary}</p>
   <div className="project-dialog__grid"><section><h3>Context</h3><p>{selectedProject.context}</p></section><section><h3>Design contribution</h3><p>{selectedProject.design}</p></section><section><h3>Frontend contribution</h3><p>{selectedProject.development}</p></section><section><h3>Outcome</h3><p>{selectedProject.outcome}</p></section></div>
   <div className="project-dialog__stack"><span>TOOLS &amp; TECHNOLOGIES</span><p>{selectedProject.stack.join(' · ')}</p></div>
  </div>}
 </dialog>
 </section>;
}