import type { CSSProperties } from 'react';
import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';
interface ProjectCardProps { project: CaseStudy; index: number; onSelect: (trigger: HTMLButtonElement) => void; }
export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
 return <article className="project-card reveal-on-scroll" style={{ '--stack-index': index - 1 } as CSSProperties}><button type="button" className="project-card__button" onClick={event => onSelect(event.currentTarget)} aria-label={`View details for ${project.title}`}>
  <span className="project-card__topline"><span className="project-card__number">{String(index).padStart(2, '0')}</span><span className="project-card__meta">{project.category}</span></span>
  <span className="project-card__title">{project.title}</span><span className="project-card__summary">{project.summary}</span><span className="project-card__contribution">{project.contribution}</span>
  <span className="project-card__action">Explore project <span aria-hidden="true">↗</span></span>
 </button></article>;
}