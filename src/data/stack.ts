/* ============================================================================
 * STACK — capabilities grouped by intent.
 * No percentages. No progress bars. Nobody is 87% good at CSS.
 * ========================================================================== */

export type StackGroup = {
  index: string;
  title: string;
  /** One line explaining what this group is actually for. */
  note: string;
  items: string[];
};

export const stack: StackGroup[] = [
  {
    index: "01",
    title: "Development",
    note: "The core discipline. Where most of the hours go.",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Python",
      "Django",
      "Node.js",
      "Express",
      "MongoDB",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Flutter",
    ],
  },
  {
    index: "02",
    title: "Tools",
    note: "The workshop. Boring on purpose, non-negotiable in practice.",
    items: ["Git", "GitHub", "Docker", "VS Code"],
  },
  {
    index: "03",
    title: "AI / Vibecoding",
    note: "How the work gets faster without getting shallower.",
    items: [
      "AI-assisted development",
      "Rapid prototyping",
      "Prompt engineering",
      "AI workflows",
      "Experimentation",
      "Product prototyping",
    ],
  },
  {
    index: "04",
    title: "Creative",
    note: "The other half of the same instinct.",
    items: ["Music", "Songwriting", "Visual concepts", "Content creation"],
  },
  {
    index: "05",
    title: "Interests",
    note: "What I read about when nobody is asking me to.",
    items: [
      "Running",
      "Sports technology",
      "Data",
      "AI",
      "Product development",
    ],
  },
];
