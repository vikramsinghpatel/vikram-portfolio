import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/ProjectCard.scss';

interface ProjectCardProps { project: CaseStudy; index: number; }

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="project-card" data-reveal data-delay={(index % 3) + 1}>
      <div className="project-card__topline"><span className="project-card__number">{String(index + 1).padStart(2, '0')}</span><span className="project-card__tag">{project.tag}</span></div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__summary">{project.summary}</p>
      <div className="project-card__detail"><h4>Design contribution</h4><p>{project.design}</p></div>
      <div className="project-card__detail"><h4>Frontend contribution</h4><p>{project.uiCode}</p></div>
      <ul className="project-card__tags" aria-label="Tools and technologies">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
    </article>
  );
}
