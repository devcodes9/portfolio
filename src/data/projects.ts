export type ProjectStatus = "live" | "open-source" | "beta" | "shipped" | "delivered" | "side";

export type Project = {
  slug: string;
  title: string;
  year?: string;
  summary: string;
  /** Measured, defensible results in plain sentences. Shown in full weight under the summary. */
  result?: string;
  /** Use instead of `result` when there are two or more before and after numbers. */
  metrics?: readonly { before: string; after: string; label: string }[];
  stack: readonly string[];
  status: ProjectStatus;
  live?: string;
  /** Public TestFlight link. */
  beta?: string;
  github?: string;
  /** Short looping demo, served from /public. */
  media?: { video: string; poster: string; alt: string; width: number; height: number; duration?: string };
};

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "open-source": "Open source",
  beta: "Public beta",
  shipped: "Shipped",
  delivered: "Delivered",
  side: "Side project",
};

export const projects: readonly Project[] = [
  {
    slug: "alawyer",
    title: "Alawyer.ai",
    year: "2025",
    summary:
      "AI legal research platform for Europe, covering EU law and 12 countries. Works on the web, in Chrome, and inside ChatGPT, Claude and Copilot.",
    metrics: [
      { before: "65%", after: "84%", label: "Right answers on a professional exam" },
      { before: "20%", after: "95%", label: "Answers that cite a source" },
      { before: "15s+", after: "~2s", label: "Time for the agent to start" },
    ],
    stack: ["TypeScript", "Next.js", "Claude Agent SDK", "MCP", "E2B", "Langfuse", "PostgreSQL"],
    status: "live",
    live: "https://alawyer.ai/",
  },
  {
    slug: "agsearch",
    title: "agsearch",
    year: "2026",
    summary:
      "Search every past coding-agent session on your machine: Claude Code, Codex, Cursor CLI, opencode and Gemini CLI. Ranked results, a preview, and one key to resume. Also ships as a Claude Code skill, so the agent can look up its own past work.",
    result: "On PyPI and Homebrew, with a retrieval eval that checks every ranking change.",
    stack: ["Python", "BM25", "fzf", "Claude Code skill"],
    status: "open-source",
    github: "https://github.com/devcodes9/agsearch",
    media: {
      video: "/media/agsearch-demo.mp4",
      poster: "/media/agsearch-demo.jpg",
      alt: "Searching 53 sessions across five coding agents. The second query is misspelled and still finds the right one.",
      width: 1800,
      height: 620,
      duration: "12s",
    },
  },
  {
    slug: "works-on-you",
    title: "Works On You",
    year: "2026",
    summary: "An iPhone app that gives you an honest call on your outfit before you head out.",
    stack: ["Expo", "React Native", "TypeScript"],
    status: "beta",
    live: "https://worksonyou.com/",
    beta: "https://testflight.apple.com/join/yNjMBRr3",
  },
  {
    slug: "zeiierman-trading-tools",
    title: "Zeiierman Trading",
    year: "2023",
    summary:
      "Backend for zeiierman.com's premium trading tools, built from scratch: logins with roles, Stripe subscriptions, a referral program, TradingView and Discord bots, and an admin dashboard.",
    result: "Billing that handles 30k+ USD a month. 700+ existing customers moved to the new platform.",
    stack: ["Node.js", "MongoDB", "Python", "Stripe", "AWS"],
    status: "delivered",
    live: "https://zeiierman.com/",
  },
  {
    slug: "activity-service",
    title: "Activity Service",
    year: "2024",
    summary:
      "The collaboration backbone at Shipmnts: real-time chat and email in context, so freight teams, their customers and partners work on the same shipment, plus push and AWS SNS/SES notifications across the platform.",
    stack: ["Ruby on Rails", "GraphQL", "PostgreSQL", "MongoDB", "Redis", "Firebase", "AWS"],
    status: "shipped",
    live: "https://shipmnts.com/",
  },
  {
    slug: "web-research-agent",
    title: "Web Research Agent",
    year: "2025",
    summary:
      "An agent that plans multi-step web searches, reads the sources, and writes a report where every claim has a citation.",
    stack: ["Python", "FastAPI", "LangChain", "OpenAI", "React"],
    status: "open-source",
    live: "https://web-research-ui.vercel.app/",
    github: "https://github.com/devcodes9/web-research-agent",
  },
  {
    slug: "side-projects",
    title: "EatEase, LocalUp, Devobase and more",
    summary: "A food subscription app, a local commerce marketplace, and other things I built to learn.",
    stack: ["Next.js", "React", "Firebase", "Stripe", "MongoDB"],
    status: "side",
    github: "https://github.com/devcodes9",
  },
];
