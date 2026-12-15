import type { ExperienceEntry } from "@/types/content";

export const experience: ExperienceEntry[] = [
  {
    from: "2024",
    to: "Nov 2026",
    title: "Associate Consultant",
    org: "PwC (PricewaterhouseCoopers)",
    orgUrl: "https://www.pwc.com",
    stamp: { value: "1,000+", caption: "PwC professionals", ring: "GLOBAL ASSURANCE • PwC •" },
    points: [
      "I build products for **1,000+ PwC colleagues worldwide**: full-stack apps, backend services and REST APIs for PwC's **Global Assurance platform**.",
      "Started **AWT** (Aura Walkthrough) as a personal tool, pitched it to directors and a partner, and led it as an official project: a workflow platform that connects **ServiceNow and Azure DevOps** through their REST APIs: automatic work item creation, bi-directional sync, approvals and a live status dashboard. Added an **AI assistant** on LLMs and the Azure DevOps MCP server, with guardrails and evals.",
      "Worked on **NGA**, the Global Assurance platform: React and TypeScript dashboards, Node.js/Express services, **WebSockets** for real-time updates, and PostgreSQL (Prisma) and API performance tuning.",
      "Ran **Azure infrastructure** end to end: deployments, CI/CD pipelines, monitoring, logging, release management and security.",
      "Built **event-driven backends** with Node.js, Express, PostgreSQL, Prisma and Azure Functions for data sync and process automation, in cross-functional Agile teams.",
    ],
  },
  {
    from: "2020",
    to: "2024",
    title: "B.Tech, Computer Science & Technology",
    org: "IIEST Shibpur",
    orgUrl: "https://www.iiests.ac.in",
    points: ["Four-year bachelor's degree at the Indian Institute of Engineering Science and Technology, Shibpur."],
  },
];
