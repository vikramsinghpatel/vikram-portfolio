import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import '../styles/components/WorkShowcase.scss';

export function WorkShowcase() {
  return (
    <section id="work" className="section work-section" aria-labelledby="work-title">
      <div className="container">
        <p className="eyebrow-label" data-reveal>2020 — 2026 · SELECTED PROJECTS</p>
        <h2 id="work-title" className="section-title" data-reveal data-delay="1">Selected work<span>.</span></h2>
        <p className="section-intro" data-reveal data-delay="2">Eight projects across public services, education and health—showing how I move from user requirements and design exploration to frontend delivery.</p>
        <div className="work-grid">{PROJECTS.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
      </div>
    </section>
  );
}
