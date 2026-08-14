import type { ReactNode } from "react";
import type { SectionId } from "@/data/site";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: SectionId;
  /** Two-digit chapter number. Matches the navigation. */
  index: string;
  /** The machine-readable name of the chapter. */
  label: string;
  /** Optional right-aligned annotation in the header rule. */
  meta?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Every chapter opens the same way: index, name, hairline, annotation.
 *
 * The repetition is the point — it is the one structural constant that lets
 * the sections underneath differ wildly in layout without the document ever
 * feeling like a collection of unrelated pages.
 */
export function Section({
  id,
  index,
  label,
  meta,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className={cn("band relative scroll-mt-24", className)}
    >
      <div className="wrap">
        <header className="flex items-center gap-4 pb-12 sm:pb-16" data-reveal="">
          <span className="label-micro text-signal">{index}</span>
          <h2 id={`${id}-label`} className="label text-bone">
            {label}
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          {meta ? (
            <span className="label-micro hidden text-dust sm:block">{meta}</span>
          ) : null}
        </header>

        {children}
      </div>
    </section>
  );
}
