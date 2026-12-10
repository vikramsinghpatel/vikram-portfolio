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
    category: 'UI/UX Design & Prototyping',
    items: [
      'Figma (Wireframes & Prototypes)',
      'High-Fidelity Design Mockups',
      'Component Variants & Design Systems',
      'Information Architecture',
      'Responsive Layout Grids',
    ],
  },
  {
    category: 'Core UI & Styling',
    items: [
      'HTML5',
      'CSS3 / SCSS (Sass)',
      'JavaScript (ES6+)',
      'SLDS Design Tokens',
      'Cross-Browser Compatibility',
    ],
  },
  {
    category: 'Accessibility & Quality',
    items: [
      'WCAG 2.1 / 2.2 Compliance',
      'Semantic HTML',
      'Keyboard Navigation & Focus Flow',
      'Screen Reader Landmarks',
      'Jest Layout Validation',
    ],
  },
  {
    category: 'Frameworks & Workflow',
    items: [
      'Salesforce LWC & OmniStudio',
      'Angular',
      'React.js (UI Views & JSX)',
      'REST API UI Integration',
      'Cursor IDE & Git / GitHub',
    ],
  },
];

export const PROJECTS: CaseStudy[] = [
  {
    id: 'salesforce-lwc-portals',
    tag: 'MTX Group · Figma Design, Salesforce LWC & SLDS',
    title: 'VT TVRS, MA DESE, MO PRO, NYC MyCity Child Care & NYC DCAS',
    summary:
      'End-to-end UI/UX design and frontend engineering across 5 US state and municipal public portals using Figma wireframes, prototypes, mockups, Salesforce LWC, and WCAG 2.1/2.2 accessibility.',
    stack: [
      'Figma (Wireframes, Prototypes & Mockups)',
      'Salesforce LWC',
      'SLDS',
      'HTML5',
      'SCSS',
      'JS (ES6+)',
      'WCAG 2.1 / 2.2',
    ],
    story:
      'Translated complex public-service user stories and eligibility rules into clear multi-step citizen journeys, edge cases, and mobile-first requirements across 5 portals.',
    design:
      'Created wireframes, interactive click-through prototypes, and high-fidelity UI mockups in Figma—defining SLDS-aligned spacing/color tokens and form states (default, focus, inline validation, and disabled).',
    uiCode:
      'Engineered 30+ reusable Salesforce LWC templates using semantic HTML5, modular SCSS, and ES6+ with WCAG 2.1 / 2.2 keyboard focus handling, screen-reader landmarks, and REST API integration.',
    impact:
      'Served 100,000+ public users across 5 portals with zero-regression UI releases and 100% WCAG accessibility compliance across core citizen workflows.',
  },
  {
    id: 'in-sos-inbiz',
    tag: 'MTX Group · Figma Prototyping, Angular & AI Workflows',
    title: 'IN SOS InBiz Business Services Portal',
    summary:
      'Multi-step workflow prototyping, high-fidelity screen mockups, Angular template modernization, AI-assisted refactoring, and REST API integration for a state business portal.',
    stack: [
      'Figma (Wireframes, Prototypes & Mockups)',
      'Angular',
      'HTML5',
      'SCSS',
      'JS (ES6+)',
      'REST APIs',
      'Cursor IDE',
    ],
    story:
      'Analyzed multi-step business registration and filing user stories where dense screens suffered from multi-browser layout shifts and slow initial rendering.',
    design:
      'Built wireframes, interactive user flows, and clean screen mockups in Figma to simplify step grouping, error/empty states, and responsive breakpoints across desktop, tablet, and mobile.',
    uiCode:
      'Modernized modular Angular UI views using semantic HTML5/SCSS, leveraged AI-assisted refactoring (Cursor IDE), and wired frontend templates cleanly to REST APIs.',
    impact:
      'Eliminated multi-browser layout shifts, improved initial rendering performance by up to 50%, and accelerated screen delivery by up to 60%.',
  },
  {
    id: 'lernlupe-platform',
    tag: 'Arcadix Infotech · Figma Design & React SaaS UI',
    title: 'Lernlupe Special Education SaaS Platform',
    summary:
      'Figma wireframes, interactive prototypes, UI mockups, and reusable React component architecture for European educational assessment rollouts.',
    stack: [
      'Figma (Wireframes, Prototypes & Mockups)',
      'React.js',
      'HTML5',
      'CSS3 / SCSS',
      'JS (ES6+)',
      'WCAG Accessibility',
      'Jest',
    ],
    story:
      'Mapped classroom and assessment workflows from product requirements for an international EdTech SaaS platform scaling across European browsers and tablets.',
    design:
      'Created wireframes, interactive prototypes, and high-fidelity UI mockups in Figma—establishing unified spacing, typography, and responsive grid rules across assessment modules.',
    uiCode:
      'Developed modular React.js UI components and SCSS stylesheets backed by Jest layout validation checks prior to production rollouts.',
    impact:
      'Delivered a stable, accessible UI layer across European rollouts with consistent cross-browser rendering.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    stage: 'User Story',
    title: 'Requirements & Flow Mapping',
    desc: 'Break down product requirements and acceptance criteria—mapping user journeys, edge cases, validation states, and responsive breakpoints upfront.',
  },
  {
    step: '02',
    stage: 'Design',
    title: 'Wireframes, Prototypes & Mockups',
    desc: 'Design wireframes, clickable prototypes, and high-fidelity UI mockups in Figma with reusable component variants and SLDS/custom tokens.',
  },
  {
    step: '03',
    stage: 'UI Code',
    title: 'Semantic, Accessible Components',
    desc: 'Translate Figma designs into semantic HTML5, modular SCSS, and WCAG-accessible UI components across Salesforce LWC, Angular, or React.',
  },
];