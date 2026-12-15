import type { Project } from "@/types/content";
import { featuredProjects } from "./work";

const gh = (repo: string) => `https://github.com/thearnabsaha/${repo}`;

/** Repos of the three research projects are private, so they have no code link. */
export const projects: Project[] = [
  ...featuredProjects,
  {
    name: "SANDBOXED CODING AGENT",
    art: "monitor",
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
    art: "upload",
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
    art: "stream",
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
    name: "MOIN MOIN",
    art: "lyrics",
    lines: ["MOIN", "MOIN"],
    colors: { bg: "blue", title: "white", shadow: "ink", band: "pink", bandText: "ink" },
    meta: "2026",
    tag: "A personal system for learning German",
    category: "Language learning",
    problem: "I moved to Germany and wanted a learning system built around how I actually study.",
    built: "A personal cognitive German mastery web app in Next.js and TypeScript, with a companion mobile app.",
    result: { value: "Live", unit: "Web app deployed on Vercel, mobile app in a separate repo" },
    stack: ["Next.js", "TypeScript"],
    live: "https://deutsch-forge.vercel.app",
    repo: gh("Moin-Moin-Web"),
  },
  {
    name: "AWT",
    art: "site",
    lines: ["AWT"],
    colors: { bg: "white", title: "ink", shadow: "blue", band: "ink", bandText: "paper" },
    meta: "PwC",
    tag: "ServiceNow and Azure DevOps, in sync",
    category: "Workflow automation",
    problem: "Teams passed work between ServiceNow RITM requests and Azure DevOps backlog items by hand.",
    built:
      "Microservices on both REST APIs for automatic work item creation, bi-directional sync, approvals and a live status dashboard, plus an AI assistant on the Azure DevOps MCP server.",
    result: { value: "Zero hand-offs", unit: "Internal PwC platform, so no public link" },
    privateNote: "Internal PwC project",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Azure Functions", "MCP"],
  },
];
