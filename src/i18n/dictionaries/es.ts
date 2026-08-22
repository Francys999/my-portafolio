/* ============================================================================
 * ESPAÑOL — idioma principal del sitio.
 *
 * Este archivo define la FORMA del diccionario: `en.ts` debe cumplirla, así
 * que si añades una clave aquí, TypeScript te obliga a traducirla.
 *
 * Regla de escritura: cada frase tiene que ganarse su sitio. Si una línea no
 * ayuda a entender quién es Francys, se borra.
 * ========================================================================== */

export const es = {
  meta: {
    title: "Francys — Desarrollador de Software",
    description:
      "Francys — desarrollador de software y creative builder. Código, IA y vibecoding para convertir ideas en productos reales. También música y deporte.",
  },

  nav: {
    about: "Sobre mí",
    vibecoding: "Vibecoding",
    work: "Proyectos",
    tech: "Tecnologías",
    music: "Música",
    contact: "Contacto",
    open: "Menú",
    close: "Cerrar",
    home: "Inicio",
    backToTop: "Volver arriba",
    language: "Cambiar a inglés",
  },

  hero: {
    statement: "Construyo cosas.",
    roles: ["Desarrollador de Software", "Creative Builder", "Vibecoder"],
    roleNote: "la diferencia",
    study: "Diseño y Desarrollo de Software",
    lead: "Estudio Diseño y Desarrollo de Software. Uso código e IA para convertir ideas en productos que funcionan.",
    availability: "Disponible para prácticas y puestos junior",
    scroll: "Desplázate",
    status: "Construyendo ahora",
  },

  /** La lista que demuestra que todo es la misma persona. */
  threads: ["Software", "IA", "Vibecoding", "Creatividad", "Música", "Deporte"],

  about: {
    title: "Sobre mí",
    subtitle: "Aprendo construyendo.",
    paragraphs: [
      "Estudio Diseño y Desarrollo de Software, y casi todo lo que sé lo aprendí construyendo algo que todavía no funcionaba.",
      "Uso la IA como multiplicador, no como atajo: me deja llegar antes a la parte difícil. Fuera del código hago música y corro. Mismo instinto, distinto resultado.",
    ],
    facts: [
      { key: "Estudio", value: "Diseño y Desarrollo de Software" },
      { key: "Método", value: "Construir → romper → entender → repetir" },
      { key: "También", value: "Música, running y tecnología deportiva" },
    ],
  },

  vibecoding: {
    title: "Vibecoding",
    subtitle: "Cómo trabajo.",
    thesis: {
      correction: "La IA no escribe mi código.",
      claim: "Reduce la distancia entre tener una idea y tenerla funcionando.",
    },
    loopLabel: "El ciclo",
    loopNote: "No es una escalera",
    steps: [
      { index: "01", title: "Idea", body: "Una pregunta que se convierte en algo concreto." },
      { index: "02", title: "IA", body: "El andamiaje y el 60% aburrido. Me compra horas." },
      { index: "03", title: "Prototipo", body: "Feo y vivo antes que pulido y teórico." },
      { index: "04", title: "Construir", body: "Estructura y tipos: la parte que tengo que entender." },
      { index: "05", title: "Publicar", body: "Fuera de la carpeta. Y de vuelta al 01." },
    ],
    iterate: "Iterar",
    iterateNote: "Nada está terminado del todo",
    contrast: {
      beforeLabel: "Esto no",
      afterLabel: "Esto sí",
      before: [
        "Sé React, Python y JavaScript.",
        "Esperar a tener el plan completo.",
        "Aprenderlo todo y luego empezar.",
      ],
      after: [
        "Tengo ideas y sé hacerlas existir.",
        "Tener una versión funcionando esta noche.",
        "Empezar y aprender lo que el proyecto pida.",
      ],
    },
  },

  work: {
    title: "Proyectos",
    subtitle: "Lo que he construido.",
    intro:
      "Un índice, no una galería. Cada entrada abre el problema, la decisión y el resultado.",
    columns: {
      index: "Nº",
      project: "Proyecto",
      summary: "Resumen",
      type: "Tipo",
      year: "Año",
    },
    /* Plantillas con {marcadores}: el diccionario tiene que ser dato puro
       para poder cruzar al cliente. Se rellenan con fill() en utils. */
    counter: "{shipped} publicados · {open} huecos libres",
    templateBadge: "Plantilla — reemplazar",
    reservedLabel: "Reservado",
    reservedCount: "{n} libres",
    reservedNote: "Vacío a propósito. Llenarlo es la hoja de ruta",
    editHint: "Las entradas de plantilla se editan en src/data/projects.ts",
    categories: {
      software: "Software",
      web: "Web",
      ai: "IA",
      experiment: "Experimento",
      creative: "Creativo",
      sport: "Deporte × Tec",
    },
    reserved: [
      { category: "web" as const, note: "Interfaces que no se parezcan a las de todos" },
      { category: "sport" as const, note: "Datos de entrenamiento convertidos en algo útil" },
      { category: "experiment" as const, note: "Cosas hechas solo por averiguarlo" },
      { category: "creative" as const, note: "Donde el código y la música se cruzan" },
    ],
    /** Deporte × Tecnología vive aquí: es hacia dónde va el trabajo, no una sección aparte. */
    sport: {
      label: "Deporte × Tecnología",
      title: "Lo que quiero construir.",
      note: "Dirección, no trayectoria",
      items: [
        {
          title: "Análisis de carrera",
          body: "Una vista que responda «¿esto ha estado bien?», no solo un mapa y un ritmo.",
        },
        {
          title: "Entrenamiento con IA",
          body: "Leer un bloque de entrenamiento como lo leería un entrenador.",
        },
        {
          title: "Apps para atletas",
          body: "Herramientas para quien entrena, no para la plataforma que recoge los datos.",
        },
      ],
    },
    caseStudy: {
      back: "Proyectos",
      problem: "Problema",
      approach: "Enfoque",
      role: "Mi papel",
      outcome: "Resultado",
      builtWith: "Hecho con",
      links: "Enlaces",
      repo: "Repositorio",
      demo: "Demo",
      next: "Siguiente",
      templateWarning:
        "Entrada de plantilla: es el diseño del caso de estudio con texto de ejemplo, no un proyecto real.",
    },
  },

  tech: {
    title: "Tecnologías",
    subtitle: "Con lo que trabajo.",
    note: "Sin barras de progreso. Nadie es un 87 % bueno en CSS",
    groups: {
      dev: "Desarrollo",
      tools: "Herramientas",
      ai: "IA y Vibecoding",
      creative: "Creativo",
    },
    aiItems: [
      "Desarrollo asistido por IA",
      "Prototipado rápido",
      "Prompt engineering",
      "Flujos de trabajo con IA",
      "Experimentación",
    ],
    creativeItems: [
      "Música",
      "Composición",
      "Conceptos visuales",
      "Creación de contenido",
    ],
  },

  music: {
    title: "Música",
    subtitle: "La otra forma de crear.",
    bridge: {
      lead: "El software es cómo",
      leadAccent: "construyo",
      leadEnd: "cosas.",
      tail: "La música es cómo las",
      tailAccent: "digo",
      tailEnd: ".",
    },
    paragraph:
      "Escribo y produzco trap emocional y emo rap. Mismo proceso que un proyecto: una idea en bruto, una versión que claramente aún no es, y las iteraciones necesarias hasta que sí.",
    genresLabel: "Qué hago",
    genres: [
      "Composición",
      "Trap emocional",
      "Emo rap",
      "Producción",
      "Identidad visual",
      "Contenido",
    ],
    influencesLabel: "Influencias",
    listenLabel: "Escuchar",
  },

  contact: {
    title: "Contacto",
    subtitle: "Hablemos.",
    headlineTop: "¿Tienes una idea?",
    headlineBottom: "Construyamos algo",
    lead: "Prácticas, puestos junior, un proyecto que necesita construirse, o algo que quieras hacer existir.",
    emptyLink: "[ añadir ]",
    socialsLabel: "Redes",
    labels: {
      email: "Email",
      phone: "Teléfono",
      github: "GitHub",
      linkedin: "LinkedIn",
      instagram: "Instagram",
      tiktok: "TikTok",
      youtube: "YouTube",
      soundcloud: "SoundCloud",
    },
    notes: {
      email: "La vía más rápida",
      phone: "Llamada directa",
      github: "El código",
      linkedin: "Lo profesional",
    },
  },

  footer: {
    rights: "Hecho con código, curiosidad y demasiadas pestañas abiertas.",
  },

  notFound: {
    code: "Error 404",
    title: "Esto todavía\nno existe.",
    body: "Lo cual, siendo justos, es cierto para casi todo hasta que alguien lo construye.",
    back: "Volver al inicio",
  },
};

export type Dictionary = typeof es;
