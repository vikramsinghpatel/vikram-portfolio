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
  stage: "User Story" | "Design" | "UI Code";
  title: string;
  desc: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const TECHNICAL_SKILLS: SkillGroup[] = [
  {
    category: "UI/UX Design",
    items: [
      "User Flows",
      "Wireframing",
      "Figma Mockups",
      "Prototyping",
      "Design Systems",
      "Design Tokens",
      "Responsive Design",
    ],
  },
  {
    category: "Accessibility",
    items: [
      "WCAG 2.1",
      "WCAG 2.2",
      "Semantic HTML",
      "Keyboard Navigation",
      "Screen Reader Support",
    ],
  },
  {
    category: "Frontend Engineering",
    items: [
      "HTML5",
      "CSS3 / SCSS",
      "JavaScript (ES6+)",
      "Salesforce LWC",
      "SLDS",
      "React.js",
      "Angular",
      "REST APIs",
    ],
  },
  {
    category: "AI & Tools",
    items: [
      "Cursor IDE",
      "AI-Assisted Coding",
      "Prompt Engineering",
      "Git",
      "Bitbucket",
    ],
  },
];

export const PROJECTS: CaseStudy[] = [
  {
    id: "nyc-mycity-childcare",
    tag: "MTX Group · Figma Design, Salesforce LWC & WCAG 2.1/2.2",
    title: "NYC MyCity Child Care",
    summary:
      "Streamlined municipal child-care assistance discovery and multi-step eligibility intake for New York City families with mobile-first Figma prototypes and accessible Salesforce LWC.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "ES6+",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Translated complex NYC household eligibility criteria and document checklists into a guided, mobile-first application journey for working parents.",
    design:
      "Designed step-by-step wireframes, interactive click-through prototypes, and high-contrast form states in Figma—defining clear progress indicators, inline validation, and save-and-resume flows.",
    uiCode:
      "Built modular Salesforce LWC components using semantic HTML5, SLDS design tokens, and keyboard-first focus management with full screen-reader ARIA announcements.",
    impact:
      "Part of the 5-portal US government suite serving 1M+ users with 100% WCAG 2.1 / 2.2 compliance across desktop and mobile browsers.",
  },
  {
    id: "mo-pro-licensing",
    tag: "MTX Group · Figma Prototyping, LWC & Design Systems",
    title: "MO PRO (Missouri Professional Licensing)",
    summary:
      "End-to-end digital licensing workflows and reusable UI components enabling Missouri professionals to apply, renew, and track credentials online.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "REST APIs",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Mapped multi-board licensing rules, renewal cycles, and fee structures into unified applicant and reviewer workflows to replace paper-heavy processes.",
    design:
      "Created component variants, responsive dashboard wireframes, and interactive prototypes in Figma—standardizing status badges, upload drawers, and multi-step forms.",
    uiCode:
      "Engineered reusable LWC templates with modular SCSS and clean REST API integration, ensuring consistent rendering and accessible tab order across complex forms.",
    impact:
      "Scaled statewide professional licensing operations with zero-regression UI releases and significantly reduced manual processing overhead.",
  },
  {
    id: "ma-dese-sped",
    tag: "MTX Group · Screen-Reader Architecture & Salesforce LWC",
    title: "MA DESE (Special Education Program)",
    summary:
      "Accessible educator and district reporting workflows engineered around complex form structures, dynamic data tables, and strict screen-reader rules.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "Semantic HTML5",
      "SCSS",
      "ES6+",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Partnered with education program stakeholders to structure dense compliance questionnaires and district data grids without overwhelming users.",
    design:
      "Prototyped progressive disclosure patterns, accessible table headers, and clear error summary banners in Figma before engineering.",
    uiCode:
      "Authored semantic HTML5 form landmarks, ARIA-live regions, and keyboard-navigable data tables in Salesforce LWC tested against screen readers.",
    impact:
      "Delivered fully compliant, screen-reader-verified education workflows across Massachusetts school districts.",
  },
  {
    id: "vt-tvrs-vital-records",
    tag: "MTX Group · Dashboard Visualization & Salesforce LWC",
    title: "VT TVRS (Vermont Vital Records & Tracking)",
    summary:
      "Refactored data-heavy public-health and vital-records views to improve visual hierarchy, scanability, and cross-browser stability.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML5", "CSS3 / SCSS", "ES6+"],
    story:
      "Reorganized high-density public-health tracking screens where staff needed rapid status filtering and zero-latency record verification.",
    design:
      "Redesigned information hierarchy, card density, and filter controls in Figma—creating high-contrast mockups tailored for extended daily operational use.",
    uiCode:
      "Refactored LWC view layers with clean SCSS grid architecture and modular JavaScript to eliminate layout shifts and speed up daily workflows.",
    impact:
      "Improved visual clarity and operational speed for state public-health monitors and vital-records staff.",
  },
  {
    id: "nyc-dcas-portal",
    tag: "MTX Group · Municipal Portal UX & Salesforce LWC",
    title: "NYC DCAS (Citywide Administrative Services)",
    summary:
      "Responsive municipal workforce and civil-service portal components built for high-volume public access and cross-device consistency.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Unified fragmented civil-service candidate journeys into predictable, mobile-ready self-service screens for New York City applicants.",
    design:
      "Produced responsive Figma wireframes and high-fidelity UI mockups aligned with NYC municipal accessibility and typography guidelines.",
    uiCode:
      "Developed reusable LWC UI components with disciplined SCSS breakpoints, keyboard focus traps for modals, and resilient cross-browser styling.",
    impact:
      "Delivered a consistent, accessible citizen experience across high-traffic municipal service releases.",
  },
  {
    id: "lernlupe-platform",
    tag: "Arcadix Infotech · Figma Design & React SaaS UI",
    title: "Lernlupe",
    summary:
      "Figma mockups, responsive HTML5/SCSS layouts, and reusable React.js components for European educational assessment rollouts.",
    stack: [
      "Figma",
      "React.js",
      "HTML5",
      "CSS3 / SCSS",
      "ES6+",
      "Responsive Design",
    ],
    story:
      "Mapped classroom and student assessment workflows from product requirements for an international EdTech SaaS platform scaling across European browsers and tablets.",
    design:
      "Established shared responsive layout patterns and high-fidelity Figma mockups with product designers to keep UI consistent across desktop, tablet, and mobile breakpoints.",
    uiCode:
      "Developed modular React.js UI components and SCSS stylesheets with verified cross-breakpoint layouts and cross-browser consistency prior to release.",
    impact:
      "Delivered a stable, consistent UI layer across European market rollouts with zero cross-browser regressions.",
  },
  {
    id: "sa-health-covid",
    tag: "MTX Group · Rapid Public-Health UI & Salesforce LWC",
    title: "SA Health – COVID Case Tracking",
    summary:
      "High-clarity case tracking, contact-tracing intake, and public-health monitoring interfaces designed for rapid deployment under peak demand.",
    stack: [
      "Figma",
      "Salesforce LWC",
      "SLDS",
      "HTML5",
      "SCSS",
      "ES6+",
      "WCAG 2.1 / 2.2",
    ],
    story:
      "Translated urgent public-health reporting and case-management requirements into intuitive, low-friction intake and triage screens.",
    design:
      "Rapidly prototyped high-contrast triage dashboards, timeline views, and mobile citizen check-in screens in Figma for immediate stakeholder validation.",
    uiCode:
      "Engineered responsive Salesforce LWC components with strict semantic structure, fast rendering, and accessible form controls across devices.",
    impact:
      "Enabled reliable, high-volume case tracking and public reporting with clear data hierarchy for health teams.",
  },
  {
    id: "in-sos-inbiz",
    tag: "MTX Group · Figma Prototyping, Angular & AI Workflows",
    title: "INBiz BSD Modernization",
    summary:
      "Multi-step workflow prototyping, high-fidelity screen mockups, Angular template modernization, AI-assisted development in Cursor IDE, and REST API integration.",
    stack: [
      "Figma",
      "Angular",
      "HTML5",
      "SCSS",
      "ES6+",
      "REST APIs",
      "Cursor IDE",
    ],
    story:
      "Analyzed multi-step Indiana Secretary of State business registration user stories where dense screens suffered from multi-browser layout shifts and slow rendering.",
    design:
      "Built wireframes, interactive user flows, and clean screen mockups in Figma to simplify step grouping, error/empty states, and responsive breakpoints.",
    uiCode:
      "Modernized modular Angular UI views using semantic HTML5/SCSS, AI-assisted coding and prompt engineering in Cursor IDE, and clean REST API integration.",
    impact:
      "Eliminated multi-browser layout shifts, cut load time by up to 50%, and reduced screen delivery time by up to 60%.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    stage: "User Story",
    title: "Requirements & Flow Mapping",
    desc: "Break down product requirements and acceptance criteria—mapping user flows, edge cases, validation states, and responsive breakpoints upfront.",
  },
  {
    step: "02",
    stage: "Design",
    title: "Wireframes, Prototypes & Mockups",
    desc: "Design user flows, wireframes, clickable prototypes, and high-fidelity UI mockups in Figma with reusable component variants and SLDS/custom tokens.",
  },
  {
    step: "03",
    stage: "UI Code",
    title: "Semantic, Accessible Components",
    desc: "Translate Figma designs into semantic HTML5, modular SCSS, and WCAG 2.1/2.2-accessible UI components across Salesforce LWC, Angular, or React.",
  },
];
