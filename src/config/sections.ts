import type { Checkpoint } from "@/types/content";

/**
 * The course, in order. The rail, checkpoint numbers (#01…), banners and
 * in-page anchors are all derived from this list. The first entry is the
 * hero start line and the last entry is the finish line.
 */
export const checkpoints: Checkpoint[] = [
  { id: "start", title: "Start", alias: "start" },
  {
    id: "experience",
    title: "Experience",
    alias: "run log",
    blurb: "Two and a half years at PwC shipping enterprise platforms, then the degree that got me there.",
  },
  {
    id: "story",
    title: "Story",
    alias: "the AWT story",
    blurb: "How a tool I built for myself became an official PwC project, and the mistake that taught me the most.",
  },
  {
    id: "projects",
    title: "Projects",
    alias: "the decks",
    blurb: "My four best apps first, then research projects (agents, RAG, MCP security) and the work I did at PwC.",
  },
  {
    id: "stack",
    title: "Stack",
    alias: "wheels",
    blurb: "Languages, frameworks, cloud and AI tooling. The wheel's hardness is how much I use it.",
  },
  {
    id: "certificates",
    title: "Certificates",
    alias: "card binder",
    blurb: "Six AWS and Azure certifications. Tap a card for the story and the badge.",
  },
  {
    id: "x",
    title: "On X",
    alias: "in public",
    blurb: "I post my learning and the tools I use on X, most of it as short videos.",
  },
  { id: "contact", title: "Contact", alias: "finish line" },
];

export const checkpointNumber = (id: string) => {
  const i = checkpoints.findIndex((c) => c.id === id);
  return "#" + String(i).padStart(2, "0");
};

export const getCheckpoint = (id: string) => {
  const c = checkpoints.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown checkpoint "${id}"`);
  return c;
};

export const labels = {
  checkpoint: "Checkpoint",
  finishBanner: "Course clear!",
  finishTrophy: "🏆",
  backToStart: { icon: "↑", text: "Back to start" },
  railHint: ["grab me", "& ride ↓"],
  runReadout: "Run",
  experienceColumns: ["When", "Where", "What landed"],
  now: "Now",
  rangeSeparator: " — ",
  flipHint: "Open the project details",
  deckClose: "Close",
  /** deck back-side links */
  deckLinks: { live: "Live", demo: "Demo", repo: "Code" },
  caseStudy: "Case study",
  certStory: "How I prepared",
  storyInShort: "The story in short",
  whyINeededIt: "Why I needed it",
  keyFeatures: "Key features",
  stack: "Stack",
  privateRepo: "Private repo",
  readCase: "Read the full case study",
  deckResult: ["Problem", "Built", "Result"],
  binderPrev: "Previous page",
  binderNext: "Next page",
  binderPage: "Page",
  /** run-log rows on phones: show the first few bullets, the rest behind a toggle */
  pointsShown: 3,
  morePoints: (n: number) => `+${n} more`,
  fewerPoints: "Show less",
  /** the binder hint (once per page load), by turn axis: x = calendar (phones, drag up), y = book (tablets, drag left) */
  binderHint: { x: "drag to flip ↑", y: "drag to flip ←" },
};
