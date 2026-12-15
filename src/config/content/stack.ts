import type { DurometerTier, WheelGroup } from "@/types/content";

/** Highest `min` that a wheel's durometer reaches wins. */
export const durometerTiers: DurometerTier[] = [
  { min: 99, label: "daily" },
  { min: 92, label: "shipped" },
  { min: 0, label: "built with" },
];

/** Marks drawn on the durometer legend bar (scale runs from `range[0]` to `range[1]`). */
export const durometerScale = { range: [78, 101] as const, marks: [84, 92, 99] };

export const tierFor = (duro: number) => durometerTiers.find((t) => duro >= t.min)?.label ?? "";

/** Skills from the CV. daily = used at PwC every day, shipped = in a project, built with = used in side builds. */
export const wheelGroups: WheelGroup[] = [
  {
    name: "AI & LLMs",
    color: "pink",
    text: "ink",
    items: [
      { name: "MCP", duro: 99 },
      { name: "RAG", duro: 92 },
      { name: "AI agents", duro: 92 },
      { name: "Guardrails", duro: 92 },
      { name: "Evals", duro: 92 },
      { name: "Context eng.", duro: 92 },
      { name: "Agent memory", duro: 92 },
      { name: "LangGraph", duro: 84 },
      { name: "LangChain", duro: 84 },
      { name: "Bedrock", duro: 84 },
      { name: "Groq API", duro: 84 },
    ],
  },
  {
    name: "Languages & Frontend",
    color: "acid",
    text: "ink",
    items: [
      { name: "TypeScript", duro: 99 },
      { name: "React", duro: 99 },
      { name: "JavaScript", duro: 99 },
      { name: "Next.js", duro: 92 },
      { name: "Python", duro: 92 },
      { name: "SQL", duro: 92 },
      { name: "Tailwind", duro: 84 },
      { name: "Zustand", duro: 84 },
    ],
  },
  {
    name: "Backend & Data",
    color: "blue",
    text: "white",
    items: [
      { name: "Node.js", duro: 99 },
      { name: "Express", duro: 99 },
      { name: "PostgreSQL", duro: 99 },
      { name: "Prisma", duro: 99 },
      { name: "REST APIs", duro: 99 },
      { name: "WebSockets", duro: 92 },
      { name: "FAISS", duro: 92 },
      { name: "Qdrant", duro: 92 },
      { name: "SQLite", duro: 92 },
      { name: "MongoDB", duro: 84 },
      { name: "Pinecone", duro: 84 },
    ],
  },
  {
    name: "Cloud & DevOps",
    color: "white",
    text: "ink",
    items: [
      { name: "Azure", duro: 99 },
      { name: "Azure DevOps", duro: 99 },
      { name: "Functions", duro: 99 },
      { name: "CI/CD", duro: 99 },
      { name: "Docker", duro: 92 },
      { name: "Git", duro: 99 },
      { name: "AWS", duro: 84 },
      { name: "GH Actions", duro: 84 },
      { name: "Vercel", duro: 84 },
    ],
  },
];
