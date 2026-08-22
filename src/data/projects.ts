/* ============================================================================
 * PROYECTOS
 *
 * ⚠ AQUÍ NO HAY NINGÚN PROYECTO REAL.
 *   Las dos entradas son PLANTILLAS para que veas el diseño del caso de
 *   estudio. Reemplázalas o bórralas.
 *
 * Para añadir uno real: copia una plantilla, pon `template: false`, dale un
 * `slug` único y aparecerá solo en el índice y en /es/work/<slug>.
 * ========================================================================== */

import type { TechId } from "./tech-icons";

/** Las claves se traducen en dict.work.categories. */
export const categoryIds = [
  "software",
  "web",
  "ai",
  "experiment",
  "creative",
  "sport",
] as const;

export type CategoryId = (typeof categoryIds)[number];

/** Un texto en los dos idiomas. */
export type Localized = { es: string; en: string };

export type Project = {
  slug: string;
  year: string;
  category: CategoryId;
  /** Marca una plantilla sin reemplazar, para que la interfaz lo diga. */
  template: boolean;
  title: Localized;
  summary: Localized;
  problem: Localized;
  approach: Localized;
  role: Localized;
  outcome: Localized;
  /** Ids de src/data/tech-icons.ts — se pintan con el logo de la marca. */
  stack: TechId[];
  links: { repo: string | null; demo: string | null };
};

export const projects: Project[] = [
  {
    slug: "plantilla-software",
    year: "20XX",
    category: "software",
    template: true,
    title: {
      es: "Proyecto sin título",
      en: "Untitled Software Project",
    },
    summary: {
      es: "Plantilla — reemplázala en src/data/projects.ts",
      en: "Template — replace it in src/data/projects.ts",
    },
    problem: {
      es: "Describe el problema real en dos o tres frases. ¿Qué estaba roto, faltaba o molestaba lo suficiente como para ponerte a construir? Un problema concreto convence más que uno impresionante.",
      en: "Describe the real problem in two or three sentences. What was broken, missing or annoying enough that you started building? A specific problem convinces more than an impressive one.",
    },
    approach: {
      es: "Cuenta cómo lo atacaste: qué construiste primero, qué tiraste, dónde te ahorró tiempo la IA y la decisión que defenderías en una entrevista.",
      en: "Explain how you attacked it: what you built first, what you threw away, where AI saved you time, and the one decision you'd defend in an interview.",
    },
    role: {
      es: "Qué hiciste tú. Si fue en solitario, dilo: aquí es una fortaleza.",
      en: "What you personally did. If it was solo, say so — here that's a strength.",
    },
    outcome: {
      es: "Qué existe ahora y qué aprendiste. Sin inventar métricas.",
      en: "What exists now and what you learned. Without inventing metrics.",
    },
    stack: ["nextjs", "typescript", "tailwind"],
    links: { repo: null, demo: null },
  },
  {
    slug: "plantilla-ia",
    year: "20XX",
    category: "ai",
    template: true,
    title: {
      es: "Experimento sin título",
      en: "Untitled AI Experiment",
    },
    summary: {
      es: "Plantilla — reemplázala en src/data/projects.ts",
      en: "Template — replace it in src/data/projects.ts",
    },
    problem: {
      es: "La pregunta que te dio curiosidad. Un experimento no tiene que haberse publicado: tiene que haberte enseñado algo.",
      en: "The question you were curious about. An experiment doesn't need to have shipped — it needs to have taught you something.",
    },
    approach: {
      es: "Qué probaste, qué hacía el modelo en realidad y dónde se rompió.",
      en: "What you tried, what the model was actually doing, and where it broke.",
    },
    role: {
      es: "Experimento en solitario.",
      en: "Solo experiment.",
    },
    outcome: {
      es: "Qué te llevaste y hacia dónde podría seguir.",
      en: "What you took away and where it could go next.",
    },
    stack: ["python", "nextjs", "claude"],
    links: { repo: null, demo: null },
  },
];

/** Solo cuentan como trabajo real las entradas que no son plantilla. */
export const realProjects = projects.filter((p) => !p.template);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
