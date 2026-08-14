"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One IntersectionObserver for the entire document.
 *
 * Sections stay Server Components and simply declare `data-reveal` on the
 * elements that should animate in. The transition itself lives in CSS, so
 * nothing about the reveal system ships JavaScript per element — and a
 * `<noscript>` rule in the layout guarantees content is visible if this
 * never runs.
 */
export function RevealEngine() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '[data-reveal]:not([data-reveal="in"])',
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-reveal", "in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-reveal", "in");
          observer.unobserve(entry.target);
        }
      },
      // Fire slightly before the element is fully on screen so the motion
      // reads as "already happening" rather than "triggered by me".
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
