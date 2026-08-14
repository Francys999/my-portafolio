/* ============================================================================
 * VIBECODING — the manifesto. This is the section that has to land.
 * ========================================================================== */

/**
 * The single idea the whole section exists to deliver, split so the
 * correction and the claim can carry different typographic weight.
 */
export const thesis = {
  correction: "AI doesn't write my code for me.",
  claim:
    "It collapses the distance between having an idea and holding the thing.",
} as const;

export const intro =
  "Vibecoding isn't a shortcut around learning. It's what happens when curiosity moves faster than the old workflow allows — when you stop treating an idea as a document to plan and start treating it as something you can have running tonight.";

export type Stage = {
  index: string;
  title: string;
  body: string;
  /** Rendered as a monospace annotation beside the node. */
  note: string;
};

/**
 * A cycle, not a ladder. SHIP feeds back into IDEA — that loop is the
 * whole point, and the section draws it that way.
 */
export const stages: Stage[] = [
  {
    index: "01",
    title: "Curiosity",
    body: "It starts as a question, not a ticket. Why does this work? What if it didn't have to?",
    note: "the engine",
  },
  {
    index: "02",
    title: "Idea",
    body: "The question turns into a shape. Rough, probably wrong, specific enough to start.",
    note: "shape it",
  },
  {
    index: "03",
    title: "AI",
    body: "Scaffolding, unfamiliar APIs, the boring 60%. It buys me the hours I'd rather spend on the hard part.",
    note: "leverage",
  },
  {
    index: "04",
    title: "Prototype",
    body: "Ugly and alive beats polished and theoretical. The prototype tells me what the plan couldn't.",
    note: "make it real",
  },
  {
    index: "05",
    title: "Build",
    body: "Now it matters. Structure, types, the parts I have to actually understand to own.",
    note: "own it",
  },
  {
    index: "06",
    title: "Ship",
    body: "Out of the folder, into the world. Then I look at what's wrong with it and go back to 02.",
    note: "→ loop",
  },
];

export type Principle = {
  n: string;
  title: string;
  body: string;
};

/** Read as a manifesto: short, declarative, no hedging. */
export const principles: Principle[] = [
  {
    n: "I",
    title: "Learn by building",
    body: "A finished tutorial teaches you the tutorial. A broken project teaches you the stack.",
  },
  {
    n: "II",
    title: "AI is a multiplier, not a replacement",
    body: "It multiplies whatever you already bring. Multiply zero and you still get zero.",
  },
  {
    n: "III",
    title: "Prototype before you feel ready",
    body: "Readiness is something you get from the prototype, not something you bring to it.",
  },
  {
    n: "IV",
    title: "Ship, then be embarrassed",
    body: "The version I'm slightly ashamed of taught me more than the one still in a branch.",
  },
  {
    n: "V",
    title: "Stay in the loop",
    body: "Every shipped thing is the input to the next idea. Nothing is really finished.",
  },
];

/** The distinction the section exists to make. */
export const contrast = {
  before: {
    label: "Not this",
    lines: [
      "I know React, Python and JavaScript.",
      "Wait until the plan is complete.",
      "Learn the whole thing, then start.",
      "The stack is the identity.",
    ],
  },
  after: {
    label: "This",
    lines: [
      "I have ideas and I can make them exist.",
      "Get a version breathing tonight.",
      "Start, then learn what the build demands.",
      "The output is the identity.",
    ],
  },
} as const;
