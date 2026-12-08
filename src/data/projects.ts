/* ============================================================================
 * PROYECTOS
 *
 * Para añadir uno: copia una entrada, dale un `slug` único y aparecerá solo
 * en el índice y en /es/work/<slug>. `template: true` marca una plantilla
 * sin reemplazar (se muestra con aviso y no se indexa).
 * ========================================================================== */

import type { TechId } from "./tech-icons";

/** Las claves se traducen en dict.work.categories. */
export const categoryIds = [
  "software",
  "web",
  "ai",
  "experiment",
  "creative",
  "sport",
] as const;

export type CategoryId = (typeof categoryIds)[number];

/** Un texto en los dos idiomas. */
export type Localized = { es: string; en: string };

export type Project = {
  slug: string;
  year: string;
  category: CategoryId;
  /** Marca una plantilla sin reemplazar, para que la interfaz lo diga. */
  template: boolean;
  title: Localized;
  summary: Localized;
  problem: Localized;
  approach: Localized;
  role: Localized;
  outcome: Localized;
  /** Ids de src/data/tech-icons.ts — se pintan con el logo de la marca. */
  stack: TechId[];
  links: { repo: string | null; demo: string | null };
};

export const projects: Project[] = [
  {
    slug: "martinez-outlet",
    year: "2026",
    category: "web",
    template: false,
    title: {
      es: "Martinez Outlet",
      en: "Martinez Outlet",
    },
    summary: {
      es: "Catálogo web de skincare y belleza con carrito que se convierte en un pedido listo para enviar por WhatsApp.",
      en: "Skincare and beauty web catalogue with a cart that turns into a ready-to-send WhatsApp order.",
    },
    problem: {
      es: "La tienda vendía enviando fotos, precios y disponibilidad uno por uno por chat. Comprar costaba, la atención se demoraba y juntar los pedidos de distintos clientes era un desorden.",
      en: "The shop sold by sending photos, prices and stock one message at a time. Buying took effort, replies were slow, and consolidating orders from different customers was a mess.",
    },
    approach: {
      es: "En lugar de cuentas de usuario o una pasarela de pago desde el primer día, un carrito ligero que arma solo un mensaje con productos, cantidades y subtotal, listo para WhatsApp. El catálogo vive en un JSON con categorías, líneas y precios, y la interfaz se divide en catálogo, filtros y resumen del pedido. La IA aceleró el maquetado y la primera lógica del carrito, pero generaba enlaces de WhatsApp que rompían el formato en móvil: lo detecté probándolo en mi teléfono y lo corregí codificando el mensaje con encodeURIComponent.",
      en: "Instead of user accounts or a payment gateway from day one, a lightweight cart that writes a message with products, quantities and subtotal, ready for WhatsApp. The catalogue lives in a JSON file with categories, product lines and prices, and the UI is split into catalogue, filters and order summary. AI sped up the layout and the first version of the cart logic, but it produced WhatsApp links that broke the message format on mobile: I caught it testing on my own phone and fixed it by encoding the message with encodeURIComponent.",
    },
    role: {
      es: "Proyecto en solitario para un comercio real: catálogo, interfaz, lógica del carrito, integración con WhatsApp y despliegue en Vercel.",
      en: "Solo project for a real business: catalogue, interface, cart logic, WhatsApp integration and deployment on Vercel.",
    },
    outcome: {
      es: "Un catálogo publicado con 43 productos filtrables por categoría, donde el cliente arma su carrito y envía el pedido ya ordenado. Sin servidor ni datos personales: el carrito vive en el navegador. Aprendí que la versión más simple que resuelve el problema real suele ser la correcta para empezar.",
      en: "A live catalogue of 43 products filterable by category, where customers build a cart and send an already-structured order. No server and no personal data: the cart lives in the browser. I learned that the simplest version that solves the real problem is usually the right place to start.",
    },
    stack: ["react", "javascript", "css", "html"],
    links: {
      repo: "https://github.com/Francys999/martinez-enterprise",
      demo: "https://martinez-enterprise.vercel.app/",
    },
  },
  {
    slug: "lifefit",
    year: "2026",
    category: "software",
    template: false,
    title: {
      es: "Lifefit",
      en: "Lifefit",
    },
    summary: {
      es: "Tesis: plataforma SaaS multi-gimnasio que centraliza membresías, rutinas, nutrición, retos y gamificación.",
      en: "Thesis project: multi-tenant gym SaaS platform centralizing memberships, workouts, nutrition, challenges and gamification.",
    },
    problem: {
      es: "Muchos gimnasios gestionan suscripciones, rutinas de entrenamiento y seguimiento nutricional en hojas de cálculo, chats y herramientas separadas. Para el dueño se pierde visibilidad financiera y para el atleta y el nutricionista el seguimiento se fragmenta.",
      en: "Many gyms manage subscriptions, workout routines and nutrition follow-ups across spreadsheets, chats and disconnected tools. Owners lose financial visibility while athletes and nutritionists deal with fragmented tracking.",
    },
    approach: {
      es: "Una arquitectura desacoplada con API REST en Django, Django REST Framework y PostgreSQL, y frontend en Next.js con TypeScript y Tailwind CSS. El sistema separa módulos de cuentas, gimnasios, suscripciones, rutinas, nutrición, retos y gamificación, con portales dinámicos por gimnasio ([gymId]), autenticación con JWT y Google OAuth, panel SaaS de administración y vistas enfocadas en la tarea para nutricionistas, coaches y atletas.",
      en: "A decoupled architecture with a Django, Django REST Framework and PostgreSQL REST API paired with a Next.js, TypeScript and Tailwind CSS frontend. The platform separates modules for accounts, gyms, subscriptions, workouts, nutrition, challenges and gamification, featuring dynamic per-gym portals ([gymId]), JWT and Google OAuth authentication, a SaaS admin panel, and task-first workspaces for nutritionists, coaches and athletes.",
    },
    role: {
      es: "Proyecto de tesis en Diseño y Desarrollo de Software: modelado de base de datos, arquitectura modular del backend en Django, vistas en Next.js y flujo completo de roles y sesiones.",
      en: "Software Design and Development thesis project: database modeling, modular Django backend architecture, Next.js views, and end-to-end role and session flows.",
    },
    outcome: {
      es: "Una plataforma SaaS funcional y desplegada que integra operación del gimnasio, seguimiento deportivo y consultas nutricionales en un solo sistema. Fue el proyecto donde más aprendí sobre arquitectura multi-tenant, control de roles y coherencia entre backend y frontend.",
      en: "A working, deployed SaaS platform bringing gym operations, training tracking and nutrition consultations into one system. It was the project that taught me the most about multi-tenant architecture, role-based access and keeping backend and frontend aligned.",
    },
    stack: ["nextjs", "react", "typescript", "tailwind", "python", "django"],
    links: {
      repo: "https://github.com/Francys999/Lifefit",
      demo: "https://lifefit-delta.vercel.app/",
    },
  },
  {
    slug: "asociacion-sol-radiantes",
    year: "2026",
    category: "web",
    template: false,
    title: {
      es: "El Sol Radiante de Chorrillos",
      en: "El Sol Radiante de Chorrillos",
    },
    summary: {
      es: "Landing page institucional para la asociación de productores, comerciantes y emprendedores de Chorrillos.",
      en: "Institutional landing page for the association of producers, merchants and entrepreneurs of Chorrillos.",
    },
    problem: {
      es: "La asociación necesitaba una presencia digital formal y clara para presentar su misión, actividades de formalización, campañas comerciales y próximos eventos, además de canalizar consultas de socios y aliados sin perderlas entre mensajes sueltos.",
      en: "The association needed a formal, clear digital presence to communicate its mission, formalization work, commercial campaigns and upcoming events, while routing inquiries from members and allies without losing them in scattered chats.",
    },
    approach: {
      es: "Una landing page en Next.js, React y Tailwind CSS con todo el contenido centralizado en un archivo de datos (siteData.js) para facilitar futuras actualizaciones sin tocar los componentes. Incluye hero con video, secciones de identidad, beneficios, próximos eventos, testimonios, galería, mapa interactivo y accesos directos a WhatsApp con mensajes prellenados según el tipo de consulta.",
      en: "A landing page built with Next.js, React and Tailwind CSS with all institutional content centralized in a single data file (siteData.js) so future updates do not require editing components. It includes a video hero, identity and benefits sections, upcoming events, testimonials, gallery, an interactive map, and direct WhatsApp links with pre-filled messages by inquiry type.",
    },
    role: {
      es: "Diseño, estructuración de contenidos, desarrollo completo de componentes en Next.js y Tailwind CSS, integración de contacto por WhatsApp y despliegue en Vercel.",
      en: "Design, content structuring, full component development in Next.js and Tailwind CSS, WhatsApp contact integration, and deployment on Vercel.",
    },
    outcome: {
      es: "Un sitio institucional publicado y adaptable a móvil que respalda la imagen formal de la asociación y dirige de inmediato a nuevos socios, consultas de campañas y posibles alianzas hacia WhatsApp.",
      en: "A live, mobile-friendly institutional site that backs the association's formal presence and routes prospective members, campaign inquiries and institutional allies directly to WhatsApp.",
    },
    stack: ["nextjs", "react", "javascript", "tailwind"],
    links: {
      repo: "https://github.com/Francys999/asociacion-sol-radiantes",
      demo: "https://asociacion-sol-radiantes.vercel.app",
    },
  },
];

/** Solo cuentan como trabajo real las entradas que no son plantilla. */
export const realProjects = projects.filter((p) => !p.template);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
