/* ============================================================================
 * ENGLISH — secondary locale, served at /en.
 *
 * Typed against `Dictionary`, so a key added to es.ts fails the build here
 * until it is translated. That is deliberate: a half-translated portfolio is
 * worse than a monolingual one.
 * ========================================================================== */

import type { Dictionary } from "./es";

export const en: Dictionary = {
  meta: {
    title: "Francys — Software Developer",
    description:
      "Francys — Software Design and Development graduate, developer and creative builder. Code, AI and vibecoding to turn ideas into real products.",
  },

  nav: {
    about: "About",
    vibecoding: "Vibecoding",
    work: "Work",
    tech: "Tech",
    contact: "Contact",
    open: "Menu",
    close: "Close",
    home: "Home",
    backToTop: "Back to top",
    language: "Switch to Spanish",
  },

  hero: {
    statement: "I build things.",
    roles: ["Software Developer", "Creative Builder", "Vibecoder"],
    roleNote: "the difference",
    study: "Graduate · Software Design and Development",
    lead: "Software Design and Development graduate. I use code and AI to turn ideas into products that actually run.",
    availability: "Open to junior roles & projects",
    scroll: "Scroll",
    status: "Currently building",
  },

  threads: ["Software", "AI", "Vibecoding", "Creativity", "Sport"],

  about: {
    title: "About",
    subtitle: "I learn by building.",
    paragraphs: [
      "I'm a Software Design and Development graduate, and almost everything I actually know came from building something that didn't work yet.",
      "I work across web development end to end: React and Next.js on the front, APIs and a database behind them. When the problem is data or automation, Python.",
      "I use AI as a multiplier, not a shortcut. It gets me to the hard part sooner; it doesn't get me out of it.",
    ],
    facts: [
      { key: "Education", value: "Software Design and Development graduate" },
      { key: "Focus", value: "Web frontend and backend" },
      { key: "Method", value: "Build → break → understand → repeat" },
    ],
  },

  vibecoding: {
    title: "Vibecoding",
    subtitle: "How I work.",
    thesis: {
      correction: "AI doesn't write my code.",
      claim: "It closes the distance between having an idea and having it running.",
    },
    loopLabel: "The loop",
    loopNote: "Not a ladder",
    steps: [
      { index: "01", title: "Idea", body: "A question that turns into something specific." },
      { index: "02", title: "AI", body: "The scaffolding and the boring 60%. It buys me hours." },
      { index: "03", title: "Prototype", body: "Ugly and alive beats polished and theoretical." },
      { index: "04", title: "Build", body: "Structure and types — the part I have to understand." },
      { index: "05", title: "Ship", body: "Out of the folder. Then back to 01." },
    ],
    iterate: "Iterate",
    iterateNote: "Nothing is ever really finished",
    contrast: {
      beforeLabel: "Not this",
      afterLabel: "This",
      before: [
        "I know React, Python and JavaScript.",
        "Wait until the plan is complete.",
        "Learn everything, then start.",
      ],
      after: [
        "I have ideas and I can make them exist.",
        "Get a version running tonight.",
        "Start, then learn what the build demands.",
      ],
    },
  },

  work: {
    title: "Work",
    subtitle: "What I've built.",
    intro:
      "An index, not a gallery. Each entry opens the problem, the decision and the result.",
    columns: {
      index: "No.",
      project: "Project",
      summary: "Summary",
      type: "Type",
      year: "Year",
    },
    counter: "{shipped} shipped · {open} slots open",
    templateBadge: "Template — replace",
    reservedLabel: "Reserved",
    reservedCount: "{n} open",
    reservedNote: "Empty on purpose. Filling these is the roadmap",
    editHint: "Template entries live in src/data/projects.ts",
    categories: {
      software: "Software",
      web: "Web",
      ai: "AI",
      experiment: "Experiment",
      creative: "Creative",
      sport: "Sport × Tech",
    },
    reserved: [
      { category: "web", note: "Interfaces that don't look like everyone else's" },
      { category: "sport", note: "Training data turned into something useful" },
      { category: "experiment", note: "Things built purely to find out" },
      { category: "creative", note: "Where code meets design" },
    ],
    sport: {
      label: "Sport × Technology",
      title: "What I want to build.",
      note: "Direction, not a track record",
      items: [
        {
          title: "Running analytics",
          body: "A view that answers “was that actually good?”, not just a map and a pace line.",
        },
        {
          title: "AI training tools",
          body: "Reading a training block the way a coach would.",
        },
        {
          title: "Athlete apps",
          body: "Tools for the person training, not for the platform collecting the data.",
        },
      ],
    },
    caseStudy: {
      back: "Work",
      problem: "Problem",
      approach: "Approach",
      role: "My role",
      outcome: "Outcome",
      builtWith: "Built with",
      links: "Links",
      repo: "Repository",
      demo: "Live demo",
      next: "Next",
      templateWarning:
        "Template entry: this is the case-study layout with placeholder copy, not a real project.",
    },
  },

  tech: {
    title: "Tech",
    subtitle: "What I work with.",
    note: "No progress bars. Nobody is 87% good at CSS",
    groups: {
      dev: "Development",
      tools: "Tools",
      ai: "AI & Vibecoding",
      creative: "Creative",
    },
    aiItems: [
      "AI-assisted development",
      "Rapid prototyping",
      "Prompt engineering",
      "AI workflows",
      "Experimentation",
    ],
    creativeItems: ["Visual concepts", "Content creation"],
  },

  contact: {
    title: "Contact",
    subtitle: "Let's talk.",
    headlineTop: "Have an idea?",
    headlineBottom: "Let's build something",
    lead: "Junior roles, a project that needs building, or something you want to make exist.",
    emptyLink: "[ add ]",
    labels: {
      email: "Email",
      whatsapp: "WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    notes: {
      email: "Fastest route",
      whatsapp: "Messages only, no calls",
      github: "The code",
      linkedin: "The professional side",
    },
  },

  footer: {
    rights: "Made with code, curiosity and too many open tabs.",
  },

  notFound: {
    code: "Error 404",
    title: "This doesn't\nexist yet.",
    body: "Which, to be fair, is true of most things until somebody builds them.",
    back: "Back to the start",
  },
};
