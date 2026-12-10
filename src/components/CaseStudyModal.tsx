import { useEffect, useRef } from 'react';
import type { CaseStudy } from '../data/portfolioData';
import '../styles/components/CaseStudyModal.scss';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="case-modal__backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
    >
      <div className="case-modal__box" onClick={(e) => e.stopPropagation()}>
        <div className="case-modal__header">
          <span className="case-modal__tag">{project.tag}</span>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="case-modal__close"
          >
            ✕
          </button>
        </div>

        <h3 id="case-modal-title" className="case-modal__title">
          {project.title}
        </h3>

        <div className="case-modal__section">
          <h4>1. The User Story &amp; Challenge</h4>
          <p>{project.storyChallenge}</p>
        </div>

        <div className="case-modal__section">
          <h4>2. Figma Exploration &amp; System Specs</h4>
          <p>{project.figmaExecution}</p>
        </div>

        <div className="case-modal__section">
          <h4>3. Semantic Code &amp; Accessibility</h4>
          <p>{project.codeAndA11y}</p>
        </div>

        <div className="case-modal__section">
          <h4>4. Outcome &amp; Handoff Impact</h4>
          <p>{project.outcome}</p>
        </div>
      </div>
    </div>
  );
}