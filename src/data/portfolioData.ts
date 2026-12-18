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
  stack: string[];
  screenshots?: { desktop: string; mobile: string };
}
export const PROJECTS: CaseStudy[] = [
  {
    id: "in-sos-inbiz",
    category: "Government service · MTX Group",
    title: "Indiana Secretary of State's Business Services Division - InBiz BSD",
    summary:
      "Modernisation of Indiana Secretary of State business services using Angular.",
    contribution: "Figma wireframes · UI modernisation · Angular",
    context:
      "Worked on modernising IN SOS InBiz screens, translating requirements into clearer layouts and frontend implementation.",
    design:
      "Created user flows, wireframes and screen mockups to structure the updated experience.",
    development:
      "Modernised interface screens using Angular and collaborated with backend and QA teams on integration and cross-browser fixes.",
    outcome:
      "Improved load time by up to 50% and reduced delivery time by up to 60%.",
    stack: ["Figma", "Angular", "HTML", "SCSS", "REST APIs"],
    screenshots: {
      desktop: "/images/projects/in-sos/insos-desktop.webp",
      mobile: "/images/projects/in-sos/insos-desktop.webp",
    },
  },
  {
    id: "nyc-mycity",
    category: "Public sector · MTX Group",
    title: "NYC MyCity Child Care",
    summary:
      "A city-services portal bringing public information and digital service journeys together.",
    contribution: "User flows · Figma UI · Salesforce LWC",
    context:
      "One of five US government portal projects in the MTX Group portfolio.",
    design:
      "Worked on user flows, wireframes, mockups and prototypes to make complex requirements easier to understand.",
    development:
      "Contributed frontend implementation with reusable Salesforce Lightning Web Components and SLDS.",
    outcome: "Part of a portfolio of public portals serving 1M+ users.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS"],
    screenshots: {
      desktop: "/images/projects/nyc-mycity/nyc-mycity-desktop.jpg",
      mobile: "/images/projects/nyc-mycity/nyc-mycity-mobile.jpg",
    },
  },
    {
    id: "nyc-dcas",
    category: "Public sector · MTX Group",
    title: "NYC DCAS",
    summary:
      "A public-sector digital portal built to support clear and consistent service interactions.",
    contribution: "User flows · Figma UI · Salesforce LWC",
    context:
      "Contributed as part of the five-portal US government programme at MTX Group.",
    design:
      "Created and refined user flows, wireframes, Figma mockups and prototypes with the project team.",
    development:
      "Contributed frontend UI development using Salesforce Lightning Web Components and SLDS.",
    outcome: "Part of a public-sector platform portfolio serving 1M+ users.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS"],
    screenshots: {
      desktop: "/images/projects/nyc-dcas/dcas-desktop.webp",
      mobile: "/images/projects/nyc-dcas/dcas-mobile.webp",
    },
  },
  {
    id: "mo-pro",
    category: "Public sector · MTX Group",
    title: "Missouri Division of Professional Registration (MOPRO)",
    summary:
      "A government digital experience focused on making public services easier to navigate.",
    contribution: "User flows · Figma UI · Salesforce LWC",
    context:
      "Part of the five US government portals delivered with the MTX Group team.",
    design:
      "Contributed user flows, wireframes, Figma mockups and prototypes based on project requirements.",
    development:
      "Built and refined responsive UI components using Salesforce Lightning Web Components and SLDS.",
    outcome:
      "Contributed to public-facing portals serving 1M+ users across the programme.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS"],
    screenshots: {
      desktop: "/images/projects/mo-pro/mopro.mo.gov_desktop.webp",
      mobile: "/images/projects/mo-pro/mopro.mo.gov_mobile.webp",
    },
  },
  {
    id: "ma-dese",
    category: "Public sector · MTX Group",
    title: "Massachusetts Department of Elementary and Secondary Education (DESE)",
    summary:
      "A public-sector portal shaped around clear information and practical user workflows.",
    contribution: "User flows · Figma UI · Salesforce LWC",
    context:
      "One of five US government portals supported during the MTX Group engagement.",
    design:
      "Worked on user flows, wireframes, mockups and prototypes to translate requirements into usable screens.",
    development:
      "Contributed frontend UI implementation and reusable Lightning Web Components using SLDS.",
    outcome:
      "Part of a multi-portal public-sector programme serving 1M+ users.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS"],
    screenshots: {
      desktop: "/images/projects/ma-dese/dese-desktop.webp",
      mobile: "/images/projects/ma-dese/dese-mobile.webp",
    },
  },
  {
    id: "sa-health",
    category: "Public health · MTX Group",
    title: "South Australia Dept of Health — COVID Case Tracking",
    summary:
      "Public-health case tracking interfaces developed during the COVID response.",
    contribution: "UI/UX design · Salesforce LWC",
    context:
      "Contributed to a public-health case tracking project as part of the MTX team.",
    design:
      "Worked on interface design and user experience for case tracking workflows.",
    development:
      "Contributed to frontend implementation using Salesforce Lightning Web Components.",
    outcome:
      "Delivered as part of the team’s public-health digital service work.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS"],
  },
  {
    id: "vt-tvrs",
    category: "Vermont Department of Health · MTX Group",
    title: "Vermont TVRS — COVID-19 Vaccine Registration",
    summary:
      "A self-registration application that helped Vermonters create an account, find vaccination clinics and book COVID-19 vaccine appointments online.",
    contribution: "User flows · Figma UI · Salesforce LWC",
    context:
      "A public-facing digital service for the Vermont Department of Health, built to make COVID-19 vaccination appointment registration available online.",
    design:
      "Contributed to user flows, wireframes, Figma mockups and prototypes for a guided registration journey, helping users move from account setup and personal details to clinic selection and appointment booking.",
    development:
      "Built and refined frontend interfaces with reusable Salesforce Lightning Web Components and SLDS, supporting a clear, responsive appointment-registration experience.",
    outcome:
      "Supported a critical public-health journey by making vaccine registration and appointment scheduling accessible through a self-service online application; applied WCAG 2.1/2.2 accessibility practices.",
    stack: ["Figma", "Salesforce LWC", "SLDS", "HTML", "SCSS"],
    screenshots: {
      desktop: "/images/projects/vt-tvrs/vermont-desktop.webp",
      mobile: "/images/projects/vt-tvrs/vermont-mobile.webp",
    },
  },
  {
    id: "lernlupe",
    category: "Education SaaS · Arcadix Infotech",
    title: "Lernlupe - Swiss Digital Learning And Adaptive Assessment Platform",
    summary:
      "Responsive education SaaS interfaces developed for European markets.",
    contribution: "Figma mockups · Responsive UI · React",
    context:
      "Worked on Lernlupe, an education SaaS product serving European markets.",
    design:
      "Created Figma mockups from product requirements and helped establish shared responsive layout patterns.",
    development:
      "Built responsive HTML, SCSS and React.js components, checking layouts across breakpoints and browsers.",
    outcome:
      "Contributed reusable interface patterns and consistent responsive behaviour across the product.",
    stack: ["Figma", "React", "HTML", "SCSS", "JavaScript"],
    screenshots: {
      desktop: "/images/projects/lernlupe/lernlupe-desktop.webp",
      mobile: "/images/projects/lernlupe/lernlupe-desktop.webp",
    },
  },
];
