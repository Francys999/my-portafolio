"use client";

import { useEffect, useRef } from "react";

const SPACING = 54;
const RADIUS = 300;
const BUCKET_ALPHA = [0.1, 0.18, 0.29, 0.44, 0.66];
const BUCKET_LENGTH = [5, 6, 7.5, 9.5, 12];

/**
 * A field of measurement ticks that orient themselves toward the pointer,
 * like iron filings finding a magnet.
 *
 * Chosen over particles or a starfield because it says something true about
 * Francys: it is an *instrument* — a grid of readings that reorganises
 * around wherever attention is. It also reacts, which makes the first
 * screen something you affect rather than something you watch.
 *
 * Costs: one canvas, five batched paths per frame, capped at ~40fps, paused
 * whenever the hero is off-screen, and fully static on touch devices and
 * under `prefers-reduced-motion`.
 */
export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const animated = !calm.matches && !coarse.matches;

    let width = 0;
    let height = 0;
    let rect = canvas.getBoundingClientRect();
    let frame = 0;
    let last = 0;
    let visible = true;

    const pointer = { x: -99999, y: -99999 };
    const buckets: number[][] = [[], [], [], [], []];

    const resize = () => {
      rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const bucket of buckets) bucket.length = 0;

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const originX = (width - (cols - 1) * SPACING) / 2;
      const originY = (height - (rows - 1) * SPACING) / 2;

      const px = pointer.x - rect.left;
      const py = pointer.y - rect.top;

      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const tx = originX + col * SPACING;
          const ty = originY + row * SPACING;

          // Slow ambient flow so the field breathes with no pointer at all.
          const base =
            Math.sin(tx * 0.0055 + ty * 0.0038 + time * 0.00022) * Math.PI;

          const dx = px - tx;
          const dy = py - ty;
          const distance = Math.hypot(dx, dy);
          const influence =
            distance < RADIUS ? 1 - distance / RADIUS : 0;

          let angle = base;
          if (influence > 0) {
            const target = Math.atan2(dy, dx);
            const raw = target - base;
            // Normalise to the shortest rotation so ticks never spin around.
            const delta = Math.atan2(Math.sin(raw), Math.cos(raw));
            angle = base + delta * influence;
          }

          const bucket = Math.min(4, Math.floor(influence * 5));
          const half = BUCKET_LENGTH[bucket] / 2;
          const cos = Math.cos(angle) * half;
          const sin = Math.sin(angle) * half;

          buckets[bucket].push(tx - cos, ty - sin, tx + cos, ty + sin);
        }
      }

      ctx.lineWidth = 1;
      ctx.lineCap = "round";

      for (let i = 0; i < buckets.length; i++) {
        const points = buckets[i];
        if (points.length === 0) continue;

        ctx.strokeStyle =
          i === 4
            ? `rgba(74, 120, 232, ${BUCKET_ALPHA[i]})`
            : `rgba(233, 231, 226, ${BUCKET_ALPHA[i]})`;

        ctx.beginPath();
        for (let p = 0; p < points.length; p += 4) {
          ctx.moveTo(points[p], points[p + 1]);
          ctx.lineTo(points[p + 2], points[p + 3]);
        }
        ctx.stroke();
      }
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || time - last < 24) return;
      last = time;
      draw(time);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const onScrollOrResize = () => {
      rect = canvas.getBoundingClientRect();
    };

    resize();

    if (!animated) {
      const onStaticResize = () => {
        resize();
        draw(0);
      };
      draw(0);
      window.addEventListener("resize", onStaticResize);
      return () => window.removeEventListener("resize", onStaticResize);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", resize);

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full [mask-image:radial-gradient(115%_95%_at_50%_45%,black_25%,transparent_78%)]"
    />
  );
}
