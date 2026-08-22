import { es, type Dictionary } from "./dictionaries/es";
import { en } from "./dictionaries/en";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { es, en };

/**
 * Both dictionaries are plain modules, so they are bundled at build time and
 * every page is statically prerendered per locale — no runtime fetch, no
 * loading state, no flash of the wrong language.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
export * from "./config";
