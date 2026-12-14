// Source: "Rodrigo Rodriguez Paulino Resume v6" (Oct 2026). Keep in sync with the CV.
export interface Job {
  title: string;
  company: string;
  location: string;
  dates: string;
  summary?: string;
  bullets: string[];
  stack: string[];
}

export const JOBS: Job[] = [
  {
    title: 'Software Engineer',
    company: 'Ministry of Foreign Affairs (MIREX)',
    location: 'Dominican Republic · Remote',
    dates: 'Oct 2026 – Present',
    summary: 'Information Systems Administrator at the Directorate of Information and Communication Technology (DTIC).',
    bullets: [
      'Own the Angular frontend for the digitization of several passport application processes, from multi-step forms with validation to the review and approval screens staff use daily.',
      'Designed the frontend architecture: feature-based modules and feature-scoped services per process, so each new process ships without touching the others.',
      'Map each paper process with the departments that run it and turn it into requirements before building.',
      'Define the REST API contracts (data per step, statuses, error cases) with the backend engineer so both sides work in parallel.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'REST (.NET)', 'Git', 'Agile'],
  },
  {
    title: 'Software Engineer',
    company: 'Ministry of Housing and Buildings (MIVED)',
    location: 'Dominican Republic · Remote',
    dates: 'Mar 2026 – Sep 2026',
    summary: 'Public-sector digital transformation for housing and urban development.',
    bullets: [
      'Delivered critical applications used by 500+ daily active users, building high-performance SPAs with Angular 17+ and React 18+.',
      'Cut deployment time in half by owning the end-to-end CI/CD lifecycle in Azure DevOps.',
      'Set up Git workflows for the team for smoother collaboration and faster cycles.',
      'Enforced strict TypeScript for maintainability, reducing runtime errors.',
    ],
    stack: ['Angular', 'React', 'TypeScript', 'Tailwind CSS', 'Azure DevOps', 'Scrum'],
  },
  {
    title: 'Frontend Engineer',
    company: 'CXGenies',
    location: 'Dominican Republic · Remote',
    dates: 'Jan 2024 – Aug 2026',
    summary: 'AI-driven platform that analyzes customer interactions and automates quality assessments.',
    bullets: [
      'Implemented 40+ modular Angular 17, React 19 and Next.js components for a SaaS platform used by 200,000 customers.',
      'Reduced deployment time by integrating Tailwind CSS and Next.js into the core CRM platform.',
      'Built a TypeScript/Node API layer between frontend and backend, reducing integration bugs.',
      'Implemented CI/CD pipelines with Azure DevOps to ship faster with fewer errors.',
    ],
    stack: ['React', 'Next.js', 'Angular', 'Node.js', 'Flutter', 'MongoDB', 'NgRx'],
  },
  {
    title: 'Frontend Developer',
    company: 'Ocean Lea LLC',
    location: 'United States · Remote',
    dates: 'Jan 2022 – Dec 2023',
    summary: 'Luxury residential remodeling company in the US.',
    bullets: [
      'Improved page load times of the client platform using React and Next.js.',
      'Built a responsive, dynamic interface with Angular and TypeScript.',
      'Ran QA with Jasmine and Cypress; set up CI/CD in Azure DevOps.',
    ],
    stack: ['Angular', 'React', 'Next.js', 'Jasmine', 'Cypress', 'Azure DevOps'],
  },
  {
    title: 'Frontend Developer',
    company: 'Ministry of Industry, Commerce and MSMEs (MICM)',
    location: 'Dominican Republic',
    dates: '2021',
    bullets: ['Frontend for the Citizen Request Management System (SGSC), digitizing processes previously handled on paper.'],
    stack: ['React', 'Angular', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Software Development Consultant',
    company: 'Independent',
    location: 'Dominican Republic',
    dates: '2016 – 2020',
    bullets: [],
    stack: ['JavaScript', 'Angular', 'React', 'C# / .NET', 'Node.js', 'MySQL', 'Firebase'],
  },
];

export const EDUCATION = {
  degree: "Bachelor's in Software Engineering",
  school: 'Dominican University O&M',
  place: 'La Romana, Dominican Republic',
  languages: 'Spanish (native) · English (bilingual)',
};
