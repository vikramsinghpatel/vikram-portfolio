export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  summary: string;
  stack: string[];
  story: string;
  design: string;
  uiCode: string;
  impact: string;
}

export interface ProcessStep {
  step: string;
  stage: 'User Story' | 'Design' | 'UI Code';
  title: string;
  desc: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const TECHNICAL_SKILLS: SkillGroup[] = [
  {
    category: 'Core UI & Design',
    items: ['Figma', 'HTML5', 'CSS3', 'SCSS / Sass', 'JavaScript (ES6+)', 'Responsive Design'],
  },
  {
    category: 'Accessibility & Quality',
    items: ['WCAG 2.1 / 2.2', 'Semantic HTML', 'Keyboard Navigation', 'Screen Readers', 'Cross-Browser QA'],
  },
  {
    category: 'Component Frameworks',
    items: ['Salesforce LWC', 'SLDS Tokens', 'React.js', 'Angular', 'Component Architecture'],
  },
  {
    category: 'Workflows & Integration',
    items: ['User Story → Figma → Code', 'Cursor IDE (AI-Assisted)', 'REST API Integration', 'Git / GitHub / Jest'],
  },
];

export const PROJECTS: CaseStudy[] = [
  {
    id: 'salesforce-lwc-portals',
    tag: 'MTX Group · Salesforce LWC & SLDS',
    title: 'VT TVRS, MA DESE, MO PRO, NYC MyCity Child Care & NYC DCAS',
    summary:
      'End-to-end presentation layer across 5 US state and municipal public portals built with Figma, SLDS tokens, Salesforce LWC, and WCAG 2.1/2.2 accessibility.',
    stack: ['Figma', 'Salesforce LWC', 'SLDS', 'HTML5', 'SCSS', 'JS (ES6+)', 'WCAG 2.1 / 2.2'],
    story:
      'Translated complex public-service user stories and eligibility rules into clear multi-step citizen workflows, edge cases, and mobile-first requirements across 5 portals.',
    design:
      'Created Figma wireframes, SLDS-aligned spacing/color specs, and interactive form states covering default, focus, inline validation, and disabled behaviors.',
    uiCode:
      'Engineered 30+ reusable Salesforce LWC templates using semantic HTML5, modular SCSS, and ES6+ with keyboard focus handling and screen-reader landmarks.',
    impact:
      'Served 100,000+ public users across 5 portals with zero-regression UI releases and 100% WCAG accessibility compliance across core citizen workflows.',
  },
  {
    id: 'in-sos-inbiz',
    tag: 'MTX Group · Angular & AI-Assisted Delivery',
    title: 'IN SOS InBiz Business Services Portal',
    summary:
      'UI modernization, Angular template engineering, AI-assisted refactoring, and REST API integration for a high-traffic state business ecosystem.',
    stack: ['Figma Specs', 'Angular', 'HTML5', 'SCSS', 'JS (ES6+)', 'REST APIs', 'Cursor IDE'],
    story:
      'Analyzed multi-step business registration and filing user stories where complex screens suffered from multi-browser layout shifts and slow initial rendering.',
    design:
      'Refined form grouping, visual hierarchy, and responsive breakpoints in Figma to keep dense business workflows clear across desktop, tablet, and mobile.',
    uiCode:
      'Built responsive Angular UI views using semantic HTML/SCSS, leveraged AI-assisted workflows for rapid refactoring, and wired frontend views to REST APIs.',
    impact:
      'Eliminated multi-browser layout shifts, improved initial rendering performance by up to 50%, and accelerated screen delivery by up to 60%.',
  },
  {
    id: 'lernlupe-platform',
    tag: 'Arcadix Infotech · React SaaS UI',
    title: 'Lernlupe Special Education SaaS Platform',
    summary:
      'Reusable React component library and pixel-accurate responsive UI built from Figma mockups for European education markets.',
    stack: ['Figma', 'React.js', 'HTML5', 'CSS3 / SCSS', 'JS (ES6+)', 'Accessibility', 'Jest'],
    story:
      'Mapped classroom and assessment workflows from product requirements for an international SaaS platform scaling across European browsers and tablets.',
    design:
      'Partnered with product designers to convert wireframes and high-fidelity Figma mockups into unified spacing, typography, and responsive grid rules.',
    uiCode:
      'Developed modular React UI components and SCSS stylesheets backed by Jest layout validation checks prior to production rollouts.',
    impact:
      'Delivered a stable, accessible UI layer across European rollouts with consistent cross-browser rendering.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    stage: 'User Story',
    title: 'Requirements & Flow Mapping',
    desc: 'Break down user stories and acceptance criteria—mapping citizen/user journeys, edge cases, validation states, and responsive breakpoints upfront.',
  },
  {
    step: '02',
    stage: 'Design',
    title: 'Wireframes, Figma & Tokens',
    desc: 'Translate user flows into clean Figma wireframes, reusable component specs, and SLDS/custom tokens so every state is defined before coding.',
  },
  {
    step: '03',
    stage: 'UI Code',
    title: 'Semantic, Accessible Components',
    desc: 'Build semantic HTML5, modular SCSS, and accessible UI components across Salesforce LWC, Angular, or React—cleanly structured for API integration.',
  },
];