import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type CaseStudy } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import '../styles/components/WorkShowcase.scss';

export function WorkShowcase() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && dialog && !dialog.open) dialog.showModal();
  }, [selectedProject]);

  const closeDialog = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelectedProject(null);
  };

  return (
    <section id="work" className="section work-section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow-label">SELECTED WORK · 2020—2026</p>
            <h2 id="work-title" className="section-title">A few things I've worked on.</h2>
          </div>
          <p className="section-intro">A selection of public-sector and SaaS work, showing how I contribute across design and frontend development.</p>
        </div>
        <div className="work-grid">
          {PROJECTS.map(project => <ProjectCard key={project.id} project={project} onSelect={() => setSelectedProject(project)} />)}
        </div>
      </div>
      <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onClose={() => setSelectedProject(null)} onClick={event => { if (event.target === dialogRef.current) closeDialog(); }}>
        {selectedProject && <div className="project-dialog__content">
          <div className="project-dialog__top"><span>{selectedProject.category}</span><button type="button" className="project-dialog__close" onClick={closeDialog} aria-label="Close project details">×</button></div>
          <h2 id="project-dialog-title">{selectedProject.title}</h2>
          <p className="project-dialog__summary">{selectedProject.summary}</p>
          {selectedProject.projects && <div className="project-dialog__portals"><span>PORTALS</span><p>{selectedProject.projects.join(' · ')}</p></div>}
          <div className="project-dialog__grid">
            <section><h3>Context</h3><p>{selectedProject.context}</p></section>
            <section><h3>Design contribution</h3><p>{selectedProject.design}</p></section>
            <section><h3>Frontend contribution</h3><p>{selectedProject.development}</p></section>
            <section><h3>Outcome</h3><p>{selectedProject.outcome}</p></section>
          </div>
          <div className="project-dialog__stack"><span>TECHNOLOGIES</span><p>{selectedProject.stack.join(' · ')}</p></div>
        </div>}
      </dialog>
    </section>
  );
}
