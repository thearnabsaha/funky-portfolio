import type { WatchGroup, WatchLevel } from "@/types/content";

/** How full each stopwatch's face is (0..1), with what that level means. */
export const watchLevels: Record<WatchLevel, { fill: number; note: string }> = {
  daily: { fill: 1, note: "every day at work" },
  shipped: { fill: 0.66, note: "in a finished project" },
  "built with": { fill: 0.33, note: "in side builds" },
};

/** Skills from the CV. daily = used at PwC every day, shipped = in a project, built with = used in side builds. */
export const watchGroups: WatchGroup[] = [
  {
    name: "AI & LLMs",
    color: "pink",
    text: "ink",
    items: [
      { name: "MCP", level: "daily" },
      { name: "RAG", level: "shipped" },
      { name: "AI agents", level: "shipped" },
      { name: "Guardrails", level: "shipped" },
      { name: "Evals", level: "shipped" },
      { name: "Context eng.", level: "shipped" },
      { name: "Memory", level: "shipped" },
      { name: "LangGraph", level: "built with" },
      { name: "LangChain", level: "built with" },
      { name: "Bedrock", level: "built with" },
      { name: "Groq API", level: "built with" },
    ],
  },
  {
    name: "Languages & Frontend",
    color: "acid",
    text: "ink",
    items: [
      { name: "TypeScript", level: "daily" },
      { name: "React", level: "daily" },
      { name: "JavaScript", level: "daily" },
      { name: "Next.js", level: "shipped" },
      { name: "Python", level: "shipped" },
      { name: "SQL", level: "shipped" },
      { name: "Tailwind", level: "built with" },
      { name: "Zustand", level: "built with" },
    ],
  },
  {
    name: "Backend & Data",
    color: "blue",
    text: "white",
    items: [
      { name: "Node.js", level: "daily" },
      { name: "Express", level: "daily" },
      { name: "PostgreSQL", level: "daily" },
      { name: "Prisma", level: "daily" },
      { name: "REST APIs", level: "daily" },
      { name: "WebSockets", level: "shipped" },
      { name: "FAISS", level: "shipped" },
      { name: "Qdrant", level: "shipped" },
      { name: "SQLite", level: "shipped" },
      { name: "MongoDB", level: "built with" },
      { name: "Pinecone", level: "built with" },
    ],
  },
  {
    name: "Cloud & DevOps",
    color: "white",
    text: "ink",
    items: [
      { name: "Azure", level: "daily" },
      { name: "Azure DevOps", level: "daily" },
      { name: "Functions", level: "daily" },
      { name: "CI/CD", level: "daily" },
      { name: "Docker", level: "shipped" },
      { name: "Git", level: "daily" },
      { name: "AWS", level: "built with" },
      { name: "GH Actions", level: "built with" },
      { name: "Vercel", level: "built with" },
    ],
  },
];
