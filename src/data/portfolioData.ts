export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  summary: string;
  contribution: string;
  context: string;
  design: string;
  development: string;
  outcome: string;
  projects?: string[];
  stack: string[];
}

export const PROJECTS: CaseStudy[] = [
  {
    id: "us-government-portals",
    category: "Public sector · MTX Group",
    title: "US Government Portals",
    summary: "Digital services across five US government platforms, designed and developed for large, diverse public audiences.",
    contribution: "User flows · Figma UI · Salesforce LWC",
    context: "Contributed to five public-sector portals: VT TVRS, MA DESE, MO PRO, NYC MyCity and NYC DCAS.",
    design: "Worked on user flows, wireframes, Figma mockups and prototypes, translating requirements into clear interface experiences.",
    development: "Built and refined frontend interfaces, including reusable Salesforce Lightning Web Components using SLDS.",
    outcome: "The portal portfolio serves more than 1 million users. Built 30+ reusable LWC components and applied WCAG 2.1/2.2 accessibility practices.",
    projects: ["VT TVRS", "MA DESE", "MO PRO", "NYC MyCity", "NYC DCAS"],
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS", "JavaScript"],
  },
  {
    id: "in-sos-inbiz",
    category: "Government service · MTX Group",
    title: "IN SOS InBiz",
    summary: "Modernisation of Indiana Secretary of State business services using Angular.",
    contribution: "Figma wireframes · UI modernisation · Angular",
    context: "Worked on modernising IN SOS InBiz screens, translating requirements into clearer screen layouts and frontend implementation.",
    design: "Created user flows, wireframes and screen mockups to structure the updated experience.",
    development: "Modernised interface screens using Angular and collaborated with backend and QA teams on integration and cross-browser fixes.",
    outcome: "Improved load time by up to 50% and reduced delivery time by up to 60%.",
    stack: ["Figma", "Angular", "HTML", "SCSS", "REST APIs"],
  },
  {
    id: "lernlupe",
    category: "Education SaaS · Arcadix Infotech",
    title: "Lernlupe",
    summary: "Responsive education SaaS interfaces developed for European markets.",
    contribution: "Figma mockups · Responsive UI · React",
    context: "Worked on Lernlupe, an education SaaS product serving European markets.",
    design: "Created Figma mockups from product requirements and helped establish shared responsive layout patterns.",
    development: "Built responsive HTML, SCSS and React.js components, checking layouts across breakpoints and browsers.",
    outcome: "Contributed reusable interface patterns and consistent responsive behaviour across the product.",
    stack: ["Figma", "React", "HTML", "SCSS", "JavaScript"],
  },
  {
    id: "sa-health",
    category: "Public health · MTX Group",
    title: "SA Health — COVID Case Tracking",
    summary: "Public-health case tracking interfaces developed during the COVID response.",
    contribution: "UI/UX design · Salesforce LWC",
    context: "Contributed to a public-health case tracking project as part of the MTX team.",
    design: "Worked on interface design and user experience for case tracking workflows.",
    development: "Contributed to frontend implementation using Salesforce Lightning Web Components.",
    outcome: "Delivered as part of the team's public-health digital service work.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS"],
  },
];
