/* ============================================================================
 * LOCALES
 *
 * Spanish is the default and lives at /es. English is the secondary locale at
 * /en. Both are statically prerendered — the language switch is a plain link,
 * not client state, so it works without JavaScript and each language has its
 * own indexable URL.
 * ========================================================================== */

export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

/** Shown in the language switch. */
export const localeLabels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};

/** For the `hreflang` attributes and the `lang` attribute on <html>. */
export const localeTags: Record<Locale, string> = {
  es: "es-ES",
  en: "en-US",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** The other locale — the one the switch points at. */
export function otherLocale(current: Locale): Locale {
  return current === "es" ? "en" : "es";
}
