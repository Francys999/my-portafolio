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
];

/** Solo cuentan como trabajo real las entradas que no son plantilla. */
export const realProjects = projects.filter((p) => !p.template);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
