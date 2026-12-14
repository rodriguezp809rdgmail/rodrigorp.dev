import { Job } from '../data/experience';
import { CaseStudy, Project } from '../data/projects';
import { PROFILE } from '../data/profile';

/** Spanish content. Facts must stay identical to the English data files — only the language changes. */

export const PROFILE_ES: typeof PROFILE = {
  ...PROFILE,
  roles: ['Software Engineer', 'Senior Frontend Engineer', 'Desarrollador Full-Stack', 'Angular · React · .NET'],
  pitch: 'Construyo plataformas de gobierno, ERPs y productos SaaS que la gente usa cada día, desde la arquitectura hasta el último píxel.',
  location: 'República Dominicana',
  availability: ['Remoto', 'Presencial en República Dominicana', 'Abierto a reubicación (patrocinio de visa)'],
  glance: [
    { k: 'Rol', v: 'Software Engineer · Senior Frontend (Angular) · Full-stack (.NET)' },
    { k: 'Experiencia', v: 'Más de 5 años profesionales, más 4 años de consultoría' },
    { k: 'Zona horaria', v: 'UTC−4 (República Dominicana): coincide con todo el horario del este de EE. UU. y con las tardes de Europa' },
    { k: 'Idiomas', v: 'Español (nativo) · Inglés (bilingüe)' },
    { k: 'Modalidad', v: 'Remoto · Presencial en República Dominicana · Reubicación con patrocinio de visa' },
    { k: 'Stack principal', v: 'Angular · React / Next.js · TypeScript · .NET · Node.js · PostgreSQL' },
  ],
  stats: [
    { value: '5+', label: 'años entregando software en producción' },
    { value: '200k', label: 'clientes en la base del SaaS cuya UI construí' },
    { value: '500+', label: 'usuarios diarios en apps de gobierno' },
    { value: '14', label: 'proyectos, 6 de gobierno' },
  ],
  about: [
    'Ingeniero frontend senior con más de 5 años de experiencia profesional en Angular y React con TypeScript, más 4 años previos de consultoría. Hoy soy responsable del frontend en Angular para la digitalización de procesos de pasaportes en el Ministerio de Relaciones Exteriores de República Dominicana.',
    'Diseño la arquitectura frontend de proyectos nuevos —estructura por features, servicios por feature, contratos de API claros— y voy a full-stack cuando el producto lo necesita: monolitos modulares en .NET, APIs en Node, PostgreSQL y Supabase.',
    'Me importa el software que sigue siendo fácil de cambiar dos años después: tipado estricto, límites pequeños, tests donde valen la pena, y seguridad y auditoría diseñadas desde el inicio, no añadidas al final.',
  ],
  stack: [
    { group: 'Frontend', items: PROFILE.stack[0].items },
    { group: 'Backend', items: PROFILE.stack[1].items },
    { group: 'Entrega', items: PROFILE.stack[2].items },
    { group: 'También', items: PROFILE.stack[3].items },
  ],
  principles: [
    { title: 'Arquitectura primero', text: 'Módulos por feature y servicios por feature, para que cada proceso nuevo salga sin tocar los demás.' },
    { title: 'Contratos antes que código', text: 'Mapeo el proceso real con quienes lo ejecutan y acuerdo el contrato de API con backend para que ambos lados avancen en paralelo.' },
    { title: 'Seguro por defecto', text: 'Aislamiento multi-tenant, enmascarado de datos personales, campos cifrados y bitácoras de auditoría a prueba de manipulación donde el dominio lo pide.' },
    { title: 'Entregar y medir', text: 'CI/CD desde el primer día, presupuestos de rendimiento y tests donde una regresión dolería.' },
  ],
  // Testimonials stay in the words the authors wrote them.
};

