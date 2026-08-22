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
      "Francys — software developer and creative builder. Code, AI and vibecoding to turn ideas into real products. Music and sport too.",
  },

  nav: {
    about: "About",
    vibecoding: "Vibecoding",
    work: "Work",
    tech: "Tech",
    music: "Music",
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
    study: "Software Design & Development",
    lead: "I study Software Design & Development. I use code and AI to turn ideas into products that actually run.",
    availability: "Open to internships & junior roles",
    scroll: "Scroll",
    status: "Currently building",
  },

  threads: ["Software", "AI", "Vibecoding", "Creativity", "Music", "Sport"],

  about: {
    title: "About",
    subtitle: "I learn by building.",
    paragraphs: [
      "I study Software Design & Development, and almost everything I know came from building something that didn't work yet.",
      "I use AI as a multiplier, not a shortcut — it gets me to the hard part sooner. Outside the editor I make music and I run. Same instinct, different output.",
    ],
    facts: [
      { key: "Studying", value: "Software Design & Development" },
      { key: "Method", value: "Build → break → understand → repeat" },
      { key: "Also", value: "Music, running and sports technology" },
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
      { category: "creative", note: "Where the code and the music overlap" },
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
    creativeItems: [
      "Music",
      "Songwriting",
      "Visual concepts",
      "Content creation",
    ],
  },

  music: {
    title: "Music",
    subtitle: "The other way of creating.",
    bridge: {
      lead: "Software is how I",
      leadAccent: "build",
      leadEnd: "things.",
      tail: "Music is how I",
      tailAccent: "say",
      tailEnd: " them.",
    },
    paragraph:
      "I write and produce emotional trap and emo rap. Same process as a project: a rough idea, a version that clearly isn't it yet, and as many iterations as it takes until it is.",
    genresLabel: "What it involves",
    genres: [
      "Songwriting",
      "Emotional trap",
      "Emo rap",
      "Production",
      "Visual identity",
      "Content",
    ],
    influencesLabel: "Influences",
    listenLabel: "Listen",
  },

  contact: {
    title: "Contact",
    subtitle: "Let's talk.",
    headlineTop: "Have an idea?",
    headlineBottom: "Let's build something",
    lead: "Internships, junior roles, a project that needs building, or something you want to make exist.",
    emptyLink: "[ add ]",
    socialsLabel: "Social",
    labels: {
      email: "Email",
      phone: "Phone",
      github: "GitHub",
      linkedin: "LinkedIn",
      instagram: "Instagram",
      tiktok: "TikTok",
      youtube: "YouTube",
      soundcloud: "SoundCloud",
    },
    notes: {
      email: "Fastest route",
      phone: "Direct call",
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
