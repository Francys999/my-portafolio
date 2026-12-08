import type { ReactNode } from "react";
import type { SectionId } from "@/data/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: SectionId;
  index: string;
  title: string;
  subtitle?: string;
  /** Small right-aligned annotation on the rule. */
  meta?: string;
  /** Splits the title into colour fringes. Currently unused; kept for reuse. */
  chromatic?: boolean;
  children: ReactNode;
  className?: string;
};

/**
 * Every section announces itself the same way: a number, a rule, then a large
 * title you can find while scrolling fast.
 *
 * The earlier version used a small monospace label, which was more elegant
 * and much harder to scan. On a page someone skims in fifteen seconds, being
 * findable beats being subtle.
 */
export function Section({
  id,
  index,
  title,
  subtitle,
  meta,
  chromatic,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("band scroll-mt-20 border-t border-line", className)}
    >
      <div className="wrap">
        <header className="mb-12 sm:mb-16">
          <Reveal className="mb-7 flex items-center gap-4 sm:mb-9">
            <span className="label-micro text-signal">{index}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            {meta ? (
              <span className="label-micro hidden text-dust sm:block">
                {meta}
              </span>
            ) : null}
          </Reveal>

          <Reveal delay={60}>
            <h2
              id={`${id}-title`}
              data-text={chromatic ? title : undefined}
              className={cn(
                "text-title font-semibold tracking-[-0.04em]",
                chromatic && "chromatic",
              )}
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-3 text-lead font-light text-ash">{subtitle}</p>
            ) : null}
          </Reveal>
        </header>

        {children}
      </div>
    </section>
  );
}
