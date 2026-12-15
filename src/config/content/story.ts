/**
 * The AWT story (PwC). One place to edit: change the text, add chapters to `chapters` or paragraphs to `more`.
 * Facts come from the CV (Lebenslauf, Dec 2026). Lines marked GUESS are my wording around the CV facts: check them.
 */
export interface StoryChapter {
  /** small mono label above the text */
  label: string;
  /** one or more paragraphs; **bold** is supported */
  text: string[];
}

export const story = {
  /** big word in the section */
  name: "AWT",
  /** sticker line under the name */
  kicker: "Workflow automation platform with an AI assistant · PwC",
  /** the order the chapters are shown in */
  chapters: [
    {
      label: "The problem",
      text: [
        // CV: "Replaced manual hand-offs between ServiceNow (RITM requests) and Azure DevOps (Product Backlog Items)"
        "Requests came in through **ServiceNow** (RITMs) while the teams planned and shipped in **Azure DevOps** (Product Backlog Items). Someone had to carry every request from one to the other by hand.",
        // GUESS: the consequences below are my reading of "manual hand-offs", not a CV line
        "Manual hand-offs are slow, easy to get wrong, and nobody could see the real status in one place.",
      ],
    },
    {
      label: "What I built",
      text: [
        "I designed **AWT**: microservices on both REST APIs that create work items automatically, keep the two systems in sync in both directions, handle approvals and team assignment, and show a live status dashboard.",
        "Sync runs on a schedule on **Azure Functions**, with secure authentication, logging and error handling.",
        "Then I added an **AI assistant** on LLMs and the **Azure DevOps MCP server**. You ask in plain language about work items, owners and status, and context engineering passes it only the data that matters. I hardened it with guardrails and evals against real work item data.",
      ],
    },
    {
      label: "Impact",
      text: [
        // GUESS: the CV gives no numbers for AWT, so this describes the change, not a metric
        "The manual copy-and-paste between the two tools is gone: requests turn into work items on their own and stay in sync. The status dashboard and the assistant answer the \"where is this?\" questions without anyone opening the backlog.",
      ],
    },
  ] satisfies StoryChapter[],
  stack: ["React.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma ORM", "Azure Functions", "Azure DevOps MCP", "LLMs"],
  stackLabel: "Stack",
  /** extra story chapters Arnab adds later: same shape as the chapters above. Empty = nothing shown. */
  more: [] as StoryChapter[],
};
