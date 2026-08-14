"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * A crosshair, not a blob.
 *
 * Replacing the system cursor costs the user precision unless the
 * replacement is itself precise — so the thing at the exact pointer
 * coordinate is a 1px cross, and the soft, spring-lagged ring around it is
 * purely the personality layer.
 *
 * Disabled entirely on coarse pointers and under `prefers-reduced-motion`,
 * where the native cursor is left alone.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const rafRef = useRef<number>(0);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.45 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => setEnabled(fine.matches && !calm.matches);
    sync();

    fine.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("cursor-custom");

    let nextX = -100;
    let nextY = -100;

    const flush = () => {
      x.set(nextX);
      y.set(nextY);
      rafRef.current = 0;
    };

    const onMove = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (!rafRef.current) rafRef.current = requestAnimationFrame(flush);

      const target = (event.target as HTMLElement | null)?.closest?.(
        'a, button, [role="button"], [data-cursor]',
      ) as HTMLElement | null;

      setActive(Boolean(target));
      setHint(target?.dataset.cursor ?? null);
    };

    const onLeave = () => {
      nextX = -100;
      nextY = -100;
      if (!rafRef.current) rafRef.current = requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("cursor-custom");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {/* Precise crosshair — no lag, sits exactly on the pointer. */}
      <motion.div
        style={{ x, y, translate: "-50% -50%" }}
        className="absolute top-0 left-0"
      >
        <span
          className={`absolute top-1/2 left-1/2 block h-px w-3.5 -translate-x-1/2 -translate-y-1/2 transition-colors duration-200 ${
            active ? "bg-signal" : "bg-bone/70"
          }`}
        />
        <span
          className={`absolute top-1/2 left-1/2 block h-3.5 w-px -translate-x-1/2 -translate-y-1/2 transition-colors duration-200 ${
            active ? "bg-signal" : "bg-bone/70"
          }`}
        />
      </motion.div>

      {/* Trailing ring — the part that has a personality. */}
      <motion.div
        style={{ x: ringX, y: ringY, translate: "-50% -50%" }}
        className="absolute top-0 left-0"
      >
        <span
          className={`block rounded-full border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            active
              ? "h-11 w-11 border-signal/70"
              : "h-7 w-7 border-bone/25"
          }`}
        />
        {hint ? (
          <span className="label-micro absolute top-1/2 left-[calc(50%+2rem)] -translate-y-1/2 whitespace-nowrap text-signal">
            {hint}
          </span>
        ) : null}
      </motion.div>
    </div>
  );
}
