import type { ReactNode } from 'react';
import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';

interface ProjectCardProps {
  project: CaseStudy;
  index: number;
  artwork: ReactNode;
  onSelect: () => void;
}

export function ProjectCard({ project, index, artwork, onSelect }: ProjectCardProps) {
  const client = project.tag.split('·')[0].trim();
  return (
    <article className="project-card">
      <button type="button" className="project-card__button" onClick={onSelect} aria-label={`View details for ${project.title}`}>
        {artwork}
        <span className="project-card__body">
          <span className="project-card__meta"><span>{String(index + 1).padStart(2, '0')}</span><span>{client}</span></span>
          <span className="project-card__title">{project.title}</span>
          <span className="project-card__summary">{project.summary}</span>
          <span className="project-card__action">Explore project <span aria-hidden="true">↗</span></span>
        </span>
      </button>
    </article>
  );
}
