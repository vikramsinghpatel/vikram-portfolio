import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';

interface ProjectCardProps {
  project: CaseStudy;
  onSelect: () => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="project-card">
      <button type="button" className="project-card__button" onClick={onSelect} aria-label={`View details for ${project.title}`}>
        <span className="project-card__meta">{project.category}</span>
        <span className="project-card__title">{project.title}</span>
        <span className="project-card__summary">{project.summary}</span>
        <span className="project-card__contribution">{project.contribution}</span>
        <span className="project-card__action">View project details <span aria-hidden="true">↗</span></span>
      </button>
    </article>
  );
}
