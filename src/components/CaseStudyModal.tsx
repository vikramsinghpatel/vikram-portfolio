import { useEffect, useRef } from 'react';
import type { CaseStudy } from '../data/portfolioData';
import { CaseStudyPreview } from './CaseStudyPreview';
import '../styles/components/CaseStudyModal.scss';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus();
    };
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

        <CaseStudyPreview projectId={project.id} />

        <div className="case-modal__section">
          <h4>01. User Story</h4>
          <p>{project.story}</p>
        </div>

        <div className="case-modal__section">
          <h4>02. Figma Design (Wireframes, Prototypes &amp; Mockups)</h4>
          <p>{project.design}</p>
        </div>

        <div className="case-modal__section">
          <h4>03. UI Code</h4>
          <p>{project.uiCode}</p>
        </div>

        <div className="case-modal__section">
          <h4>Outcome &amp; Impact</h4>
          <p>{project.impact}</p>
        </div>
      </div>
    </div>
  );
}
