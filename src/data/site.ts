/* ============================================================================
 * SITE — datos que no cambian con el idioma.
 * El texto traducible vive en src/i18n/dictionaries/.
 * ========================================================================== */

import type { TechId } from "./tech-icons";

export const site = {
  name: "Francys",

  /** TODO: añadir apellido — se usa en los metadatos y en el schema. */
  legalName: "Francys",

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
  | "music"
  | "contact";

/** Las seis secciones del navbar, en orden de lectura. */
export const sections: { id: SectionId; key: NavKey }[] = [
  { id: "about", key: "about" },
  { id: "vibecoding", key: "vibecoding" },
  { id: "work", key: "work" },
  { id: "tech", key: "tech" },
  { id: "music", key: "music" },
  { id: "contact", key: "contact" },
];

export type NavKey =
  | "about"
  | "vibecoding"
  | "work"
  | "tech"
  | "music"
  | "contact";

/* -------------------------------------------------------------------------- */

export type ContactKey = "email" | "phone" | "github" | "linkedin";

export type ContactLink = {
  key: ContactKey;
  /** Lo que se muestra. `null` renderiza un estado vacío explícito. */
  value: string | null;
  href: string | null;
};

/**
 * ⚠ GitHub y LinkedIn siguen vacíos — Francys no los ha dado todavía.
 * Se renderizan como campo vacío, nunca como enlace muerto.
 */
export const contactLinks: ContactLink[] = [
  {
    key: "email",
    value: "francis11444@gmail.com",
    href: "mailto:francis11444@gmail.com",
  },
  {
    key: "phone",
    value: "973 273 406",
    // TODO: añadir prefijo internacional (+51 …) para que funcione desde fuera.
    href: "tel:973273406",
  },
  { key: "github", value: null, href: null },
  { key: "linkedin", value: null, href: null },
];

export type SocialKey = "instagram" | "tiktok" | "youtube" | "soundcloud";

export type SocialLink = {
  key: SocialKey;
  handle: string;
  href: string;
  icon: TechId;
};

const HANDLE = "ifrancyspm";

export const socialLinks: SocialLink[] = [
  {
    key: "instagram",
    handle: `@${HANDLE}`,
    href: `https://instagram.com/${HANDLE}`,
    icon: "instagram",
  },
  {
    key: "tiktok",
    handle: `@${HANDLE}`,
    href: `https://www.tiktok.com/@${HANDLE}`,
    icon: "tiktok",
  },
  {
    key: "youtube",
    handle: `@${HANDLE}`,
    href: `https://www.youtube.com/@${HANDLE}`,
    icon: "youtube",
  },
  {
    key: "soundcloud",
    handle: `@${HANDLE}`,
    href: `https://soundcloud.com/${HANDLE}`,
    icon: "soundcloud",
  },
];

/** Los que tienen sentido en la sección de música. */
export const musicSocials = socialLinks.filter(
  (link) => link.key === "youtube" || link.key === "soundcloud",
);

/** Nombres provisto por Francys, no inferidos. */
export const influences = ["Juice WRLD", "Lil Peep", "Duki", "Asan", "Zell"];
