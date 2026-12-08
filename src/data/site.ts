/* ============================================================================
 * SITE — datos que no cambian con el idioma.
 * El texto traducible vive en src/i18n/dictionaries/.
 * ========================================================================== */

export const site = {
  name: "Francys",

  /** Se usa en los metadatos y en el schema. */
  legalName: "Francis Pomasoncco Martinez",

  /** TODO: dominio real antes de desplegar. */
  url: "https://francys.dev",
} as const;

/* -------------------------------------------------------------------------- */

export type SectionId =
  | "inicio"
  | "about"
  | "vibecoding"
  | "work"
  | "tech"
  | "contact";

/** Las secciones del navbar, en orden de lectura. */
export const sections: { id: SectionId; key: NavKey }[] = [
  { id: "about", key: "about" },
  { id: "vibecoding", key: "vibecoding" },
  { id: "work", key: "work" },
  { id: "tech", key: "tech" },
  { id: "contact", key: "contact" },
];

export type NavKey = "about" | "vibecoding" | "work" | "tech" | "contact";

/* -------------------------------------------------------------------------- */

export type ContactKey = "email" | "whatsapp" | "github" | "linkedin";

export type ContactLink = {
  key: ContactKey;
  /** Lo que se muestra. `null` renderiza un estado vacío explícito. */
  value: string | null;
  href: string | null;
  /** Abre en una pestaña nueva (enlaces a otros sitios). */
  external?: boolean;
};

/** Número en formato internacional, sin espacios ni «+», para wa.me. */
const WHATSAPP = "51973273406";

export const contactLinks: ContactLink[] = [
  {
    key: "email",
    value: "francis11444@gmail.com",
    href: "mailto:francis11444@gmail.com",
  },
  {
    // Solo mensajes: el enlace abre un chat de WhatsApp, no una llamada.
    key: "whatsapp",
    value: "+51 973 273 406",
    href: `https://wa.me/${WHATSAPP}`,
    external: true,
  },
  {
    key: "github",
    value: "github.com/Francys999",
    href: "https://github.com/Francys999",
    external: true,
  },
  {
    key: "linkedin",
    value: "in/francis-pomasoncco-martinez",
    href: "https://www.linkedin.com/in/francis-pomasoncco-martinez-365b92213/",
    external: true,
  },
];

/** Perfiles públicos, para el schema de la persona (sameAs). */
export const profileUrls = contactLinks
  .filter((link) => link.key === "github" || link.key === "linkedin")
  .map((link) => link.href as string);
