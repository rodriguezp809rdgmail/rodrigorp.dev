// Single source of truth for personal facts. Source: resume v6 (Oct 2026).
export const PROFILE = {
  name: 'Rodrigo Rodríguez',
  fullName: 'Rodrigo Rodríguez Paulino',
  role: 'Software Engineer',
  roles: ['Software Engineer', 'Senior Frontend Engineer', 'Full-Stack Developer', 'Angular · React · .NET'],
  pitch:
    'I build government platforms, ERPs and SaaS products that people use every day — from the architecture down to the last pixel.',
  location: 'Dominican Republic',
  availability: ['Remote', 'On-site in Dominican Republic', 'Open to relocation (visa sponsorship)'],
  email: 'rodrigorodpaulino809@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rodrigorodriguezpaulino',
  github: 'https://github.com/rodriguezp809rdgmail',
  source: 'https://github.com/rodriguezp809rdgmail/rodrigorp.dev',
  cv: '/Rodrigo-Rodriguez-CV.pdf',
  whatsapp: 'https://wa.me/18093764728',
  /** Scheduling link (e.g. https://cal.com/<user>/20min). Empty = the button is hidden. */
  calendar: '',
  formspree: 'https://formspree.io/f/mblkdrkj',
  site: 'https://www.rodrigorp.dev',
  /** One-glance summary for recruiters. Source: resume v6. */
  glance: [
    { k: 'Role', v: 'Software Engineer · Senior Frontend (Angular) · Full-stack (.NET)' },
    { k: 'Experience', v: '5+ years professional, plus 4 years of consulting' },
    { k: 'Time zone', v: 'UTC−4 (Dominican Republic): full overlap with US Eastern, works with US Pacific and EU afternoons' },
    { k: 'Languages', v: 'Spanish (native) · English (bilingual)' },
    { k: 'Work setup', v: 'Remote · On-site in Dominican Republic · Relocation with visa sponsorship' },
    { k: 'Core stack', v: 'Angular · React / Next.js · TypeScript · .NET · Node.js · PostgreSQL' },
  ],
  stats: [
    { value: '5+', label: 'years shipping production software' },
    { value: '200k', label: 'customer base on SaaS I built UI for' },
    { value: '500+', label: 'daily users on government apps' },
    { value: '14', label: 'projects, 6 for government' },
  ],
  about: [
    'Senior frontend engineer with 5+ years of professional experience in Angular and React with TypeScript, plus 4 years of earlier consulting work. Today I own the Angular frontend for passport-process digitization at the Ministry of Foreign Affairs of the Dominican Republic.',
    'I design frontend architecture on new projects — feature-based structure, feature-scoped services, clear API contracts — and I go full-stack when the product needs it: .NET modular monoliths, Node APIs, PostgreSQL and Supabase.',
    'I care about software that is still easy to change two years later: strict typing, small boundaries, tests where they pay off, and security and auditability designed in, not bolted on.',
  ],
  stack: [
    { group: 'Frontend', items: ['Angular (signals, standalone, RxJS)', 'React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'NgRx / Redux'] },
    { group: 'Backend', items: ['.NET / C#', 'Node.js / Express', 'REST & GraphQL', 'PostgreSQL', 'Supabase', 'Prisma / EF Core'] },
    { group: 'Delivery', items: ['Azure DevOps', 'GitHub Actions', 'Docker', 'Vercel · Netlify · Fly.io', 'Jasmine · Jest · Cypress · Playwright'] },
    { group: 'Also', items: ['Tauri (Rust)', 'Unity / C#', 'Flutter', 'Local LLMs (Ollama)', 'Figma'] },
  ],
  principles: [
    { title: 'Architecture first', text: 'Feature-based modules and feature-scoped services, so each new process ships without touching the others.' },
    { title: 'Contracts before code', text: 'I map the real process with the people who run it, then agree the API contract with backend so both sides work in parallel.' },
    { title: 'Secure by default', text: 'Multi-tenant isolation, PII masking, encrypted fields and tamper-evident audit logs where the domain needs them.' },
    { title: 'Ship it, measure it', text: 'CI/CD from day one, performance budgets, and tests where a regression would hurt.' },
  ],
  testimonials: [
    {
      quote: 'Rodrigo has been a key contributor to the development of CXGenies. His focus on scalability, efficiency, and code quality has significantly elevated the user experience across our platform.',
      name: 'Rainier Mallol', org: 'CXGenies', photo: '/img/people/rainier-mallol.jpg',
    },
    {
      quote: 'His work on the SGSC was instrumental in digitizing our internal processes. Rodrigo clearly understood our institutional needs and translated them into an efficient, professional interface.',
      name: 'Aneudy Leyba', org: 'Ministry of Industry & Commerce', photo: '/img/people/aneudy-leyba.jpg',
    },
    {
      quote: 'Professional, creative, and results-driven. Rodrigo improved our website’s performance and worked closely with our design team to deliver a flawless user experience.',
      name: 'Joel Peguero', org: 'Ocean Lea LLC', photo: '',
    },
  ],
};
