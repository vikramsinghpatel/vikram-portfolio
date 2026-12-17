import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import '../styles/components/WorkShowcase.scss';

export function WorkShowcase() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const detailRef = useRef<HTMLElement>(null);
  const pendingReturnId = useRef<string | null>(null);
  const selectedProject = PROJECTS.find(project => project.id === selectedId);

  useEffect(() => {
    if (!selectedProject) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    detailRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }, [selectedProject]);

  useEffect(() => {
    if (selectedId !== null || !pendingReturnId.current) return;

    const id = pendingReturnId.current;
    pendingReturnId.current = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.requestAnimationFrame(() => {
      const card = document.getElementById(`project-card-${id}`);
      if (!card) return;

      const stickyOffset = 112;
      const targetTop = card.getBoundingClientRect().top + window.scrollY - stickyOffset;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: reducedMotion ? 'auto' : 'smooth' });
      card.focus({ preventScroll: true });
    });
  }, [selectedId]);

  const returnToCard = (id: string) => {
    pendingReturnId.current = id;
    setSelectedId(null);
  };

  const handleSelect = (id: string) => {
    if (selectedId === id) {
      returnToCard(id);
      return;
    }
    setSelectedId(id);
  };

  return (
    <section id="work" className="section work-section" aria-labelledby="work-title">
      <div className="container">
        <p className="eyebrow-label" data-reveal>2020 — 2026 · SELECTED PROJECTS</p>
        <h2 id="work-title" className="section-title" data-reveal data-delay="1">Selected work<span>.</span></h2>
        <p className="section-intro" data-reveal data-delay="2">Eight projects across public services, education and health—showing how I move from user requirements and design exploration to frontend delivery.</p>
        <div className="work-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isSelected={selectedId === project.id}
              onSelect={handleSelect}
            />
          ))}
        </div>
        {selectedProject && (
          <section
            id="project-detail-panel"
            className="project-detail"
            ref={detailRef}
            aria-labelledby="project-detail-title"
            aria-live="polite"
          >
            <div className="project-detail__header">
              <div>
                <p className="eyebrow-label">{selectedProject.tag}</p>
                <h3 id="project-detail-title">{selectedProject.title}</h3>
              </div>
              <button type="button" className="project-detail__close" onClick={() => returnToCard(selectedProject.id)} aria-label="Close project details">Close <span aria-hidden="true">×</span></button>
            </div>
            <div className="project-detail__grid">
              <div><h4>Project context</h4><p>{selectedProject.story}</p></div>
              <div><h4>Design contribution</h4><p>{selectedProject.design}</p></div>
              <div><h4>Frontend contribution</h4><p>{selectedProject.uiCode}</p></div>
              <div><h4>Outcome</h4><p>{selectedProject.impact}</p></div>
            </div>
            <div className="project-detail__stack">
              <h4>Tools & technologies</h4>
              <ul>{selectedProject.stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
