/**
 * The AWT story (PwC), in Arnab's own words (told 15 Dec 2026). One place to edit: change the beats, the quote or the stack.
 * Facts come from him and the CV (Lebenslauf, Dec 2026). No names of managers, directors or partners, and no numbers
 * beyond the ones he gave (about six months in, two people on the team).
 */
export interface StoryChapter {
  /** small mono label above the text */
  label: string;
  /** one or more paragraphs; **bold** is supported */
  text: string[];
  /** a highlighted beat, drawn in the acid colour (the mistake and lesson) */
  tone?: "lesson";
}

export const story = {
  /** big word in the section */
  name: "AWT",
  /** sticker line under the name */
  kicker: "From a tool for myself to an official PwC project",
  /** the order the chapters are shown in */
  chapters: [
    {
      label: "The itch",
      text: [
        "At PwC I was moving requests by hand between **ServiceNow** and **Azure DevOps**, over and over. So I built a small tool just for myself that put both in one place, and I could check everything at a glance.",
      ],
    },
    {
      label: "Someone noticed",
      text: [
        'One day my manager saw me using it and asked, "What is this?" I told her how I designed it and why. She liked it and said: pitch it to the director.',
      ],
    },
    {
      label: "The pitch",
      text: [
        "The director loved it and sent me to the partner. So I pitched to the partner and several directors, all together. I was about six months into my career and honestly nervous.",
        "They all appreciated it, and they made it an **official project**.",
      ],
    },
    {
      label: "It became real",
      text: [
        "I became the **team lead**, with two people working with me, and all the ownership and responsibility was mine. My child project. Now my whole team uses it, requests keep coming (improve this, improve that), and I keep improving it.",
        "At PwC you usually have to find yourself a client project. This time I made my own. I was on NGA, a big client project, at the same time, but AWT is what I'm most proud of.",
      ],
    },
    {
      label: "My mistake",
      tone: "lesson",
      text: [
        "I **over-engineered** it. I was freaking out about demoing to partners and directors, so I kept adding things until it was complicated.",
        "My manager stopped me: you're over-engineering, and the bill will skyrocket. So I reverted and cut it down to **minimal engineering**. Lesson learned.",
      ],
    },
    {
      label: "Letting go",
      text: [
        "When I left PwC, I did a proper knowledge transfer to the colleague working with me, so it keeps running. Ownership is what I loved: from me, by me, and everyone uses it.",
      ],
    },
  ] satisfies StoryChapter[],
  /** the pull-quote, shown after this many beats (4 = after "It became real") */
  quote: { text: "Before me, there was no AWT.", note: "AWT stands for Aura Walkthrough.", after: 4 },
  stack: [
    "React.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Prisma ORM",
    "Azure Functions",
    "Azure DevOps MCP",
    "LLMs",
  ],
  stackLabel: "Stack",
  /** extra story chapters Arnab adds later: same shape as the chapters above. Empty = nothing shown. */
  more: [] as StoryChapter[],
};

/**
 * The AWT case study (page /work/awt/, bib and popup). Everything here restates the story above or the CV;
 * no names of people and no numbers beyond the ones Arnab gave.
 */
export const awt = {
  slug: "awt",
  name: "AWT",
  kind: "Internal PwC project · Aura Walkthrough",
  tagline: "Before me, there was no AWT.",
  summary:
    "The tool I built for myself at PwC to stop moving requests by hand between ServiceNow and Azure DevOps. It became an official project, I led it as team lead, and my whole team uses it.",
  /** one line per beat, for the popup */
  highlights: [
    {
      label: "The itch",
      text: "I was moving requests by hand between ServiceNow and Azure DevOps, so I built one place to check both.",
    },
    {
      label: "Someone noticed",
      text: "My manager saw me using it, liked how and why I built it, and told me to pitch it.",
    },
    {
      label: "The pitch",
      text: "A director sent me to the partner. I pitched to the partner and several directors, about six months into my career. It became an official project.",
    },
    { label: "It became real", text: "I became team lead, with two people working with me. My whole team uses it." },
    {
      label: "My mistake",
      text: "I over-engineered it. My manager stopped me, and I cut it back to minimal engineering.",
    },
    { label: "Letting go", text: "When I left PwC, I did a proper knowledge transfer so it keeps running." },
  ],
  /** what it does (from the CV) */
  does: [
    "Turns ServiceNow requests (RITMs) into Azure DevOps work items (Product Backlog Items) automatically.",
    "Keeps the two systems in sync, in both directions.",
    "Handles approvals and team assignment, with a live status dashboard.",
    "An AI assistant on LLMs and the Azure DevOps MCP server, with guardrails and evals.",
  ],
  learned: [
    "Build what the job needs. I over-engineered it because I was nervous about the demo, and my manager was right: the bill would have skyrocketed. Minimal engineering did the job.",
    "Hand over properly. I did a full knowledge transfer to the colleague who worked with me, so the tool keeps running without me.",
    "Ownership is the part I loved: from me, by me, and everyone uses it.",
    "You can make your own project. At PwC you usually find a client project; this time I created one, and it is what I am most proud of.",
  ],
};
