import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';

interface ProjectCardProps {
  project: CaseStudy;
  index: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function ProjectCard({ project, index, isSelected, onSelect }: ProjectCardProps) {
  const client = project.tag.split('·')[0].trim();

  return (
    <button
      type="button"
      className={`project-card${isSelected ? ' is-selected' : ''}`}
      data-reveal
      data-delay={(index % 3) + 1}
      aria-expanded={isSelected}
      aria-controls="project-detail-panel"
      onClick={() => onSelect(project.id)}
    >
      <span className="project-card__topline">
        <span className="project-card__number">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-card__tag">{client}</span>
      </span>
      <span className="project-card__title">{project.title}</span>
      <span className="project-card__summary">{project.summary}</span>
      <span className="project-card__action">{isSelected ? 'Hide details' : 'View project details'} <span aria-hidden="true">{isSelected ? '−' : '↗'}</span></span>
    </button>
  );
}
