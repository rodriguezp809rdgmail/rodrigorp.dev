export type Category = 'personal' | 'client' | 'government';

export interface CaseStudy {
  problem: string;
  /** Architecture as layers, rendered as a flow diagram (left → right). */
  architecture: { layer: string; items: string[] }[];
  decisions: { title: string; text: string }[];
  hardParts: { title: string; text: string }[];
  outcome: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: Category;
  featured?: boolean;
  year: string;
  /** Tailwind-free accent used for gradients/glows. */
  accent: string;
  images: string[];
  /** Captioned demo recording (webm) and its poster frame. */
  video?: { src: string; poster: string };
  /** Screenshots use fictional demo data (shows a note under the gallery). */
  demoData?: boolean;
  summary: string;
  role: string;
  highlights: string[];
  tech: string[];
  status: string;
  live?: { url: string; label: string };
  caseStudy?: CaseStudy;
}

export const CATEGORY_LABEL: Record<Category, string> = {
  personal: 'Product',
  client: 'Client',
  government: 'Government',
};

const W = '/img/work/';
const seq = (prefix: string, names: string[]) => names.map((n, i) => `${W}${prefix}-0${i + 1}-${n}.jpg`);

export const PROJECTS: Project[] = [
  {
    slug: 'anima',
    title: 'ANIMA ERP',
    tagline: 'Public-sector ERP · Human Capital module',
    category: 'government',
    featured: true,
    year: '2026',
    accent: '#38bdf8',
    demoData: true,
    video: { src: '/video/anima-demo.webm', poster: '/video/anima-demo-poster.jpg' },
    images: seq('anima', ['dashboard-approvals', 'employee-directory', 'employee-file', 'org-structure', 'payroll-run', 'performance-evaluation']),
    summary:
      'A multi-tenant ERP designed for public institutions as a modern replacement for SAP. Its first pillar is Human Capital: employee records, org structure, personnel actions, payroll and evaluations — with security and auditability built in from day one.',
    role: 'Architecture and full-stack development: .NET modular monolith backend and Angular frontend.',
    highlights: [
      'Personnel actions with approval flow, segregation of duties and step-up re-authentication',
      'Probation, evaluations, leave, training, disciplinary cases, workplace safety and recruitment',
      'PII masking, encrypted columns and a tamper-evident audit log',
      'Also: payroll, finance, procurement, inventory and a pivot-table reports engine',
    ],
    tech: ['.NET 10', 'CQRS', 'EF Core', 'PostgreSQL', 'Angular 20', 'Signals', 'Zoneless', 'Tailwind 4', 'xUnit'],
    status: 'Advanced prototype · live walkthrough on request',
    caseStudy: {
      problem:
        'Public institutions run HR and payroll on legacy SAP installs that are expensive, slow to change and hard to audit. Every personnel action — an appointment, a transfer, a promotion — is a legal act that must be traceable, approved by the right person, and protect sensitive personal data.',
      architecture: [
        { layer: 'Client', items: ['Angular 20 (zoneless, signals)', 'Feature-based routes', 'Role-aware navigation'] },
        { layer: 'API', items: ['.NET 10 minimal APIs', 'CQRS handlers + Result<T>', 'Federated login → own JWT'] },
        { layer: 'Modules', items: ['Human Capital', 'Payroll', 'Finance', 'Procurement', 'Inventory', 'Projects'] },
        { layer: 'Data', items: ['PostgreSQL / EF Core', 'Global tenant filter', 'Encrypted columns', 'Hash-chained audit log'] },
      ],
      decisions: [
        { title: 'Modular monolith, not microservices', text: 'Six business modules with hard boundaries in one deployable. Teams get clean ownership without paying the distributed-systems tax a ministry cannot staff.' },
        { title: 'Multi-tenant from the first table', text: 'A global query filter scopes every read to the caller’s institution, so isolation does not depend on each developer remembering a WHERE clause.' },
        { title: 'Separation of duties in the domain', text: 'Whoever proposes a personnel action can never approve it, and approvals require step-up re-authentication. The rule lives in the handler, not in the UI.' },
        { title: 'Privacy by design', text: 'National ID and other PII are masked unless the user holds an explicit permission; health and disciplinary fields are encrypted at rest with AES-256-GCM.' },
      ],
      hardParts: [
        { title: 'Proving nothing was altered', text: 'The audit log is append-only and every entry hashes the previous one (SHA-256). An integrity check walks the chain and flags any tampering.' },
        { title: 'Replacing SAP without a big bang', text: 'A strangler-style import path brings data over module by module. The payroll engine was validated against a real legacy run, matching to the cent.' },
      ],
      outcome: [
        'HR, payroll, finance, procurement and inventory modules running end to end',
        'Approval inbox, employee self-service and an executive reports engine',
        'Security features a public auditor can actually verify',
      ],
    },
  },
  {
    slug: 'selem',
    title: 'SELEM',
    tagline: 'Hotel & rentals management for a real business',
    category: 'client',
    featured: true,
    year: '2026',
    accent: '#a3e635',
    demoData: true,
    video: { src: '/video/selem-demo.webm', poster: '/video/selem-demo-poster.jpg' },
    images: seq('selem', ['room-board', 'checkin', 'housekeeping-mobile', 'fiscal-invoice', 'payroll', 'financial-report']),
    summary:
      'An operations system for a hotel in the Dominican Republic that also runs the owner’s rental building. It replaced paper and spreadsheets for the front desk, housekeeping, billing, payroll and the owner’s reporting.',
    role: 'Sole developer: requirements with the owner, full-stack build, deployment and ongoing support.',
    highlights: [
      'Live room board with hourly/overnight rates and overtime charges',
      'One-tap housekeeping PWA updated in real time',
      'Tax invoices (NCF/ITBIS) in RD$/US$, payroll with advances, financial reports',
      'Approval workflow and anti-theft controls for the front desk',
    ],
    tech: ['React', 'Vite', 'TanStack Query', 'Tailwind', 'Node / Express', 'Prisma', 'PostgreSQL', 'SSE', 'Fly.io', 'Vitest'],
    status: 'In daily use by the client · private',
    caseStudy: {
      problem:
        'A busy hotel ran on paper notebooks: rooms were rented by the hour, cleaning status was shouted across the hallway, and cash at shift change could not be reconciled. The owner had no reliable numbers and no way to know if rooms were being sold off the books.',
      architecture: [
        { layer: 'Devices', items: ['Front-desk web app', 'Housekeeping PWA (phone)', 'Owner dashboard'] },
        { layer: 'API', items: ['Node + Express (TypeScript)', 'Role-based auth (JWT)', 'Server-Sent Events'] },
        { layer: 'Domain', items: ['Stays & rates', 'Billing (NCF/ITBIS)', 'Payroll', 'Cash & approvals'] },
        { layer: 'Infra', items: ['PostgreSQL (Prisma)', 'Fly.io container', 'Backups every 6h'] },
      ],
      decisions: [
        { title: 'Real time without websockets', text: 'Server-Sent Events push room changes to every screen. One-directional, works through proxies, and is trivial to reconnect.' },
        { title: 'One tap for housekeeping', text: 'Staff are not office workers: tap once to start a room, tap again when it is clean. The front desk sees it instantly.' },
        { title: 'Edits need approval', text: 'Front-desk changes to money are created as pending requests that the admin approves, so nothing disappears quietly.' },
        { title: 'Blind cash count', text: 'At shift close the receptionist counts cash without seeing the expected total; the system computes the difference and flags it for the owner.' },
      ],
      hardParts: [
        { title: 'Big PDFs on a tiny server', text: 'Payroll slips and executive reports are generated in bounded batches so a small VM never runs out of memory.' },
        { title: 'Testing what touches money', text: 'Integration tests run against a real PostgreSQL in CI (Vitest + Supertest), because mocks would hide the bugs that matter here.' },
      ],
      outcome: [
        'Used every day by front desk, housekeeping and the owner',
        'Monthly reconciliation and executive report generated in one click',
        'Front-desk leakage made visible through counts, approvals and alerts',
      ],
    },
  },
  {
    slug: 'vuc',
    title: 'VUC Platform',
    tagline: 'Government digital services suite · BPMN workflow designer',
    category: 'government',
    featured: true,
    year: '2026',
    accent: '#60a5fa',
    images: [],
    summary:
      'A suite that lets government institutions model, publish and run citizen procedures end to end: a visual BPMN workflow designer, a service catalog, a regulations and fees repository, a notifications hub and a digital-identity login.',
    role: 'Front-End developer across the suite — workflow designer, back-office and citizen front office — plus technical specs for the backend team.',
    highlights: [
      'Visual BPMN designer with restricted palette, preflight validation, compiler and simulator',
      'Monitoring dashboards, instance detail and SLA tracking',
      'Configurable tool registry: fee calculation, document generation, data confirmation',
      'Digital-identity login translated into 13 languages',
    ],
    tech: ['Angular 18', 'Signals + OnPush', 'bpmn-js', 'RxJS', 'Tailwind', 'Transloco', 'Azure DevOps'],
    status: 'In use · not public',
    caseStudy: {
      problem:
        'Each citizen procedure (a permit, a certificate, a payment) was hand-built per institution. Analysts needed to design a process visually and publish it to an execution engine — without being able to publish something the engine cannot run.',
      architecture: [
        { layer: 'Design', items: ['BPMN designer (bpmn-js)', 'Restricted palette', 'Task metadata panel'] },
        { layer: 'Verify', items: ['Preflight checker', 'Simulator', 'Compiler → step definitions'] },
        { layer: 'Run', items: ['Workflow engine (backend)', 'Service studio', 'Notifications'] },
        { layer: 'Operate', items: ['Monitoring', 'SLA timers', 'Citizen front office'] },
      ],
      decisions: [
        { title: 'The palette only offers what the engine runs', text: 'Each shape maps to one supported step type, and new types are feature-detected from the engine’s metadata — so the UI can never get ahead of the backend.' },
        { title: 'A preflight checker, not just a linter', text: 'Coded validation rules catch unreachable nodes, unconfigured gateways and topologies that would break joins; publishing escalates warnings into errors.' },
        { title: 'Treat the emitted JSON as a contract', text: 'The compiler’s output is frozen and versioned with the backend team; changing a step-type string would silently break every running process.' },
        { title: 'Signals + OnPush everywhere it pays', text: 'Migrated 17 views to signals and OnPush, unified loading/empty/error states and pagination into shared components.' },
      ],
      hardParts: [
        { title: 'Polling that respects the user', text: 'A shared visibility- and idle-aware polling utility pauses when the tab is hidden or idle — removing roughly 160 background requests per hour per open tab.' },
        { title: 'Simulating like the engine', text: 'The in-editor simulator uses the same token-count join semantics as the engine, so what analysts test is what runs.' },
      ],
      outcome: [
        'Analysts design, validate, simulate and publish procedures without developer help',
        'Server-side pagination and mobile layouts for operators',
        '700+ frontend unit tests green on the designer',
      ],
    },
  },
  {
    slug: 'heimo',
    title: 'HEIMO',
    tagline: 'Desktop + web tactical companion · in production',
    category: 'personal',
    featured: true,
    year: '2026',
    accent: '#f97316',
    images: [`${W}heimo-dashboard.jpg`],
    summary:
      'A desktop and web app to plan, run and debrief squad operations in Star Citizen. An always-on-top HUD floats over the game and gives each player orders for their role, driven by global hotkeys.',
    role: 'Sole developer: product, architecture, frontend, Rust desktop shell, database and releases.',
    highlights: [
      'Always-on-top mission HUD with global hotkeys and signed auto-updates',
      'Realtime squad presence and threats with row-level security',
      'Game-log event engine and rules-based alerts',
      '3D system map, crafting analysis with live market prices, Google Calendar sync',
    ],
    tech: ['Next.js 16', 'React 19', 'Server Components', 'Tauri 2 (Rust)', 'Supabase', 'three.js', 'Vitest'],
    status: 'In production · v0.28',
    live: { url: 'https://heimo.app', label: 'heimo.app' },
    caseStudy: {
      problem:
        'Squads coordinate over voice, but nobody tracks who is in which role, what phase the operation is in, or what the leader just ordered. Alt-tabbing out of the game to check a website is not an option mid-fight.',
      architecture: [
        { layer: 'Game', items: ['Game log file', 'Global hotkeys'] },
        { layer: 'Desktop', items: ['Tauri 2 (Rust)', 'Event engine → typed events', 'Overlay HUD window'] },
        { layer: 'Web', items: ['Next.js 16 (RSC + Server Actions)', 'Rules engine for alerts', '3D map (three.js)'] },
        { layer: 'Backend', items: ['Supabase Postgres', 'Row-Level Security', 'Realtime'] },
      ],
      decisions: [
        { title: 'One codebase, two shells', text: 'The same Next.js app runs in the browser and inside Tauri; desktop-only features sit behind capability checks and degrade visibly on the web.' },
        { title: 'Security in the database', text: 'Access rules are Postgres Row-Level Security policies; the service key never reaches the browser.' },
        { title: 'Server Components by default', text: 'Data is read on the server behind a single facade; the client bundle only carries what is interactive.' },
        { title: 'Pure, testable engines', text: 'The alert rules engine and voice scheduler are framework-free TypeScript with scenario tests.' },
      ],
      hardParts: [
        { title: 'Reading the game in real time', text: 'The Rust side tails the game log, turns raw lines into typed events, and a rules engine raises prioritised, de-duplicated alerts.' },
        { title: 'Shipping a desktop app solo', text: 'CI builds installers and Ed25519-signed auto-updates, so every player gets fixes without reinstalling.' },
      ],
      outcome: [
        'In production at heimo.app with desktop releases',
        '780+ commits, 110+ database migrations, 80+ test files',
        'UI in English, Spanish and Finnish',
      ],
    },
  },
  {
    slug: 'claridad',
    title: 'CLARIDAD',
    tagline: 'Freedom-of-information request management',
    category: 'government',
    featured: true,
    year: '2026',
    accent: '#4ade80',
    demoData: true,
    video: { src: '/video/claridad-demo.webm', poster: '/video/claridad-demo-poster.jpg' },
    images: seq('claridad', ['inbox', 'case-file', 'approval', 'dashboard', 'intake-form']),
    summary:
      'A multi-institution platform for access-to-information offices: intake, assignment, collaboration between units, approval and the official response to every citizen request — inside the legal deadline.',
    role: 'Full-stack development: modular .NET backend and Angular frontend.',
    highlights: [
      'Tenant isolation enforced in 4 layers',
      'Case files with timeline, duplicate detection and SHA-256 hashed documents',
      'Approval state machine and 15-business-day legal deadline tracking',
      'Append-only audit log and architecture tests',
    ],
    tech: ['.NET 10', 'EF Core', 'Angular 18', 'Signals', 'Tailwind'],
    status: 'Phases 1–5 complete · not public',
    caseStudy: {
      problem:
        'By law, every public institution must answer information requests within 15 business days. Requests arrived by portal, email, phone and in person, bounced between departments, and deadlines were tracked on spreadsheets.',
      architecture: [
        { layer: 'Intake', items: ['Portal reference', 'Email / phone / in person', 'Duplicate detection'] },
        { layer: 'Workflow', items: ['8-step state machine', 'Assignment & delegation', 'Multi-unit collaboration'] },
        { layer: 'Response', items: ['Drafts compiled from units', 'Approval by a different user', 'Notification & closure'] },
        { layer: 'Trust', items: ['Tenant isolation (4 layers)', 'SHA-256 document hashes', 'Append-only audit'] },
      ],
      decisions: [
        { title: 'An explicit state machine', text: 'Every request moves through eight named steps with guarded transitions; closed files become read-only and can only be reopened or appealed with permission.' },
        { title: 'Deadlines are first-class', text: 'Business-day legal deadlines are computed for every case and surfaced as on-time, at-risk or overdue across inboxes and dashboards.' },
        { title: 'Architecture tests', text: 'Module boundaries are enforced by tests, so the codebase cannot slowly turn into a ball of mud.' },
      ],
      hardParts: [
        { title: 'Isolation you can prove', text: 'Tenant isolation is enforced at four separate layers, so a bug in any single one still cannot leak one institution’s requests to another.' },
      ],
      outcome: ['Phases 1–5 delivered end to end', 'Inbox, case file, approvals, templates, reports and audit'],
    },
  },
  {
    slug: 'qa-panel',
    title: 'AI E2E Test Panel',
    tagline: 'QA writes tests in plain language; an AI agent does the rest',
    category: 'government',
    year: '2026',
    accent: '#fb923c',
    images: [],
    summary:
      'A web panel that lets QA analysts who don’t code describe a test in plain language, have an AI agent write and verify it in a real browser, open it as a Pull Request and run it in CI with one click.',
    role: 'Design and full-stack development: Angular panel, .NET API and Node agent.',
    highlights: [
      'AI test generation verified against a live browser (Playwright MCP + tool calling)',
      'One-click pipeline runs with live status, HTML report, trace and video',
      'Per-feature selective PR gate and “create bug” on failure',
      'Hexagonal .NET API with SSE and OpenTelemetry',
    ],
    tech: ['Angular 20', '.NET 10', 'Node', 'Playwright MCP', 'OpenAI', 'Azure DevOps API'],
    status: 'Validated against a real QA environment · internal',
  },
  {
    slug: 'bot-factory',
    title: 'Bot Factory',
    tagline: 'Voice & chat assistants for citizen services',
    category: 'government',
    year: '2026',
    accent: '#f472b6',
    images: [],
    summary:
      'A multi-tenant platform for conversational bots with knowledge bases, real-time voice and LLMs. Citizens check the status of their procedures and fill forms just by talking.',
    role: 'Built citizen journeys: status lookup, identity login and guided form filling.',
    highlights: [
      'Real-time voice agents and chat',
      'Per-tenant knowledge base',
      'Anonymous by default; digital-identity login only when needed',
      'Guided, field-by-field form filling with explicit confirmation',
    ],
    tech: ['.NET', 'Angular', 'LiveKit', 'SQL Server', 'Redis', 'Docker', 'Azure'],
    status: 'Deployed for government institutions',
  },
  {
    slug: 'medfam',
    title: 'MedFam',
    tagline: 'Clinical records PWA for private practices',
    category: 'personal',
    year: '2026',
    accent: '#fb7185',
    images: [],
    summary:
      'A PWA for family medicine and nutrition practices: patient records, consultations, weight/BMI trends, prescriptions, meal plans, medication inventory and billing.',
    role: 'Sole developer: product design, frontend, database security and edge functions.',
    highlights: [
      'Immutable consultation records and structured history',
      'Medication inventory with barcode scanner',
      'Multi-clinic tenancy and Stripe subscriptions',
      'Per-clinic audit log and ⌘K command palette',
    ],
    tech: ['React 19', 'Vite', 'TypeScript', 'PWA', 'Supabase (RLS)', 'Stripe'],
    status: 'Advanced prototype',
  },
  {
    slug: 'edi',
    title: 'EDI',
    tagline: '100% local AI voice assistant',
    category: 'personal',
    year: '2026',
    accent: '#a78bfa',
    images: [],
    summary:
      'A personal assistant that runs entirely on the local machine: it talks by text and voice, keeps long-term semantic memory, uses tools and learns from its mistakes.',
    role: 'Sole developer.',
    highlights: ['Streaming chat on a local LLM', 'Semantic long-term memory', 'Voice in/out with wake word', 'Latency benchmarks and identity evals'],
    tech: ['Python', 'Ollama', 'Whisper', 'Piper', 'Embeddings', 'pytest'],
    status: 'Working locally',
  },
  {
    slug: 'domicode',
    title: 'DomiCode',
    tagline: 'AI-native code editor with structural RAG',
    category: 'personal',
    year: '2026',
    accent: '#22d3ee',
    images: [],
    summary:
      'An experimental desktop IDE that indexes a codebase with tree-sitter and a vector store, so the AI assistant answers with real context from the project.',
    role: 'Sole developer.',
    highlights: ['Monaco editor with AI side panel', 'tree-sitter parsing + LanceDB vectors + full-text search', 'Local (Ollama) or cloud models'],
    tech: ['Electron', 'React', 'Monaco', 'tree-sitter', 'LanceDB', 'Ollama'],
    status: 'Prototype',
  },
  {
    slug: 'coop-rpg',
    title: 'Co-op RPG',
    tagline: 'Pixel-art co-op life-sim · work in progress',
    category: 'personal',
    year: '2026',
    accent: '#fbbf24',
    images: [`${W}coop-rpg-shop.jpg`, `${W}coop-rpg-dialogue.jpg`, `${W}coop-rpg-inventory.jpg`],
    summary:
      'A top-down 2D RPG for up to 4 players in a simulated medieval village with a closed economy, trades, needs and relationships.',
    role: 'Sole developer: gameplay systems, networking, UI and tooling.',
    highlights: ['Online co-op with Netcode + Relay', 'Simulated village economy and shops', 'Dialogue with choices', '1,100+ commits with automated tests'],
    tech: ['Unity 6', 'C#', 'URP 2D', 'Netcode for GameObjects'],
    status: 'In development',
  },
  {
    slug: 'cxgenies',
    title: 'CXGENIES',
    tagline: 'AI-powered customer-experience SaaS',
    category: 'client',
    year: '2024–26',
    accent: '#818cf8',
    images: [`${W}cxgenies-dashboard.jpg`, `${W}cxgenies-website.jpg`],
    summary:
      'A customer experience and quality management platform powered by AI: it centralizes multichannel data, automates quality evaluations, computes CSAT and NPS and generates prioritized action plans.',
    role: 'Led front-end development: dashboards, dynamic forms, smart filters, metric visualizations, PDF reports and i18n. Also prototyped the Flutter mobile client.',
    highlights: ['40+ reusable components', 'NPS / CSAT / compliance dashboards', 'Automatic PDF reports', 'Platform serving a base of 200,000 customers'],
    tech: ['Angular', 'React', 'Next.js', 'Tailwind', 'Chart.js', 'Flutter'],
    status: 'In production',
    live: { url: 'https://app.cxgenies.com/#/login', label: 'cxgenies.com' },
  },
  {
    slug: 'sgsc',
    title: 'SGSC',
    tagline: 'Citizen request management · digital signature',
    category: 'government',
    year: '2021',
    accent: '#94a3b8',
    images: [`${W}sgsc-dashboard.jpg`],
    summary:
      'Centralizes and automates citizen requests received through the national portal: assignment, internal communication, real-time tracking and official responses.',
    role: 'Front-End development: reusable components, smart forms, workflow validation, notifications, PDF templates and digital signature.',
    highlights: ['Full traceability per request', 'Legal department integration', 'PDF templates and digital signature'],
    tech: ['React', 'Angular', 'TypeScript', 'Tailwind', 'PDFMake'],
    status: 'In use · not public',
  },
  {
    slug: 'ocean-lea',
    title: 'Ocean Lea',
    tagline: 'Residential renovation platform (US)',
    category: 'client',
    year: '2022–23',
    accent: '#67e8f9',
    images: [`${W}oceanlea-home.jpg`],
    summary: 'Web platform for a US luxury residential remodeling company focused on transparent billing and client communication.',
    role: 'Remote Front-End Developer: performance, dynamic components, responsive design and QA with Jasmine and Cypress.',
    highlights: ['Faster page loads with React / Next.js', 'Responsive, brand-aligned UI', 'Automated tests and CI/CD'],
    tech: ['Angular', 'React', 'Next.js', 'Jasmine', 'Cypress'],
    status: 'Delivered · 2022–23',
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find(p => p.slug === slug);
