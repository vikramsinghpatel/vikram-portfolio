import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';

interface ProjectCardProps {
  project: CaseStudy;
  onSelect: (project: CaseStudy) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="project-card">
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
        View Case Study: User Story → Figma → UI Code
      </button>
    </article>
  );
}