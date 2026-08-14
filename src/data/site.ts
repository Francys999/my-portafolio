/* ============================================================================
 * SITE — identity, navigation and contact.
 *
 * ⚠ REPLACE BEFORE DEPLOY — every value marked `TODO` below is a placeholder.
 *   Nothing here invents a fact about Francys. Where information was not
 *   provided, the field is `null` and the interface renders an explicit
 *   "[ ADD LINK ]" state instead of a broken or fabricated one.
 * ========================================================================== */

export const site = {
  /** Display name used for the wordmark. */
  name: "Francys",

  /** TODO: add surname — used for SEO metadata and structured data. */
  legalName: "Francys",

  /** Artist alias. Same person, different output. */
  alias: "Francys Ninee",

  /** The one line a recruiter reads first. */
  role: "Software Developer & Creative Builder",

  /** The idea the whole site is built around. */
  statement: "I build things.",

  /** Meta description — 155 chars or under. */
  description:
    "Francys — software developer and creative builder. Code, AI and vibecoding to turn ideas into real products. Music as Francys Ninee. Running and sports tech.",

  /** TODO: replace with the real production domain before deploying. */
  url: "https://francys.dev",

  /** What he's studying. Provided, not invented. */
  study: "Software Design & Development",

  /** Recruiter-facing signal. Stated goal, not a fabricated claim. */
  availability: "Open to internships & junior roles",
} as const;

/* -------------------------------------------------------------------------- */

export type SectionId =
  | "index"
  | "about"
  | "vibecoding"
  | "work"
  | "sport"
  | "creative"
  | "stack"
  | "contact";

export type NavItem = {
  id: SectionId;
  /** Two-digit chapter number shown in the rail and the nav. */
  index: string;
  label: string;
  /** Short form used on narrow viewports. */
  short: string;
};

/**
 * The scroll narrative, in order. The site is one continuous document —
 * a person is not a set of tabs.
 */
export const navigation: NavItem[] = [
  { id: "index", index: "00", label: "Index", short: "Index" },
  { id: "about", index: "01", label: "About", short: "About" },
  { id: "vibecoding", index: "02", label: "Vibecoding", short: "Vibe" },
  { id: "work", index: "03", label: "Work", short: "Work" },
  { id: "sport", index: "04", label: "Sport × Tech", short: "Sport" },
  { id: "creative", index: "05", label: "Creative", short: "Create" },
  { id: "stack", index: "06", label: "Stack", short: "Stack" },
  { id: "contact", index: "07", label: "Contact", short: "Contact" },
];

/* -------------------------------------------------------------------------- */

export type SocialLink = {
  label: string;
  /** Handle or address. `null` renders an explicit empty-field state. */
  handle: string | null;
  /** Full URL (or `mailto:`). `null` renders as non-interactive. */
  href: string | null;
  /** Surfaced in the contact index as a one-word purpose. */
  note: string;
};

/**
 * TODO: fill in every `handle` / `href` below.
 * They are intentionally `null` — the UI shows "[ ADD LINK ]" so an
 * unfinished field can never ship silently as a dead link.
 */
export const socials: SocialLink[] = [
  {
    label: "Email",
    handle: null,
    href: null,
    note: "Fastest route",
  },
  {
    label: "GitHub",
    handle: null,
    href: null,
    note: "The code",
  },
  {
    label: "LinkedIn",
    handle: null,
    href: null,
    note: "The professional side",
  },
  {
    label: "Instagram",
    handle: null,
    href: null,
    note: "The visual side",
  },
];

/** Where the music lives. Same treatment: no invented links. */
export const musicLinks: SocialLink[] = [
  { label: "Spotify", handle: null, href: null, note: "Listen" },
  { label: "YouTube", handle: null, href: null, note: "Watch" },
  { label: "SoundCloud", handle: null, href: null, note: "Demos" },
];

/** Small human signals, used sparingly across the page. */
export const microcopy = {
  status: "Currently building",
  footer: "Made with code, curiosity and too many open tabs.",
  ongoing: "Still figuring it out. Still building.",
} as const;
