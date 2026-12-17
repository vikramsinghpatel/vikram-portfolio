import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type CaseStudy } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import '../styles/components/WorkShowcase.scss';

function ProjectArtwork({ index, title }: { index: number; title: string }) {
  return (
    <div className={`project-artwork project-artwork--${index % 4}`} aria-hidden="true">
      <span className="project-artwork__eyebrow">PROJECT / {String(index + 1).padStart(2, '0')}</span>
      <div className="project-artwork__composition">
        <span className="project-artwork__ring" />
        <span className="project-artwork__line project-artwork__line--one" />
        <span className="project-artwork__line project-artwork__line--two" />
        <span className="project-artwork__tile project-artwork__tile--one" />
        <span className="project-artwork__tile project-artwork__tile--two" />
        <span className="project-artwork__cross">+</span>
      </div>
      <span className="project-artwork__title">{title}</span>
      <span className="project-artwork__caption">Selected project · {String(index + 1).padStart(2, '0')}</span>
    </div>
  );
}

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
          <div><p className="eyebrow-label"><span className="eyebrow-dot" /> 2020 — 2026 · SELECTED PROJECTS</p><h2 id="work-title" className="section-title">Selected work<span>.</span></h2></div>
          <p className="section-intro">A selection of public-sector platforms and SaaS products I've helped design and build — from understanding user needs to delivering responsive interfaces.</p>
        </div>
        <div className="work-grid">
          {PROJECTS.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onSelect={() => setSelectedProject(project)} artwork={<ProjectArtwork index={index} title={project.title} />} />)}
        </div>
      </div>
      <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onClose={() => setSelectedProject(null)} onClick={event => { if (event.target === dialogRef.current) closeDialog(); }}>
        {selectedProject && <div className="project-dialog__content">
          <div className="project-dialog__top"><p className="eyebrow-label">PROJECT DETAILS · {selectedProject.tag.split('·')[0].trim()}</p><button type="button" className="project-dialog__close" onClick={closeDialog} aria-label="Close project details">×</button></div>
          <h2 id="project-dialog-title">{selectedProject.title}</h2>
          <p className="project-dialog__summary">{selectedProject.summary}</p>
          <div className="project-dialog__grid">
            <section><h3>Project context</h3><p>{selectedProject.story}</p></section>
            <section><h3>Design contribution</h3><p>{selectedProject.design}</p></section>
            <section><h3>Frontend contribution</h3><p>{selectedProject.uiCode}</p></section>
            <section><h3>Outcome</h3><p>{selectedProject.impact}</p></section>
          </div>
          <div className="project-dialog__stack"><h3>Tools & technologies</h3><ul>{selectedProject.stack.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>}
      </dialog>
    </section>
  );
}
