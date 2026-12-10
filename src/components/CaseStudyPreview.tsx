import '../styles/components/CaseStudyPreview.scss';

interface CaseStudyPreviewProps {
  projectId: string;
}

export function CaseStudyPreview({ projectId }: CaseStudyPreviewProps) {
  if (projectId === 'salesforce-lwc-portals') {
    return (
      <figure className="cs-preview" aria-label="Sanitized UI blueprint of multi-step citizen intake portal">
        <div className="cs-preview__grid">
          {/* Left: Figma Wireframe & Prototype */}
          <div className="cs-preview__pane cs-preview__pane--wireframe">
            <span className="cs-preview__badge">01 · Figma Wireframe &amp; Prototype</span>
            <div className="cs-wf-stepper">
              <span className="is-done" />
              <span className="is-active" />
              <span />
            </div>
            <div className="cs-wf-block cs-wf-block--title" />
            <div className="cs-wf-row">
              <div className="cs-wf-input" />
              <div className="cs-wf-input" />
            </div>
            <div className="cs-wf-input cs-wf-input--full" />
            <div className="cs-wf-actions">
              <div className="cs-wf-btn" />
              <div className="cs-wf-btn cs-wf-btn--primary" />
            </div>
          </div>

          {/* Right: Accessible LWC / SLDS UI */}
          <div className="cs-preview__pane cs-preview__pane--ui">
            <span className="cs-preview__badge">02 · Accessible LWC + SLDS UI</span>
            <div className="cs-ui-stepper">
              <span className="cs-ui-step is-done">✓ Eligibility</span>
              <span className="cs-ui-step is-active">2. Applicant Info</span>
              <span className="cs-ui-step">3. Review</span>
            </div>
            <div className="cs-ui-field">
              <label>Primary Applicant Name *</label>
              <div className="cs-ui-control is-focused">Focused · ARIA Described</div>
            </div>
            <div className="cs-ui-field">
              <label>Validation State</label>
              <div className="cs-ui-control is-error">Inline WCAG 2.1 / 2.2 Error Hint</div>
            </div>
            <div className="cs-ui-footer">
              <span className="cs-ui-pill">Keyboard Tab Ready</span>
              <span className="cs-ui-cta">Continue →</span>
            </div>
          </div>
        </div>
        <figcaption className="cs-preview__caption">
          Sanitized architectural representation: Figma wireframes &amp; interactive prototypes translated into SLDS tokens, LWC, and WCAG 2.1 / 2.2 focus &amp; error semantics.
        </figcaption>
      </figure>
    );
  }

  if (projectId === 'in-sos-inbiz') {
    return (
      <figure className="cs-preview" aria-label="Sanitized UI blueprint of business portal layout modernization">
        <div className="cs-preview__grid">
          <div className="cs-preview__pane cs-preview__pane--wireframe">
            <span className="cs-preview__badge">01 · Figma Flow &amp; Screen Mockup</span>
            <div className="cs-wf-header" />
            <div className="cs-wf-split">
              <div className="cs-wf-sidebar" />
              <div className="cs-wf-main">
                <div className="cs-wf-card" />
                <div className="cs-wf-card" />
              </div>
            </div>
          </div>

          <div className="cs-preview__pane cs-preview__pane--ui">
            <span className="cs-preview__badge">02 · Angular + SCSS UI</span>
            <div className="cs-ui-topbar">
              <span>Entity Filing Dashboard</span>
              <span className="cs-ui-pill">Zero CLS · +50% Speed</span>
            </div>
            <div className="cs-ui-cards">
              <div className="cs-ui-stat">
                <strong>Modular SCSS Grid</strong>
                <span>Eliminated cross-browser layout shifts</span>
              </div>
              <div className="cs-ui-stat">
                <strong>REST API Integration</strong>
                <span>Clean presentation &amp; data state separation</span>
              </div>
            </div>
          </div>
        </div>
        <figcaption className="cs-preview__caption">
          Sanitized architectural representation: Figma prototypes &amp; screen mockups refactored into responsive Angular view templates and modular SCSS.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="cs-preview" aria-label="Sanitized UI blueprint of Lernlupe React component library">
      <div className="cs-preview__grid">
        <div className="cs-preview__pane cs-preview__pane--wireframe">
          <span className="cs-preview__badge">01 · Figma Prototype &amp; Mockup</span>
          <div className="cs-wf-block cs-wf-block--title" />
          <div className="cs-wf-row">
            <div className="cs-wf-card" />
            <div className="cs-wf-card" />
          </div>
          <div className="cs-wf-input cs-wf-input--full" />
        </div>

        <div className="cs-preview__pane cs-preview__pane--ui">
          <span className="cs-preview__badge">02 · React JSX + Jest Verified</span>
          <div className="cs-ui-topbar">
            <span>Classroom Module Card</span>
            <span className="cs-ui-pill">Responsive Grid</span>
          </div>
          <div className="cs-ui-cards">
            <div className="cs-ui-stat">
              <strong>Tokenized Spacing &amp; Type</strong>
              <span>Pixel-accurate Figma-to-React execution</span>
            </div>
            <div className="cs-ui-stat">
              <strong>Jest Layout Validation</strong>
              <span>Consistent cross-browser European rollouts</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="cs-preview__caption">
        Sanitized architectural representation: Figma wireframes, prototypes &amp; mockups built into reusable React UI components and responsive SCSS grids.
      </figcaption>
    </figure>
  );
}