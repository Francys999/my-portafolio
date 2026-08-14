/* ============================================================================
 * PROJECTS
 *
 * ⚠ NOTHING HERE IS A REAL PROJECT.
 *   The two entries below are TEMPLATES so the case-study layout renders and
 *   you can see the shape of a filled-in project. Replace or delete them.
 *   The reserved slots underneath are the designed empty state.
 *
 * To add a real project: copy a template, set `template: false`, give it a
 * unique `slug`, and it appears in the index and gets its own page at
 * /work/<slug> automatically. Remove one `reservedSlots` entry to keep the
 * grid balanced.
 * ========================================================================== */

export const categories = [
  "Software",
  "Web",
  "AI",
  "Experiment",
  "Creative",
  "Sport × Tech",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  /** One line, shown in the index row. */
  summary: string;
  year: string;
  category: Category;
  /** Marks an unreplaced template so the UI can flag it honestly. */
  template: boolean;
  /** Case-study body. Keep each one short and specific. */
  problem: string;
  approach: string;
  role: string;
  outcome: string;
  stack: string[];
  links: {
    repo: string | null;
    demo: string | null;
  };
};

export const projects: Project[] = [
  {
    slug: "template-software-project",
    title: "Untitled Software Project",
    summary:
      "Template entry — replace with a real project in src/data/projects.ts",
    year: "20XX",
    category: "Software",
    template: true,
    problem:
      "Describe the actual problem in two or three sentences. What was broken, missing or annoying enough that you decided to build something? Be concrete — a specific problem is more convincing than an impressive one.",
    approach:
      "Explain how you attacked it. What you built first, what you threw away, where AI saved you time, and the one decision you'd defend in an interview. This is the part a recruiter actually reads.",
    role: "What you personally did. If it was solo, say solo — that's a strength here, not a gap.",
    outcome:
      "What exists now, and what you learned. Avoid inventing metrics. 'It works and three people use it' beats a made-up number.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: { repo: null, demo: null },
  },
  {
    slug: "template-ai-experiment",
    title: "Untitled AI Experiment",
    summary:
      "Template entry — replace with a real project in src/data/projects.ts",
    year: "20XX",
    category: "AI",
    template: true,
    problem:
      "Describe the question you were curious about. Experiments don't need to have shipped — they need to have taught you something.",
    approach:
      "What you tried, what the model was actually doing, and where it broke. Show the thinking, not just the result.",
    role: "Solo experiment.",
    outcome: "What you took away from it and where it might go next.",
    stack: ["Python", "Next.js", "TypeScript"],
    links: { repo: null, demo: null },
  },
];

/**
 * The designed empty state. Six categories waiting to be filled — read as a
 * roadmap rather than a gap. Delete entries as real projects replace them.
 */
export const reservedSlots: { category: Category; note: string }[] = [
  { category: "Web", note: "Interfaces that don't look like everyone else's" },
  { category: "Sport × Tech", note: "Training data, turned into something useful" },
  { category: "Experiment", note: "Things built purely to find out" },
  { category: "Creative", note: "Where the code and the music overlap" },
];

/** Only entries that aren't templates count as real work. */
export const realProjects = projects.filter((p) => !p.template);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
