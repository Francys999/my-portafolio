import type { SocialLink } from "@/data/site";

/**
 * One row of the contact index.
 *
 * When a link hasn't been filled in yet it renders as an explicit empty
 * field rather than a dead `#` — an unfinished portfolio should look
 * unfinished to its owner and never broken to a visitor.
 */
export function LinkRow({ item }: { item: SocialLink }) {
  const filled = Boolean(item.href && item.handle);

  const inner = (
    <>
      <span
        className={`font-display text-[clamp(1.25rem,2.4vw,1.85rem)] leading-none font-medium tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          filled
            ? "text-bone group-hover:translate-x-1.5 group-hover:text-signal"
            : "text-dust"
        }`}
      >
        {item.label}
      </span>

      <span aria-hidden="true" className="h-px flex-1 bg-line" />

      <span className="label-micro hidden text-dust sm:block">{item.note}</span>

      <span
        className={`label-micro ${filled ? "text-ash" : "text-signal"}`}
      >
        {filled ? item.handle : "[ add link ]"}
      </span>
    </>
  );

  const className =
    "group flex items-center gap-4 border-t border-line py-5 sm:gap-6";

  if (!filled) {
    return (
      <li className={className} aria-label={`${item.label} — not added yet`}>
        {inner}
      </li>
    );
  }

  return (
    <li>
      <a
        href={item.href as string}
        target={item.href?.startsWith("mailto:") ? undefined : "_blank"}
        rel="noreferrer noopener"
        data-cursor="Open"
        className={className}
      >
        {inner}
      </a>
    </li>
  );
}
