import type { MouseEvent } from 'react';
import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';

interface ProjectCardProps {
  project: CaseStudy;
  index: number;
  onSelect: (project: CaseStudy) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      className="project-card"
      data-reveal
      data-delay={(index % 2) + 1}
      onMouseMove={handleMouseMove}
    >
      <span className="project-card__tag">{project.tag}</span>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__summary">{project.summary}</p>

      <ul className="project-card__tags" aria-label="Design tools and technologies used">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <button
        type="button"
        className="project-card__cta"
        onClick={() => onSelect(project)}
      >
        <span>View Case Study: User Story → Figma → UI Code</span>
        <span className="project-card__arrow" aria-hidden="true">↗</span>
      </button>
    </article>
  );
}
