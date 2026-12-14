import { LangCode } from './lang';

const EN = {
  nav: { work: 'Work', experience: 'Experience', about: 'About', contact: 'Contact', search: 'Search', cv: 'Download CV', skip: 'Skip to content', menu: 'Menu', palette: 'Open command palette', main: 'Main', homeLink: 'rodrigorp.dev — home', close: 'Close' },
  hero: { open: 'Open to new opportunities · Remote · DR · Relocation', viewWork: 'View my work →', contact: 'Contact', now: 'Now', stack: 'Stack', scroll: 'SCROLL ↓', portrait: 'Portrait of Rodrigo Rodríguez' },
  marquee: 'Organizations I’ve worked with',
  glance: { eyebrow: 'For recruiters', title: 'At a glance', call: 'Schedule a 20-min call', whatsapp: 'WhatsApp', email: 'Email me', waText: 'Hi Rodrigo, I saw your portfolio and would like to talk about an opportunity.' },
  work: {
    eyebrow: 'Selected work', title: 'Things I’ve built,', titleHi: 'from production to prototypes',
    intro: 'Most of my professional work is private. These are case studies with fictional data — I’m happy to give a live walkthrough in an interview.',
    more: 'More projects', filter: 'Filter projects', all: 'All', caseStudy: 'Case study', tech: 'Tech', screenshot: 'screenshot', video: 'Video',
  },
  category: { personal: 'Product', client: 'Client', government: 'Government' },
  exp: { eyebrow: 'Experience', title: 'Where I’ve', titleHi: 'shipped', stack: 'Stack' },
  about: { eyebrow: 'About', title: 'Angular first,', titleHi: 'full-stack', titleEnd: 'when the product needs it', how: 'How I work' },
  testimonials: { eyebrow: 'Kind words', title: 'What people I’ve worked with say' },
  contact: {
    eyebrow: 'Contact', title: 'Let’s build something', titleHi: 'people use every day.',
    text: 'I’m open to new opportunities as a Software Engineer: remote, on-site in the Dominican Republic, or relocation with visa sponsorship.',
    copy: 'Click to copy', copied: 'Copied to clipboard ✓', cv: 'CV (PDF) ↓',
    name: 'Name', email: 'Email', company: 'Company', optional: '(optional)', message: 'Message',
    send: 'Send message', sending: 'Sending…', sentTitle: 'Message sent.', sentText: 'Thanks — I’ll get back to you soon.',
    invalid: 'Please fill in your name, a valid email and a message.', failed: 'Couldn’t send right now. Please email me directly at',
  },
  cs: {
    back: '← All projects', visit: 'Visit', walkthrough: 'Ask me for a walkthrough', demo: 'Demo video', demoNote: 'Silent walkthrough with captions · fictional demo data.', zoom: 'Open image full screen', show: 'Show screenshot',
    fictional: 'Screens shown with fictional demo data.', role: 'My role', stack: 'Stack', problem: 'The problem', architecture: 'Architecture',
    decisions: 'Key decisions', hard: 'Hard parts', outcome: 'Outcome', highlights: 'Highlights', next: 'Next project',
    like: 'Like what you see?', talk: 'Let’s talk.', contactMe: 'Contact me', cv: 'Download CV', notFound: 'Project not found', seeAll: 'See all projects',
  },
  footer: 'Built with Angular 21, signals and a hand-written WebGL shader.',
  palette: {
    placeholder: 'Jump to a project, section or action…', search: 'Search commands', none: 'No results',
    section: 'Section', caseStudy: 'Case study', project: 'Project', action: 'Action', link: 'Link',
    cv: 'Download CV (PDF)', copy: 'Copy email address', linkedin: 'Open LinkedIn', github: 'Open GitHub', lang: 'Ver en español',
  },
  meta: {
    title: 'Rodrigo Rodríguez — Software Engineer · Angular, React & .NET',
    description: 'Rodrigo Rodríguez — Software Engineer from the Dominican Republic. Angular, React and .NET. Government platforms, ERPs and SaaS products. Open to remote, on-site in DR and relocation.',
    og: 'Rodrigo Rodríguez — Software Engineer',
  },
};

export type Ui = typeof EN;