export const JOBS_ES: Job[] = [
  {
    title: 'Software Engineer', company: 'Ministerio de Relaciones Exteriores (MIREX)', location: 'República Dominicana · Remoto', dates: 'Oct 2026 – Actualidad',
    summary: 'Administrador de Sistemas de Información en la Dirección de Tecnologías de la Información y Comunicación (DTIC).',
    bullets: [
      'Responsable del frontend en Angular para la digitalización de varios procesos de solicitud de pasaportes, desde formularios multipaso con validación hasta las pantallas de revisión y aprobación que el personal usa cada día.',
      'Diseñé la arquitectura frontend: módulos por feature y servicios por feature para cada proceso, de modo que cada proceso nuevo sale sin tocar los demás.',
      'Mapeo cada proceso en papel con los departamentos que lo ejecutan y lo convierto en requisitos antes de construir.',
      'Defino los contratos de API REST (datos por paso, estados, casos de error) con el ingeniero de backend para que ambos lados trabajen en paralelo.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'REST (.NET)', 'Git', 'Agile'],
  },
  {
    title: 'Software Engineer', company: 'Ministerio de Vivienda y Edificaciones (MIVED)', location: 'República Dominicana · Remoto', dates: 'Mar 2026 – Sep 2026',
    summary: 'Transformación digital del sector público para la administración de vivienda y desarrollo urbano.',
    bullets: [
      'Entregué aplicaciones críticas usadas por más de 500 usuarios activos diarios, construyendo SPAs de alto rendimiento con Angular 17+ y React 18+.',
      'Reduje a la mitad el tiempo de despliegue al encargarme del ciclo completo de CI/CD en Azure DevOps.',
      'Implanté flujos de Git para el equipo, con colaboración más fluida y ciclos más rápidos.',
      'Apliqué TypeScript estricto para mejorar la mantenibilidad y reducir errores en tiempo de ejecución.',
    ],
    stack: ['Angular', 'React', 'TypeScript', 'Tailwind CSS', 'Azure DevOps', 'Scrum'],
  },
  {
    title: 'Frontend Engineer', company: 'CXGenies', location: 'República Dominicana · Remoto', dates: 'Ene 2024 – Ago 2026',
    summary: 'Plataforma con IA que analiza interacciones con clientes y automatiza evaluaciones de calidad.',
    bullets: [
      'Implementé más de 40 componentes modulares en Angular 17, React 19 y Next.js para una plataforma SaaS con una base de 200,000 clientes.',
      'Reduje el tiempo de despliegue integrando Tailwind CSS y Next.js en la plataforma CRM principal.',
      'Construí una capa de API en TypeScript/Node entre frontend y backend que redujo los errores de integración.',
      'Implementé pipelines de CI/CD con Azure DevOps para entregar más rápido y con menos errores.',
    ],
    stack: ['React', 'Next.js', 'Angular', 'Node.js', 'Flutter', 'MongoDB', 'NgRx'],
  },
  {
    title: 'Frontend Developer', company: 'Ocean Lea LLC', location: 'Estados Unidos · Remoto', dates: 'Ene 2022 – Dic 2023',
    summary: 'Empresa de remodelación residencial de lujo en Estados Unidos.',
    bullets: [
      'Mejoré los tiempos de carga de la plataforma de clientes con React y Next.js.',
      'Construí una interfaz responsive y dinámica con Angular y TypeScript.',
      'Hice QA con Jasmine y Cypress y configuré CI/CD en Azure DevOps.',
    ],
    stack: ['Angular', 'React', 'Next.js', 'Jasmine', 'Cypress', 'Azure DevOps'],
  },
  {
    title: 'Frontend Developer', company: 'Ministerio de Industria, Comercio y Mipymes (MICM)', location: 'República Dominicana', dates: '2021',
    bullets: ['Frontend del Sistema de Gestión de Solicitudes Ciudadanas (SGSC), digitalizando procesos que antes se hacían en papel.'],
    stack: ['React', 'Angular', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Consultor de Desarrollo de Software', company: 'Independiente', location: 'República Dominicana', dates: '2016 – 2020',
    bullets: [],
    stack: ['JavaScript', 'Angular', 'React', 'C# / .NET', 'Node.js', 'MySQL', 'Firebase'],
  },
];

export const EDUCATION_ES = {
  degree: 'Licenciatura en Ingeniería de Software',
  school: 'Universidad Dominicana O&M',
  place: 'La Romana, República Dominicana',
  languages: 'Español (nativo) · Inglés (bilingüe)',
};

type ProjectText = Pick<Project, 'tagline' | 'summary' | 'role' | 'highlights' | 'status'> & { caseStudy?: CaseStudy };

export const PROJECTS_ES: Record<string, ProjectText> = {
  anima: {
    tagline: 'ERP para el sector público · módulo de Capital Humano',
    summary: 'Un ERP multi-institución diseñado para el sector público como reemplazo moderno de SAP. Su primer pilar es Capital Humano: expedientes, estructura organizativa, acciones de personal, nómina y evaluaciones, con seguridad y auditoría desde el primer día.',
    role: 'Arquitectura y desarrollo full-stack: backend en monolito modular .NET y frontend en Angular.',
    highlights: [
      'Acciones de personal con flujo de aprobación, separación de funciones y re-autenticación reforzada',
      'Periodo probatorio, evaluaciones, licencias, capacitación, régimen disciplinario, seguridad y salud en el trabajo, y concursos',
      'Enmascarado de datos personales, columnas cifradas y bitácora de auditoría a prueba de manipulación',
      'Además: nómina, finanzas, compras, almacén y un motor de reportes con tablas dinámicas',
    ],
    status: 'Prototipo avanzado · recorrido en vivo bajo solicitud',
    caseStudy: {
      problem: 'Las instituciones públicas gestionan RR. HH. y nómina en instalaciones de SAP caras, lentas de cambiar y difíciles de auditar. Cada acción de personal —un nombramiento, un traslado, un ascenso— es un acto legal que debe ser trazable, aprobado por la persona correcta y proteger datos personales sensibles.',
      architecture: [
        { layer: 'Cliente', items: ['Angular 20 (zoneless, signals)', 'Rutas por feature', 'Navegación según rol'] },
        { layer: 'API', items: ['Minimal APIs .NET 10', 'Handlers CQRS + Result<T>', 'Login federado → JWT propio'] },
        { layer: 'Módulos', items: ['Capital Humano', 'Nómina', 'Finanzas', 'Compras', 'Almacén', 'Proyectos'] },
        { layer: 'Datos', items: ['PostgreSQL / EF Core', 'Filtro global por institución', 'Columnas cifradas', 'Auditoría encadenada'] },
      ],
      decisions: [
        { title: 'Monolito modular, no microservicios', text: 'Seis módulos de negocio con límites estrictos en un solo despliegue. Cada equipo tiene su parte sin pagar el costo de un sistema distribuido que un ministerio no puede sostener.' },
        { title: 'Multi-tenant desde la primera tabla', text: 'Un filtro global de consultas limita cada lectura a la institución de quien consulta, así el aislamiento no depende de que cada desarrollador recuerde un WHERE.' },
        { title: 'Separación de funciones en el dominio', text: 'Quien propone una acción de personal nunca puede aprobarla, y aprobar exige re-autenticarse. La regla vive en el handler, no en la interfaz.' },
        { title: 'Privacidad desde el diseño', text: 'La cédula y otros datos personales se enmascaran salvo que el usuario tenga un permiso explícito; los campos de salud y disciplinarios se cifran en reposo con AES-256-GCM.' },
      ],
      hardParts: [
        { title: 'Demostrar que nada se alteró', text: 'La bitácora de auditoría solo admite inserciones y cada entrada incluye el hash de la anterior (SHA-256). Una verificación de integridad recorre la cadena y detecta cualquier manipulación.' },
        { title: 'Reemplazar SAP sin un “big bang”', text: 'Una ruta de importación estilo strangler trae los datos módulo por módulo. El motor de nómina se validó contra una corrida real del sistema anterior, cuadrando al centavo.' },
      ],
      outcome: [
        'Módulos de RR. HH., nómina, finanzas, compras y almacén funcionando de punta a punta',
        'Bandeja de aprobaciones, autoservicio del empleado y motor de reportes ejecutivos',
        'Funciones de seguridad que un auditor público puede verificar de verdad',
      ],
    },
  },
  selem: {
    tagline: 'Gestión hotelera y de alquileres para un negocio real',
    summary: 'Un sistema de operaciones para un hotel en República Dominicana que también administra el edificio de alquileres del dueño. Reemplazó el papel y las hojas de cálculo en recepción, limpieza, facturación, nómina y los reportes del dueño.',
    role: 'Único desarrollador: requisitos con el dueño, desarrollo full-stack, despliegue y soporte continuo.',
    highlights: [
      'Tablero de habitaciones en vivo con tarifas por horas o por noche y cargos por tiempo extra',
      'PWA de limpieza con un solo toque, actualizada en tiempo real',
      'Facturas fiscales (NCF/ITBIS) en RD$/US$, nómina con adelantos y reportes financieros',
      'Flujo de aprobaciones y controles anti-robo para la recepción',
    ],
    status: 'En uso diario por el cliente · privado',
    caseStudy: {
      problem: 'Un hotel con mucho movimiento funcionaba con libretas: las habitaciones se alquilaban por horas, el estado de limpieza se gritaba por el pasillo y el efectivo al cambio de turno no se podía cuadrar. El dueño no tenía números fiables ni forma de saber si se vendían habitaciones por fuera.',
      architecture: [
        { layer: 'Dispositivos', items: ['App web de recepción', 'PWA de limpieza (móvil)', 'Panel del dueño'] },
        { layer: 'API', items: ['Node + Express (TypeScript)', 'Auth por roles (JWT)', 'Server-Sent Events'] },
        { layer: 'Dominio', items: ['Estancias y tarifas', 'Facturación (NCF/ITBIS)', 'Nómina', 'Caja y aprobaciones'] },
        { layer: 'Infra', items: ['PostgreSQL (Prisma)', 'Contenedor en Fly.io', 'Respaldos cada 6 h'] },
      ],
      decisions: [
        { title: 'Tiempo real sin websockets', text: 'Server-Sent Events envía los cambios de habitaciones a todas las pantallas. Es unidireccional, atraviesa proxies y se reconecta sin esfuerzo.' },
        { title: 'Un toque para limpieza', text: 'El personal no es de oficina: un toque para empezar una habitación y otro cuando está lista. Recepción lo ve al instante.' },
        { title: 'Los cambios necesitan aprobación', text: 'Los cambios de recepción que afectan dinero se crean como solicitudes pendientes que el administrador aprueba, así nada desaparece en silencio.' },
        { title: 'Arqueo de caja a ciegas', text: 'Al cerrar turno, la recepcionista cuenta el efectivo sin ver el total esperado; el sistema calcula la diferencia y la señala al dueño.' },
      ],
      hardParts: [
        { title: 'PDFs grandes en un servidor pequeño', text: 'Los volantes de nómina y los reportes ejecutivos se generan por lotes acotados para que una máquina pequeña nunca se quede sin memoria.' },
        { title: 'Probar lo que toca dinero', text: 'Los tests de integración corren contra un PostgreSQL real en CI (Vitest + Supertest), porque los mocks esconderían justo los errores que importan.' },
      ],
      outcome: [
        'Usado cada día por recepción, limpieza y el dueño',
        'Cuadre mensual y reporte ejecutivo generados con un clic',
        'Las fugas en recepción se hicieron visibles con arqueos, aprobaciones y alertas',
      ],
    },
  },
  vuc: {
    tagline: 'Suite de servicios digitales de gobierno · diseñador de flujos BPMN',
    summary: 'Una suite que permite a las instituciones públicas modelar, publicar y ejecutar trámites ciudadanos de punta a punta: un diseñador visual de flujos BPMN, un catálogo de servicios, un repositorio de normativas y tasas, un centro de notificaciones y un login de identidad digital.',
    role: 'Desarrollador Front-End en toda la suite —diseñador de flujos, back-office y portal ciudadano— y especificaciones técnicas para el equipo de backend.',
    highlights: [
      'Diseñador BPMN visual con paleta restringida, validación previa, compilador y simulador',
      'Paneles de monitoreo, detalle de instancias y seguimiento de SLA',
      'Registro configurable de herramientas: cálculo de tasas, generación de documentos, confirmación de datos',
      'Login de identidad digital traducido a 13 idiomas',
    ],
    status: 'En uso · no público',
    caseStudy: {
      problem: 'Cada trámite ciudadano (un permiso, un certificado, un pago) se construía a mano para cada institución. Los analistas necesitaban diseñar un proceso de forma visual y publicarlo en un motor de ejecución, sin poder publicar algo que el motor no sepa ejecutar.',
      architecture: [
        { layer: 'Diseñar', items: ['Diseñador BPMN (bpmn-js)', 'Paleta restringida', 'Panel de metadatos por tarea'] },
        { layer: 'Verificar', items: ['Validación previa', 'Simulador', 'Compilador → pasos'] },
        { layer: 'Ejecutar', items: ['Motor de flujos (backend)', 'Estudio de servicios', 'Notificaciones'] },
        { layer: 'Operar', items: ['Monitoreo', 'Temporizadores de SLA', 'Portal ciudadano'] },
      ],
      decisions: [
        { title: 'La paleta solo ofrece lo que el motor ejecuta', text: 'Cada figura corresponde a un tipo de paso soportado, y los tipos nuevos se detectan a partir de los metadatos del motor, así la interfaz nunca se adelanta al backend.' },
        { title: 'Una validación previa, no solo un linter', text: 'Reglas de validación, cada una con su código, detectan nodos inalcanzables, compuertas sin configurar y topologías que romperían las uniones; al publicar, las advertencias pasan a ser errores.' },
        { title: 'El JSON emitido es un contrato', text: 'La salida del compilador está congelada y versionada con el equipo de backend; cambiar el nombre de un tipo de paso rompería en silencio todos los procesos en ejecución.' },
        { title: 'Signals + OnPush donde vale la pena', text: 'Migré 17 vistas a signals y OnPush, y unifiqué los estados de carga/vacío/error y la paginación en componentes compartidos.' },
      ],
      hardParts: [
        { title: 'Polling que respeta al usuario', text: 'Una utilidad compartida de polling se pausa cuando la pestaña está oculta o inactiva, eliminando unas 160 peticiones en segundo plano por hora por pestaña abierta.' },
        { title: 'Simular igual que el motor', text: 'El simulador del editor usa la misma semántica de uniones por conteo de tokens que el motor, así lo que el analista prueba es lo que se ejecuta.' },
      ],
      outcome: [
        'Los analistas diseñan, validan, simulan y publican trámites sin ayuda de desarrolladores',
        'Paginación en servidor y diseños móviles para los operadores',
        'Más de 700 tests unitarios del frontend en verde en el diseñador',
      ],
    },
  },
  heimo: {
    tagline: 'Compañero táctico de escritorio y web · en producción',
    summary: 'Una app de escritorio y web para planificar, ejecutar y evaluar operaciones de escuadrón en Star Citizen. Un HUD siempre visible flota sobre el juego y da a cada jugador las órdenes de su rol mediante atajos globales.',
    role: 'Único desarrollador: producto, arquitectura, frontend, shell de escritorio en Rust, base de datos y lanzamientos.',
    highlights: [
      'HUD de misión siempre visible con atajos globales y actualizaciones automáticas firmadas',
      'Presencia del escuadrón y amenazas en tiempo real con seguridad a nivel de fila',
      'Motor de eventos que lee el log del juego y alertas basadas en reglas',
      'Mapa 3D del sistema, análisis de fabricación con precios en vivo y sincronización con Google Calendar',
    ],
    status: 'En producción · v0.28',
    caseStudy: {
      problem: 'Los escuadrones se coordinan por voz, pero nadie lleva la cuenta de quién está en qué rol, en qué fase va la operación o qué acaba de ordenar el líder. Salir del juego para mirar una web no es opción en medio de un combate.',
      architecture: [
        { layer: 'Juego', items: ['Archivo de log del juego', 'Atajos globales'] },
        { layer: 'Escritorio', items: ['Tauri 2 (Rust)', 'Motor de eventos → eventos tipados', 'Ventana HUD superpuesta'] },
        { layer: 'Web', items: ['Next.js 16 (RSC + Server Actions)', 'Motor de reglas para alertas', 'Mapa 3D (three.js)'] },
        { layer: 'Backend', items: ['Supabase Postgres', 'Row-Level Security', 'Realtime'] },
      ],
      decisions: [
        { title: 'Un código, dos envoltorios', text: 'La misma app Next.js corre en el navegador y dentro de Tauri; las funciones solo de escritorio están detrás de comprobaciones de capacidad y se degradan de forma visible en la web.' },
        { title: 'Seguridad en la base de datos', text: 'Las reglas de acceso son políticas Row-Level Security de Postgres; la clave de servicio nunca llega al navegador.' },
        { title: 'Server Components por defecto', text: 'Los datos se leen en el servidor detrás de una única fachada; el bundle del cliente solo lleva lo interactivo.' },
        { title: 'Motores puros y testeables', text: 'El motor de reglas de alertas y el planificador de voz son TypeScript sin framework, con tests por escenario.' },
      ],
      hardParts: [
        { title: 'Leer el juego en tiempo real', text: 'El lado en Rust sigue el log del juego, convierte líneas crudas en eventos tipados y un motor de reglas genera alertas priorizadas y sin duplicados.' },
        { title: 'Publicar una app de escritorio en solitario', text: 'La CI genera instaladores y actualizaciones automáticas firmadas con Ed25519, así cada jugador recibe los arreglos sin reinstalar.' },
      ],
      outcome: [
        'En producción en heimo.app con versiones de escritorio',
        'Más de 780 commits, más de 110 migraciones de base de datos y más de 80 archivos de tests',
        'Interfaz en inglés, español y finés',
      ],
    },
  },
  claridad: {
    tagline: 'Gestión de solicitudes de acceso a la información pública',
    summary: 'Una plataforma multi-institución para las oficinas de acceso a la información: recepción, asignación, colaboración entre unidades, aprobación y respuesta oficial a cada solicitud ciudadana, dentro del plazo legal.',
    role: 'Desarrollo full-stack: backend modular en .NET y frontend en Angular.',
    highlights: [
      'Aislamiento entre instituciones aplicado en 4 capas',
      'Expedientes con línea de tiempo, detección de duplicados y documentos con hash SHA-256',
      'Máquina de estados de aprobación y seguimiento del plazo legal de 15 días hábiles',
      'Bitácora de auditoría de solo inserción y tests de arquitectura',
    ],
    status: 'Fases 1–5 completas · no público',
    caseStudy: {
      problem: 'Por ley, cada institución pública debe responder las solicitudes de información en 15 días hábiles. Las solicitudes llegaban por portal, correo, teléfono y en persona, rebotaban entre departamentos y los plazos se llevaban en hojas de cálculo.',
      architecture: [
        { layer: 'Recepción', items: ['Referencia del portal', 'Correo / teléfono / presencial', 'Detección de duplicados'] },
        { layer: 'Flujo', items: ['Máquina de estados de 8 pasos', 'Asignación y delegación', 'Colaboración entre unidades'] },
        { layer: 'Respuesta', items: ['Borradores compilados de las unidades', 'Aprobación por otro usuario', 'Notificación y cierre'] },
        { layer: 'Confianza', items: ['Aislamiento (4 capas)', 'Hash SHA-256 de documentos', 'Auditoría de solo inserción'] },
      ],
      decisions: [
        { title: 'Una máquina de estados explícita', text: 'Cada solicitud pasa por ocho pasos con transiciones controladas; los expedientes cerrados quedan en solo lectura y solo pueden reabrirse o recurrirse con permiso.' },
        { title: 'Los plazos, en el centro', text: 'El plazo legal en días hábiles se calcula para cada caso y se muestra como en tiempo, por vencer o vencido en bandejas y paneles.' },
        { title: 'Tests de arquitectura', text: 'Los límites entre módulos se hacen cumplir con tests, para que el código no se convierta poco a poco en una bola de barro.' },
      ],
      hardParts: [
        { title: 'Un aislamiento demostrable', text: 'El aislamiento entre instituciones se aplica en cuatro capas independientes, así un error en una sola no puede filtrar las solicitudes de una institución a otra.' },
      ],
      outcome: ['Fases 1–5 entregadas de punta a punta', 'Bandeja, expediente, aprobaciones, plantillas, reportes y auditoría'],
    },
  },
  'qa-panel': {
    tagline: 'QA escribe tests en lenguaje natural; un agente de IA hace el resto',
    summary: 'Un panel web que permite a analistas de QA que no programan describir una prueba en lenguaje natural, que un agente de IA la escriba y la verifique en un navegador real, la abra como Pull Request y la ejecute en CI con un clic.',
    role: 'Diseño y desarrollo full-stack: panel en Angular, API en .NET y agente en Node.',
    highlights: [
      'Generación de tests con IA verificada contra un navegador real (Playwright MCP + tool calling)',
      'Ejecución del pipeline con un clic, con estado en vivo, reporte HTML, traza y video',
      'Puerta de PR selectiva por feature y “crear bug” al fallar',
      'API .NET hexagonal con SSE y OpenTelemetry',
    ],
    status: 'Validado contra un entorno real de QA · interno',
  },
  'bot-factory': {
    tagline: 'Asistentes de voz y chat para servicios ciudadanos',
    summary: 'Una plataforma multi-institución de bots conversacionales con bases de conocimiento, voz en tiempo real y LLMs. Los ciudadanos consultan el estado de sus trámites y llenan formularios simplemente hablando.',
    role: 'Construí los recorridos ciudadanos: consulta de estado, login con identidad digital y llenado guiado de formularios.',
    highlights: [
      'Agentes de voz en tiempo real y chat',
      'Base de conocimiento por institución',
      'Anónimo por defecto; login con identidad digital solo cuando hace falta',
      'Llenado guiado campo por campo con confirmación explícita',
    ],
    status: 'Desplegado para instituciones de gobierno',
  },
  medfam: {
    tagline: 'PWA de historia clínica para consultorios privados',
    summary: 'Una PWA para consultorios de medicina familiar y nutrición: expedientes de pacientes, consultas, tendencias de peso e IMC, recetas, planes alimentarios, inventario de medicamentos y facturación.',
    role: 'Único desarrollador: diseño de producto, frontend, seguridad de base de datos y edge functions.',
    highlights: [
      'Registros de consulta inmutables e historia clínica estructurada',
      'Inventario de medicamentos con lector de códigos de barras',
      'Multi-consultorio y suscripciones con Stripe',
      'Bitácora de auditoría por consultorio y paleta de comandos ⌘K',
    ],
    status: 'Prototipo avanzado',
  },
  edi: {
    tagline: 'Asistente de voz con IA 100 % local',
    summary: 'Un asistente personal que corre íntegramente en la máquina local: conversa por texto y voz, tiene memoria semántica a largo plazo, usa herramientas y aprende de sus errores.',
    role: 'Único desarrollador.',
    highlights: ['Chat en streaming sobre un LLM local', 'Memoria semántica a largo plazo', 'Voz de entrada y salida con palabra de activación', 'Benchmarks de latencia y evaluaciones de identidad'],
    status: 'Funcionando en local',
  },
  domicode: {
    tagline: 'Editor de código nativo de IA con RAG estructural',
    summary: 'Un IDE de escritorio experimental que indexa el código con tree-sitter y una base vectorial, para que el asistente de IA responda con contexto real del proyecto.',
    role: 'Único desarrollador.',
    highlights: ['Editor Monaco con panel lateral de IA', 'Análisis con tree-sitter + vectores LanceDB + búsqueda de texto', 'Modelos locales (Ollama) o en la nube'],
    status: 'Prototipo',
  },
  'coop-rpg': {
    tagline: 'Simulador de vida cooperativo en pixel art · en desarrollo',
    summary: 'Un RPG 2D cenital para hasta 4 jugadores en un pueblo medieval simulado con economía cerrada, oficios, necesidades y relaciones.',
    role: 'Único desarrollador: sistemas de juego, red, interfaz y herramientas.',
    highlights: ['Cooperativo en línea con Netcode + Relay', 'Economía del pueblo simulada y tiendas', 'Diálogos con opciones', 'Más de 1,100 commits con tests automatizados'],
    status: 'En desarrollo',
  },
  cxgenies: {
    tagline: 'SaaS de experiencia del cliente con IA',
    summary: 'Una plataforma de experiencia del cliente y gestión de calidad con IA: centraliza datos multicanal, automatiza evaluaciones de calidad, calcula CSAT y NPS y genera planes de acción priorizados.',
    role: 'Lideré el desarrollo front-end: paneles, formularios dinámicos, filtros inteligentes, visualización de métricas, reportes PDF e i18n. También prototipé el cliente móvil en Flutter.',
    highlights: ['Más de 40 componentes reutilizables', 'Paneles de NPS / CSAT / cumplimiento', 'Reportes PDF automáticos', 'Plataforma con una base de 200,000 clientes'],
    status: 'En producción',
  },
  sgsc: {
    tagline: 'Gestión de solicitudes ciudadanas · firma digital',
    summary: 'Centraliza y automatiza las solicitudes ciudadanas recibidas por el portal nacional: asignación, comunicación interna, seguimiento en tiempo real y respuestas oficiales.',
    role: 'Desarrollo Front-End: componentes reutilizables, formularios inteligentes, validación de flujos, notificaciones, plantillas PDF y firma digital.',
    highlights: ['Trazabilidad completa por solicitud', 'Integración con el departamento legal', 'Plantillas PDF y firma digital'],
    status: 'En uso · no público',
  },
  'ocean-lea': {
    tagline: 'Plataforma de remodelación residencial (EE. UU.)',
    summary: 'Plataforma web para una empresa estadounidense de remodelación residencial de lujo, enfocada en facturación transparente y comunicación con el cliente.',
    role: 'Front-End Developer remoto: rendimiento, componentes dinámicos, diseño responsive y QA con Jasmine y Cypress.',
    highlights: ['Cargas más rápidas con React / Next.js', 'UI responsive y alineada con la marca', 'Tests automatizados y CI/CD'],
    status: 'Entregado · 2022–23',
  },
};
