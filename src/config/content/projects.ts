import type { Project } from "@/types/content";
import { featuredProjects } from "./work";
import { awt, story } from "./story";

/** The three research repos are private, so they have no code link. */
export const projects: Project[] = [
  ...featuredProjects,
  {
    name: "SANDBOXED CODING AGENT",
    art: "sandbox",
    lines: ["SANDBOX", "AGENT"],
    colors: { bg: "cyan", title: "ink", shadow: "pink", band: "ink", bandText: "paper" },
    meta: "2026",
    tag: "A coding agent that fixes GitHub issues safely",
    category: "AI agents",
    problem: "Autonomous coding agents run untrusted code and burn tokens on long histories.",
    built:
      "An agent harness with a tool-calling loop, a bubblewrap sandbox with no network, an allow-list guardrail, and context engineering (sliding window, step summaries, SQLite memory).",
    result: {
      value: "0.49x tokens",
      unit: "Compaction halved prompt tokens on 22 SWE-bench Lite tasks (95% CI 0.36–0.68), resolve rate 41% vs 50%, not significant",
    },
    stack: ["Python", "bubblewrap", "SQLite FTS5", "pytest", "NVIDIA NIM API"],
  },
  {
    name: "GERMAN RAG LAB",
    art: "search",
    lines: ["GERMAN", "RAG LAB"],
    colors: { bg: "pink", title: "ink", shadow: "acid", band: "ink", bandText: "paper" },
    meta: "2026",
    tag: "Which RAG design answers German questions best",
    category: "RAG research",
    problem: "It is unclear which RAG architecture works best for questions about German public documents.",
    built:
      "Four pipelines end to end: naive RAG, contextual retrieval (hybrid BM25 + dense search, reranker), corrective RAG and a simplified GraphRAG, with Qdrant compared against FAISS.",
    result: { value: "MRR 0.955", unit: "Hybrid retrieval was best, on 28 German Wikipedia articles and 83 questions" },
    stack: ["Python", "FAISS", "Qdrant", "BM25", "sentence-transformers", "spaCy"],
  },
  {
    name: "MCP SECURITY TESTBED",
    art: "shield",
    lines: ["MCP", "SECURITY"],
    colors: { bg: "acid", title: "ink", shadow: "pink", band: "ink", bandText: "paper" },
    meta: "2026",
    tag: "Prompt-injection benchmark for MCP agents",
    category: "AI security",
    problem: "LLM agents can be hijacked through the tools they call, and it is hard to measure which defences work.",
    built:
      "4 MCP servers, 82 harmless attacks (tool-description poisoning, shadowing, rug pulls, injected output, exfiltration), 32 benign tasks and a six-layer guardrail proxy.",
    result: {
      value: "46% → 0%",
      unit: "Hijack rate of a 30B model across 72 trials, at a cost of 9–16% benign false positives",
    },
    stack: ["Python", "MCP SDK", "Ollama", "NVIDIA NIM API", "pytest"],
  },
  {
    name: "AWT",
    art: "sync",
    lines: ["AWT"],
    colors: { bg: "white", title: "ink", shadow: "blue", band: "ink", bandText: "paper" },
    meta: "PwC",
    tag: "A tool I built for myself, now an official PwC project",
    category: "Workflow automation",
    problem:
      "I was moving requests by hand between ServiceNow and Azure DevOps, so I built a small tool for myself that put both in one place.",
    built:
      "My manager saw it, I pitched it to a director, then to a partner and several directors, and it became an official project. I led it as team lead with two people, and my whole team uses it.",
    result: { value: "Used by my whole team", unit: "Internal PwC project, so no public link" },
    privateNote: "Internal, no public link",
    summary: awt.summary,
    quote: { text: story.quote.text, note: story.quote.note },
    highlights: awt.highlights,
    features: awt.does,
    page: "/work/" + awt.slug + "/",
    pageLabel: "Read the full story",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Azure Functions", "MCP"],
  },
];
