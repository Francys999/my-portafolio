export type ClassValue = string | false | null | undefined;

/** Tiny class joiner. A portfolio does not need clsx + tailwind-merge. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

/** 1 -> "001". Used for the technical indices across the interface. */
export function pad(n: number, width = 3): string {
  return String(n).padStart(width, "0");
}
