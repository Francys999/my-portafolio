/* ============================================================================
 * ABOUT — written to sound like a person, not a company.
 * Every statement here traces back to something Francys actually said.
 * ========================================================================== */

export const about = {
  heading: "A developer who\nlearns by building.",

  /** Each entry is one paragraph. Order matters — this is a narrative. */
  paragraphs: [
    "I'm Francys. I'm studying Software Design & Development, and honestly most of what I know came from building something that didn't work yet and refusing to leave it that way.",
    "My first reaction to an idea isn't a plan — it's an editor. Get a rough version breathing, look at what's actually wrong with it, fix that. Repeat. That loop has taught me more than any tutorial I've finished, and I've abandoned a lot of tutorials.",
    "AI is part of how I work now. Not as a way around understanding something — as a way to close the gap between having an idea and holding it. It means I build more, break more, and get to the interesting problems faster. I still have to know why the thing works. That part never got outsourced.",
    "Outside the editor I make music as Francys Ninee, and I run. Different outputs, same instinct: start something, stay with it until it exists.",
    "The thing I'm most curious about right now is where software meets athletic performance — training data, what it actually tells you, and the tools nobody has built yet.",
  ],

  /**
   * Read as a spec sheet next to the prose: the machine describing the human.
   * Values are facts provided by Francys — no fabricated metrics.
   */
  facts: [
    { key: "Discipline", value: "Software development" },
    { key: "Studying", value: "Software Design & Development" },
    { key: "Method", value: "Build → break → understand → repeat" },
    { key: "Tooling", value: "AI as leverage, not autopilot" },
    { key: "Also", value: "Music, running, sports technology" },
  ],
} as const;
