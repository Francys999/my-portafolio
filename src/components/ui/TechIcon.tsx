import { techIcons, type TechId } from "@/data/tech-icons";

type TechIconProps = {
  id: TechId;
  /** Pixel size of the square mark. */
  size?: number;
  className?: string;
};

/**
 * A brand mark in its own colour.
 *
 * Colour is doing real work here: on a page where everything else is bone,
 * ash and one accent, the logos are the only place with a full spectrum —
 * which makes the tech section instantly scannable without a single label
 * having to be read.
 */
export function TechIcon({ id, size = 22, className }: TechIconProps) {
  const icon = techIcons[id];

  return (
    <svg
      role="img"
      aria-label={icon.label}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={icon.hex}
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}

export function techLabel(id: TechId): string {
  return techIcons[id].label;
}
