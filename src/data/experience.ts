export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  type: "Full-time" | "Freelance" | "Internship";
  location: string;
  summary: string;
  impact: string;
  /** One proof line, shown only on the home page. `impact` covers it on /about. */
  result?: string;
  url?: string;
};

export const experience: ExperienceEntry[] = [
  {
    company: "BuildwayAI",
    role: "AI Software Engineer",
    period: "Aug 2025 - Present",
    type: "Full-time",
    location: "Remote · Austria",
    summary: "Building Alawyer.ai, an AI legal research platform for Europe. As a founding engineer, I took core features from idea to production, led a small team, and made technical and product decisions.",
    impact: "Managed releases and fixed critical production issues. Built the agent runtime on Claude Agent SDK inside E2B sandboxes; a warm pool and snapshot wake-up cut start time from 15s+ to about 2s. Built the evaluation harness that helped raise right answers on a professional exam from 65% to 84%, and answers that cite a source from 20% to 95%. Moved 530K rows of legal text from Weaviate to Postgres search, cutting slow searches from 8-120s to under 10s. Also worked on the Chrome extension, the MCP server and its ChatGPT, Claude and Copilot integrations, support for more countries, contract drafting, Stripe billing, auth and roles, and Langfuse and PostHog tracing.",
    url: "https://buildway.ai/",
  },
  {
    company: "Shipmnts",
    role: "Full-Stack Software Engineer",
    period: "Jan 2024 - Aug 2025",
    type: "Full-time",
    location: "Ahmedabad",
    summary: "Built the collaboration backbone and core features of a logistics SaaS platform.",
    impact: "Built the Activity Service, the collaboration backbone behind Shipmnts: real-time chat, email in context, push and SNS/SES notifications across the platform. Cut excess cloud permissions by 45%, built Kanban and pipeline views, led the Ant Design v4 to v5 migration, and built an open source rich-text editor library. Ruby on Rails, GraphQL, Postgres, MongoDB, React.",
    url: "https://shipmnts.com/",
  },
  {
    company: "Zeiierman Trading",
    role: "Backend Developer",
    period: "2023 - 2024",
    type: "Freelance",
    location: "Remote · Sweden",
    summary: "Backend for zeiierman.com's premium trading tools, built from scratch.",
    result: "Billing that handles 30k+ USD a month. 700+ existing customers moved to the new platform.",
    impact: "Logins with roles, Stripe subscription billing that handles 30k+ USD a month, and a referral program. Moved 700+ existing customers to the new platform. Built TradingView and Discord bots, an admin dashboard, and CI/CD on AWS. Node.js, MongoDB, Python.",
    url: "https://zeiierman.com/",
  },
  {
    company: "OneAssure",
    role: "SDE Intern",
    period: "May - Jul 2023",
    type: "Internship",
    location: "Bangalore",
    summary: "Features for a health insurance platform.",
    impact: "Integrated a major health insurance plan into the microservices stack with unit and integration tests, and automated e-card delivery to group policy members. React, Node.js, MongoDB.",
    url: "https://oneassure.in/",
  },
  {
    company: "Meiro Mobility",
    role: "Backend / ML Engineer Intern",
    period: "Oct - Dec 2021",
    type: "Internship",
    location: "Remote · Gandhinagar",
    summary: "Routing and backend work at a mobility startup.",
    impact: "Optimized a routing algorithm to run 17% faster. Built backend on Firebase Cloud Functions. Contributed to a real-time admin dashboard with Node.js + React.",
    url: "https://www.meiro.in/",
  },
];
