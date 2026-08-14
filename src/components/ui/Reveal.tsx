import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger, in ms. */
  delay?: number;
  /** Travel distance. Use `0` for pure fades. */
  y?: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

/**
 * Declarative wrapper over the CSS reveal. Renders on the server — the
 * shared observer in <RevealEngine> flips the attribute at runtime.
 */
export function Reveal({
  children,
  delay = 0,
  y,
  as: Tag = "div",
  className,
  style,
}: RevealProps) {
  return (
    <Tag
      data-reveal=""
      className={className}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          ...(y ? { "--reveal-y": y } : {}),
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
