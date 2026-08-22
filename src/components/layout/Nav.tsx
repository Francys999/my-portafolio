"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { sections, site, type SectionId } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { LocaleSwitch } from "@/components/ui/LocaleSwitch";

/**
 * Takes only `dict.nav`, not the whole dictionary: everything handed to a
 * Client Component is serialised into the page payload, so the nav should
 * not be shipping the case-study copy along with it.
 */
export function Nav({
  locale,
  nav,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
}) {
  const [active, setActive] = useState<SectionId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* --- which section owns the middle of the screen ---------------------- */
  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);
  const home = `/${locale}`;

  return (
    <div className="fixed inset-x-0 top-0 z-40">
      <header
        className={`transition-colors duration-500 ${
          scrolled ? "bg-ink" : "bg-transparent"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between sm:h-[4.5rem]">
          <Link
            href={home}
            onClick={close}
            className="group flex items-center gap-2.5"
            aria-label={`${site.name} — ${nav.home}`}
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inset-0 animate-ping bg-signal opacity-60 [animation-duration:2.4s]" />
              <span className="relative inline-flex h-1.5 w-1.5 bg-signal" />
            </span>
            <span className="label text-bone transition-colors duration-300 group-hover:text-signal">
              {site.name}
            </span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <nav aria-label={nav.home}>
              <ul className="flex items-center gap-7">
                {sections.map((section) => {
                  const isActive = active === section.id;
                  return (
                    <li key={section.id}>
                      <Link
                        href={`${home}#${section.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`label transition-colors duration-300 ${
                          isActive ? "text-bone" : "text-ash hover:text-bone"
                        }`}
                      >
                        {nav[section.key]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <span aria-hidden="true" className="h-3 w-px bg-line-strong" />

            <LocaleSwitch locale={locale} label={nav.language} />
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-5 lg:hidden">
            <LocaleSwitch locale={locale} label={nav.language} />

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="label flex items-center gap-2 text-bone"
            >
              <span className="grid h-3 w-4 place-items-center">
                <span
                  className={`col-start-1 row-start-1 h-px w-4 bg-current transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "rotate-45" : "-translate-y-[3px]"
                  }`}
                />
                <span
                  className={`col-start-1 row-start-1 h-px w-4 bg-current transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "-rotate-45" : "translate-y-[3px]"
                  }`}
                />
              </span>
              {open ? nav.close : nav.open}
            </button>
          </div>
        </div>

        <div
          className={`h-px w-full transition-opacity duration-500 ${
            scrolled ? "bg-line opacity-100" : "opacity-0"
          }`}
        />
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-16 bg-ink lg:hidden"
          >
            <nav aria-label={nav.home} className="wrap pt-8">
              <ul>
                {sections.map((section, i) => (
                  <motion.li
                    key={section.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.04 * i,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border-b border-line"
                  >
                    <Link
                      href={`${home}#${section.id}`}
                      onClick={close}
                      className="block py-4 font-display text-3xl font-medium tracking-[-0.03em]"
                    >
                      {nav[section.key]}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
