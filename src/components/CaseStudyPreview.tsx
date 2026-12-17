import '../styles/components/CaseStudyPreview.scss';

interface CaseStudyPreviewProps {
  projectId: string;
}

interface PreviewSpec {
  ariaLabel: string;
  wfBadge: string;
  uiBadge: string;
  topbarTitle: string;
  pillText: string;
  stat1Title: string;
  stat1Sub: string;
  stat2Title: string;
  stat2Sub: string;
  caption: string;
}

const PREVIEW_SPECS: Record<string, PreviewSpec> = {
  'nyc-mycity-childcare': {
    ariaLabel: 'Sanitized UI blueprint of NYC MyCity Child Care eligibility intake',
    wfBadge: '01 · Figma Mobile-First Flow',
    uiBadge: '02 · Accessible LWC + SLDS',
    topbarTitle: 'Child Care Eligibility Intake',
    pillText: 'WCAG 2.1 / 2.2 Ready',
    stat1Title: 'Guided Multi-Step Form',
    stat1Sub: 'Clear household rules & inline ARIA validation',
    stat2Title: 'Save & Resume States',
    stat2Sub: 'Mobile-first SLDS tokens & keyboard focus flow',
    caption:
      'Sanitized architectural representation: Figma wireframes & interactive prototypes translated into SLDS tokens and accessible Salesforce LWC.',
  },
  'mo-pro-licensing': {
    ariaLabel: 'Sanitized UI blueprint of Missouri Professional Licensing portal',
    wfBadge: '01 · Figma Component Variants',
    uiBadge: '02 · Reusable LWC Templates',
    topbarTitle: 'Professional License Renewal',
    pillText: '30+ LWC Components',
    stat1Title: 'Unified Credential Dashboard',
    stat1Sub: 'Standardized status badges & document drawers',
    stat2Title: 'REST API UI Integration',
    stat2Sub: 'Zero-regression state licensing workflows',
    caption:
      'Sanitized architectural representation: Figma component variants & prototypes engineered into scalable Salesforce LWC licensing screens.',
  },
  'ma-dese-sped': {
    ariaLabel: 'Sanitized UI blueprint of MA DESE Special Education forms and tables',
    wfBadge: '01 · Figma Form & Table Specs',
    uiBadge: '02 · Screen-Reader Semantic UI',
    topbarTitle: 'District Compliance Matrix',
    pillText: 'Screen-Reader Verified',
    stat1Title: 'Semantic Data Grids',
    stat1Sub: 'Accessible headers, landmarks & keyboard navigation',
    stat2Title: 'ARIA-Live Validation',
    stat2Sub: 'Structured error summaries for complex questionnaires',
    caption:
      'Sanitized architectural representation: Figma progressive-disclosure layouts built with strict WCAG screen-reader semantics.',
  },
  'vt-tvrs-vital-records': {
    ariaLabel: 'Sanitized UI blueprint of Vermont Vital Records tracking views',
    wfBadge: '01 · Figma Density & Hierarchy',
    uiBadge: '02 · Refactored LWC + SCSS',
    topbarTitle: 'Vital Records Registry View',
    pillText: 'High-Clarity Hierarchy',
    stat1Title: 'Scan-Optimized Layout',
    stat1Sub: 'Streamlined filter controls & record status cards',
    stat2Title: 'Zero-Shift SCSS Grid',
    stat2Sub: 'Cross-browser stability for daily public-health ops',
    caption:
      'Sanitized architectural representation: Figma information-architecture mockups translated into crisp, fast-scanning LWC views.',
  },
  'nyc-dcas-portal': {
    ariaLabel: 'Sanitized UI blueprint of NYC DCAS civil service portal',
    wfBadge: '01 · Figma Responsive Breakpoints',
    uiBadge: '02 · Municipal LWC + SLDS',
    topbarTitle: 'Civil Service Candidate Portal',
    pillText: 'Cross-Device Ready',
    stat1Title: 'Self-Service Application Flow',
    stat1Sub: 'Consistent responsive grids across mobile & desktop',
    stat2Title: 'Accessible Dialogs & Focus',
    stat2Sub: 'Strict municipal WCAG & keyboard compliance',
    caption:
      'Sanitized architectural representation: Responsive Figma prototypes built into high-traffic NYC municipal LWC interfaces.',
  },
  'lernlupe-platform': {
    ariaLabel: 'Sanitized UI blueprint of Lernlupe React component library',
    wfBadge: '01 · Figma Prototype & Mockup',
    uiBadge: '02 · React JSX + Responsive CSS',
    topbarTitle: 'Classroom Module Card',
    pillText: 'Cross-Breakpoint Verified',
    stat1Title: 'Tokenized Spacing & Type',
    stat1Sub: 'Pixel-accurate Figma-to-React execution',
    stat2Title: 'Cross-Browser Parity',
    stat2Sub: 'Consistent desktop, tablet & mobile European rollouts',
    caption:
      'Sanitized architectural representation: Figma wireframes, prototypes & mockups built into reusable React UI components and responsive SCSS grids.',
  },
  'sa-health-covid': {
    ariaLabel: 'Sanitized UI blueprint of SA Health COVID Case Tracking interface',
    wfBadge: '01 · Figma Rapid Triage Flows',
    uiBadge: '02 · High-Contrast LWC UI',
    topbarTitle: 'Case Triage & Contact Timeline',
    pillText: 'Rapid Deployment UI',
    stat1Title: 'Low-Friction Intake Screens',
    stat1Sub: 'Clear status hierarchy for health monitoring teams',
    stat2Title: 'Mobile & Desktop Parity',
    stat2Sub: 'Accessible form controls under peak traffic',
    caption:
      'Sanitized architectural representation: Rapid Figma triage prototypes translated into resilient, accessible Salesforce LWC views.',
  },
  'in-sos-inbiz': {
    ariaLabel: 'Sanitized UI blueprint of INBiz BSD Modernization',
    wfBadge: '01 · Figma Flow & Screen Mockup',
    uiBadge: '02 · Angular + Cursor IDE',
    topbarTitle: 'Entity Filing Dashboard',
    pillText: '-50% Load · -60% Build',
    stat1Title: 'Modular SCSS Grid',
    stat1Sub: 'Eliminated cross-browser layout shifts',
    stat2Title: 'REST API Integration',
    stat2Sub: 'Clean presentation & data state separation',
    caption:
      'Sanitized architectural representation: Figma prototypes & screen mockups refactored into responsive Angular view templates and modular SCSS.',
  },
};

export function CaseStudyPreview({ projectId }: CaseStudyPreviewProps) {
  const spec = PREVIEW_SPECS[projectId] ?? PREVIEW_SPECS['nyc-mycity-childcare'];

  return (
    <figure className="cs-preview" aria-label={spec.ariaLabel}>
      <div className="cs-preview__grid">
        <div className="cs-preview__pane cs-preview__pane--wireframe">
          <span className="cs-preview__badge">{spec.wfBadge}</span>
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
        </div>

        <div className="cs-preview__pane cs-preview__pane--ui">
          <span className="cs-preview__badge">{spec.uiBadge}</span>
          <div className="cs-ui-topbar">
            <span>{spec.topbarTitle}</span>
            <span className="cs-ui-pill">{spec.pillText}</span>
          </div>
          <div className="cs-ui-cards">
            <div className="cs-ui-stat">
              <strong>{spec.stat1Title}</strong>
              <span>{spec.stat1Sub}</span>
            </div>
            <div className="cs-ui-stat">
              <strong>{spec.stat2Title}</strong>
              <span>{spec.stat2Sub}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="cs-preview__caption">{spec.caption}</figcaption>
    </figure>
  );
}
