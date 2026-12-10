export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  summary: string;
  stack: string[];
  storyChallenge: string;
  figmaExecution: string;
  codeAndA11y: string;
  outcome: string;
  liveUrl?: string;
  figmaUrl?: string;
  githubUrl?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export const PROJECTS: CaseStudy[] = [
  {
    id: 'aurads',
    tag: 'Design System · Figma to React',
    title: 'AuraDS — Accessible Multi-Theme Design System',
    summary:
      'End-to-end design system built from low-fidelity Figma wireframes and tokenized variables to a strict TypeScript, SCSS Modules, and Storybook component library.',
    stack: ['Figma Variables', 'React', 'TypeScript', 'SCSS Modules', 'Storybook', 'WCAG 2.1 AA'],
    storyChallenge:
      'Teams often suffer from Figma-to-Code visual drift and inconsistent accessibility states across data-dense applications.',
    figmaExecution:
      'Created grayscale wireframes, semantic color/spacing Figma Variables, and component anatomy specs covering default, hover, focus, error, and disabled states.',
    codeAndA11y:
      'Architected 10+ typed React components with CSS custom properties supporting Light, Dark, and High-Contrast themes, roving tabindex, and focus traps.',
    outcome:
      'Zero axe-core accessibility violations in Storybook and instant multi-theme switching without component CSS overrides.',
  },
  {
    id: 'govt-intake-portal',
    tag: 'US State Govt · Story → Figma → Code',
    title: 'Citizen Services & Multi-Step Intake Portal',
    summary:
      'Translated complex eligibility user stories into responsive Figma layouts and accessible multi-step form components—ready for seamless API integration.',
    stack: ['Wireframing', 'Figma', 'HTML5', 'SCSS', 'Component Architecture', 'WCAG 2.1 AA'],
    storyChallenge:
      'Started from functional user stories requiring multi-section applicant forms with conditional fields, clear validation errors, and mobile responsiveness.',
    figmaExecution:
      'Mapped user flows, step indicators, inline error states, and responsive mobile layouts directly in Figma before development.',
    codeAndA11y:
      'Built semantic HTML5/SCSS form components with explicit label associations, aria-describedby error linking, and clean props for the API team.',
    outcome:
      'Enabled downstream logic developers to wire APIs rapidly with zero layout rework or accessibility audit regressions.',
  },
  {
    id: 'govt-caseworker-grid',
    tag: 'US State Govt · Enterprise Data UI',
    title: 'Caseworker Dashboard & Accessible Data Grid',
    summary:
      'Transformed dense case-tracking stories into scannable table patterns, status badges, and keyboard-navigable filter drawers across desktop and tablet screens.',
    stack: ['Figma Specs', 'Responsive Grid', 'SCSS', 'React / LWC', 'Keyboard Navigation'],
    storyChallenge:
      'Caseworkers needed to scan high-density records, filter statuses, and review summaries quickly without horizontal layout breakage.',
    figmaExecution:
      'Designed clear visual hierarchy, high-contrast status tokens, and collapsible filter drawers tailored for desktop and tablet viewports.',
    codeAndA11y:
      'Engineered reusable table, badge, and drawer presentation components with logical keyboard tab flow and screen-reader announcements.',
    outcome:
      'Improved screen scannability and standardized table interactions across multiple modules.',
  },
  {
    id: 'govt-styleguide',
    tag: 'US State Govt · UI Standardization',
    title: 'Cross-Module UI Style Guide & Component Toolkit',
    summary:
      'Consolidated inconsistent screens across public-sector modules into a unified Figma style guide and reusable SCSS token/component library.',
    stack: ['Style Guides', 'Design Tokens', 'SCSS Architecture', 'UI Auditing'],
    storyChallenge:
      'Parallel feature teams were duplicating styles, causing inconsistent spacing, button variants, and form behaviors across modules.',
    figmaExecution:
      'Audited existing screens and established a single source of truth in Figma for typography, spacing scales, colors, and core UI patterns.',
    codeAndA11y:
      'Translated the style guide into modular SCSS variables, mixins, and shared presentation components consumed across teams.',
    outcome:
      'Eliminated duplicate CSS overrides and accelerated Story-to-UI delivery across 3–4 major project streams.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Story & Flow Breakdown',
    desc: 'Start directly from user stories and acceptance criteria—mapping journeys, edge cases, empty/error states, and responsive breakpoints.',
  },
  {
    step: '02',
    title: 'Wireframing & Figma Systems',
    desc: 'Translate requirements into wireframes, prototypes, and structured Figma components backed by spacing, typography, and color tokens.',
  },
  {
    step: '03',
    title: 'Semantic HTML & Modular SCSS',
    desc: 'Convert Figma specs into clean markup and scalable SCSS architecture with zero visual drift across desktop, tablet, and mobile.',
  },
  {
    step: '04',
    title: 'Accessible, Integration-Ready UI',
    desc: 'Deliver reusable presentation components with keyboard navigation, ARIA semantics, and clean props so API teams can wire logic fast.',
  },
];