"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reading position as a number and as a line.
 *
 * Orientation is a UX requirement, not decoration — on a single-document
 * site the visitor needs to know how much is left. Updates are coalesced
 * into one rAF per frame and the fill uses a transform, so scrolling stays
 * on the compositor.
 */
export function ScrollMeter() {
  const [percent, setPercent] = useState(0);
  const fillRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const read = () => {
      frameRef.current = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${ratio})`;
      }
      setPercent(Math.round(ratio * 100));
    };

    const onScroll = () => {
      if (!frameRef.current) frameRef.current = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div className="absolute right-3 bottom-14 hidden items-center gap-3 lg:flex lg:flex-col">
      <span className="relative block h-24 w-px bg-line-strong">
        <span
          ref={fillRef}
          className="absolute inset-0 block origin-top bg-signal"
          style={{ transform: "scaleY(0)" }}
        />
      </span>
      <span className="label-micro text-dust tabular-nums [writing-mode:vertical-rl]">
        {String(percent).padStart(3, "0")}%
      </span>
    </div>
  );
}
