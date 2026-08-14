import { ScrollMeter } from "./ScrollMeter";

function CornerTick({ className }: { className: string }) {
  return (
    <span className={`absolute ${className}`}>
      <span className="absolute top-1/2 left-1/2 block h-px w-2.5 -translate-x-1/2 -translate-y-1/2 bg-signal/60" />
      <span className="absolute top-1/2 left-1/2 block h-2.5 w-px -translate-x-1/2 -translate-y-1/2 bg-signal/60" />
    </span>
  );
}

/**
 * A hairline frame inset from the viewport edge, with registration marks at
 * the corners.
 *
 * It does one honest job: it turns the browser window into a held object.
 * Everything inside reads as being *on* something rather than floating in a
 * void, which is what separates this from a black-background template.
 */
export function Frame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-[var(--spacing-frame)] z-50 border border-line"
    >
      <CornerTick className="top-0 left-0 h-4 w-4" />
      <CornerTick className="top-0 right-0 h-4 w-4" />
      <CornerTick className="bottom-0 left-0 h-4 w-4" />
      <CornerTick className="bottom-0 right-0 h-4 w-4" />

      {/* One rail, not two. The thesis already appears in the hero — repeating
          it on the edge would be decoration pretending to be identity. */}
      <ScrollMeter />
    </div>
  );
}
