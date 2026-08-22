/* ============================================================================
 * STACK
 *
 * Solo tecnologías que Francys ha declarado. Los ids apuntan a los logos
 * oficiales en tech-icons.ts; los nombres de los grupos se traducen en el
 * diccionario.
 * ========================================================================== */

import type { TechId } from "./tech-icons";

export type TechGroupKey = "dev" | "tools";

export const techGroups: { key: TechGroupKey; items: TechId[] }[] = [
  {
    key: "dev",
    items: [
      "html",
      "css",
      "javascript",
      "typescript",
      "react",
      "nextjs",
      "python",
      "django",
      "node",
      "express",
      "mongodb",
      "tailwind",
      "flutter",
    ],
  },
  {
    key: "tools",
    items: ["git", "github", "docker"],
  },
];

/** Sin logo oficial disponible: se muestra como etiqueta de texto. */
export const toolsWithoutIcon = ["VS Code"];
