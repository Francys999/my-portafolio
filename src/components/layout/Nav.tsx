"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { navigation, site } from "@/data/site";
import type { SectionId } from "@/data/site";

const MENU_ITEMS = navigation.filter((item) => item.id !== "index");

export function Nav() {
  const [active, setActive] = useState<SectionId>("index");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* --- which section owns the middle of the screen ---------------------- */
  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* --- the bar earns a background only once content is behind it -------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* --- overlay: lock the page, and let Escape out ----------------------- */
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

  return (
    <div className="fixed inset-x-0 top-0 z-40">
      <header
        /* Fully opaque once scrolled: a translucent bar let section
           headings smear through it, and a blur costs a fullscreen filter
           on every scroll frame for the privilege. */
        className={`transition-colors duration-500 ${
          scrolled ? "bg-ink" : "bg-transparent"
        }`}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between">
          {/* Wordmark — also the way home. */}
          <Link
            href="/#index"
            onClick={close}
            className="group flex items-center gap-2.5"
            aria-label={`${site.name} — back to top`}
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inset-0 animate-ping bg-signal opacity-60 [animation-duration:2.4s]" />
              <span className="relative inline-flex h-1.5 w-1.5 bg-signal" />
            </span>
            <span className="label text-bone transition-colors duration-300 group-hover:text-signal">
              {site.name}
            </span>
          </Link>

          {/* Desktop index */}
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {MENU_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`label group flex items-baseline gap-1.5 transition-colors duration-300 ${
                        isActive
                          ? "text-bone"
                          : "text-ash hover:text-bone"
                      }`}
                    >
                      <span
                        className={`label-micro transition-colors duration-300 ${
                          isActive ? "text-signal" : "text-dust"
                        }`}
                      >
                        {item.index}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-index"
            className="label flex items-center gap-2 text-bone lg:hidden"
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
            {open ? "Close" : "Index"}
          </button>
        </div>

        <div
          className={`h-px w-full transition-opacity duration-500 ${
            scrolled ? "bg-line opacity-100" : "opacity-0"
          }`}
        />
      </header>

      {/* --- Mobile overlay ------------------------------------------------ */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-[4.5rem] bg-ink lg:hidden"
          >
            <nav aria-label="Sections" className="wrap flex h-full flex-col pt-10">
              <ul>
                {MENU_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.04 * i,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border-b border-line"
                  >
                    <Link
                      href={`/#${item.id}`}
                      onClick={close}
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span
                        className={`label-micro ${
                          active === item.id ? "text-signal" : "text-dust"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className="font-display text-3xl font-medium tracking-[-0.03em]">
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <p className="label-micro mt-auto pb-10 text-dust">
                {site.availability}
              </p>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
