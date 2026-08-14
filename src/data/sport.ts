/* ============================================================================
 * SPORT × TECHNOLOGY
 *
 * Framed explicitly as intent, not as a track record. These are problems
 * Francys wants to solve — the section is titled that way so nothing here
 * can be misread as shipped work.
 * ========================================================================== */

export const sport = {
  kicker: "Things I want to build",
  heading: "Running taught me\nwhat data is for.",
  intro:
    "I run. Which means I generate a lot of numbers about myself and mostly ignore them, like everyone else with a watch. The interesting problem isn't collecting the data — it's building the thing that finally makes it mean something. This is where I want my next projects to live.",
  /** Kept honest: this is a wishlist, and the UI says so. */
  disclaimer:
    "Not shipped work. A direction — the intersection I'm aiming my next builds at.",
} as const;

export type Concept = {
  index: string;
  title: string;
  body: string;
  tags: string[];
};

export const concepts: Concept[] = [
  {
    index: "01",
    title: "Running analytics",
    body: "A session view that answers 'was that actually good?' instead of just showing me a map and a pace line.",
    tags: ["Data", "Visualisation"],
  },
  {
    index: "02",
    title: "AI training tools",
    body: "A model that reads a training block the way a coach would — trend, fatigue, whether the plan still fits the athlete.",
    tags: ["AI", "Python"],
  },
  {
    index: "03",
    title: "Performance dashboards",
    body: "Fewer metrics, better ones. Most sports dashboards optimise for looking impressive rather than being read.",
    tags: ["Product", "UI"],
  },
  {
    index: "04",
    title: "Athlete apps",
    body: "Tools built for the person doing the training, not for the platform collecting the data.",
    tags: ["Mobile", "Flutter"],
  },
  {
    index: "05",
    title: "Wearables & sensors",
    body: "Getting raw signal out of the devices people already wear, and doing something honest with it.",
    tags: ["Hardware", "APIs"],
  },
  {
    index: "06",
    title: "Sports data pipelines",
    body: "The unglamorous layer underneath all of the above. Ingest, clean, model, make it queryable.",
    tags: ["Backend", "MongoDB"],
  },
];
