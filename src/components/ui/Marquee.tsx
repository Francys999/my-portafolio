import { Fragment } from "react";

type MarqueeProps = {
  items: readonly string[];
  /** Seconds for one full pass. Slower reads as confidence. */
  duration?: number;
  className?: string;
};

/**
 * The words that describe Francys, on one endless line.
 *
 * The point isn't the motion — it's that software, AI, creativity and sport are
 * shown as items in a single list rather than as separate departments.
 */
export function Marquee({ items, duration = 42, className }: MarqueeProps) {
  const track = (
    <div
      className="marquee__track"
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      aria-hidden="true"
    >
      {items.map((item, i) => (
        <Fragment key={`${item}-${i}`}>
          <span className="font-display text-[clamp(1.6rem,4.5vw,3.25rem)] leading-none font-medium tracking-[-0.035em] whitespace-nowrap text-bone/85">
            {item}
          </span>
          <span
            className="mx-[clamp(1.25rem,3.5vw,3rem)] block h-1.5 w-1.5 shrink-0 bg-signal"
            aria-hidden="true"
          />
        </Fragment>
      ))}
    </div>
  );

  return (
    <div className={className}>
      {/* The list exists once for assistive tech, then twice for the loop. */}
      <span className="sr-only">{items.join(", ")}</span>
      <div className="marquee">
        {track}
        {track}
      </div>
    </div>
  );
}