const ES: Ui = {
  nav: { work: 'Proyectos', experience: 'Experiencia', about: 'Sobre mí', contact: 'Contacto', search: 'Buscar', cv: 'Descargar CV', skip: 'Ir al contenido', menu: 'Menú', palette: 'Abrir paleta de comandos', main: 'Principal', homeLink: 'rodrigorp.dev — inicio', close: 'Cerrar' },
  hero: { open: 'Abierto a nuevas oportunidades · Remoto · RD · Reubicación', viewWork: 'Ver mi trabajo →', contact: 'Contacto', now: 'Ahora', stack: 'Stack', scroll: 'BAJAR ↓', portrait: 'Retrato de Rodrigo Rodríguez' },
  marquee: 'Organizaciones con las que he trabajado',
  glance: { eyebrow: 'Para reclutadores', title: 'De un vistazo', call: 'Agendar llamada de 20 min', whatsapp: 'WhatsApp', email: 'Escríbeme', waText: 'Hola Rodrigo, vi tu portafolio y me gustaría hablar sobre una oportunidad.' },
  work: {
    eyebrow: 'Trabajo destacado', title: 'Cosas que he construido,', titleHi: 'de producción a prototipos',
    intro: 'La mayor parte de mi trabajo profesional es privado. Estos son casos de estudio con datos ficticios; con gusto hago un recorrido en vivo en una entrevista.',
    more: 'Más proyectos', filter: 'Filtrar proyectos', all: 'Todos', caseStudy: 'Caso de estudio', tech: 'Tecnología', screenshot: 'captura', video: 'Video',
  },
  category: { personal: 'Producto', client: 'Cliente', government: 'Gobierno' },
  exp: { eyebrow: 'Experiencia', title: 'Dónde he', titleHi: 'entregado', stack: 'Stack' },
  about: { eyebrow: 'Sobre mí', title: 'Angular primero,', titleHi: 'full-stack', titleEnd: 'cuando el producto lo necesita', how: 'Cómo trabajo' },
  testimonials: { eyebrow: 'Testimonios', title: 'Lo que dicen quienes han trabajado conmigo' },
  contact: {
    eyebrow: 'Contacto', title: 'Construyamos algo que', titleHi: 'la gente use cada día.',
    text: 'Estoy abierto a nuevas oportunidades como Software Engineer: remoto, presencial en República Dominicana o con reubicación y patrocinio de visa.',
    copy: 'Clic para copiar', copied: 'Copiado al portapapeles ✓', cv: 'CV (PDF) ↓',
    name: 'Nombre', email: 'Correo', company: 'Empresa', optional: '(opcional)', message: 'Mensaje',
    send: 'Enviar mensaje', sending: 'Enviando…', sentTitle: 'Mensaje enviado.', sentText: 'Gracias, te responderé pronto.',
    invalid: 'Completa tu nombre, un correo válido y un mensaje.', failed: 'No se pudo enviar ahora. Escríbeme directamente a',
  },
  cs: {
    back: '← Todos los proyectos', visit: 'Visitar', walkthrough: 'Pídeme un recorrido en vivo', demo: 'Video demo', demoNote: 'Recorrido sin audio con subtítulos en inglés · datos ficticios.', zoom: 'Abrir imagen a pantalla completa', show: 'Ver captura',
    fictional: 'Pantallas con datos de demostración ficticios.', role: 'Mi rol', stack: 'Stack', problem: 'El problema', architecture: 'Arquitectura',
    decisions: 'Decisiones clave', hard: 'Lo difícil', outcome: 'Resultados', highlights: 'Lo más destacado', next: 'Siguiente proyecto',
    like: '¿Te gusta lo que ves?', talk: 'Hablemos.', contactMe: 'Contáctame', cv: 'Descargar CV', notFound: 'Proyecto no encontrado', seeAll: 'Ver todos los proyectos',
  },
  footer: 'Hecho con Angular 21, signals y un shader WebGL escrito a mano.',
  palette: {
    placeholder: 'Salta a un proyecto, sección o acción…', search: 'Buscar comandos', none: 'Sin resultados',
    section: 'Sección', caseStudy: 'Caso de estudio', project: 'Proyecto', action: 'Acción', link: 'Enlace',
    cv: 'Descargar CV (PDF)', copy: 'Copiar correo', linkedin: 'Abrir LinkedIn', github: 'Abrir GitHub', lang: 'View in English',
  },
  meta: {
    title: 'Rodrigo Rodríguez — Software Engineer · Angular, React y .NET',
    description: 'Rodrigo Rodríguez — Software Engineer de República Dominicana. Angular, React y .NET. Plataformas de gobierno, ERPs y productos SaaS. Disponible para remoto, presencial en RD y reubicación.',
    og: 'Rodrigo Rodríguez — Software Engineer',
  },
};

export const UI: Record<LangCode, Ui> = { en: EN, es: ES };
