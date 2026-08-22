"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, type Locale } from "@/i18n/config";

/**
 * A pair of links, not a dropdown and not client state.
 *
 * Each language is a real URL, so the switch works with JavaScript off, can
 * be opened in a new tab, and gives search engines two indexable pages
 * instead of one page that changes under them.
 */
export function LocaleSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();

  /** /es/work/x -> /en/work/x */
  const swap = (next: Locale) => {
    const segments = pathname.split("/");
    segments[1] = next;
    return segments.join("/") || `/${next}`;
  };

  return (
    <div
      className="flex items-center gap-1.5"
      role="group"
      aria-label={label}
    >
      {locales.map((option, i) => {
        const active = option === locale;
        return (
          <span key={option} className="flex items-center gap-1.5">
            {i > 0 ? (
              <span aria-hidden="true" className="text-dust">
                /
              </span>
            ) : null}
            {active ? (
              <span className="label text-bone" aria-current="true">
                {localeLabels[option]}
              </span>
            ) : (
              <Link
                href={swap(option)}
                hrefLang={option}
                className="label text-dust transition-colors duration-300 hover:text-bone"
              >
                {localeLabels[option]}
              </Link>
            )}
          </span>
        );
      })}
    </div>
  );
}
