export const education = {
  degree: "B.Tech, Computer Engineering",
  short: "PDEU",
  school: "Pandit Deendayal Energy University",
  period: "2020 - 2024",
  grade: "9.81 CGPA",
  note: "Led the tech team at Encode, the university CS club.",
};

// Same groups as the resume. Plain names only, no levels or ratings.
export const toolGroups: readonly { label: string; items: readonly string[] }[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "Ruby", "SQL"] },
  {
    label: "AI",
    items: ["Claude Agent SDK", "MCP", "Vercel AI SDK", "Agentic RAG", "LLM evals", "E2B sandboxes", "Langfuse"],
  },
  {
    label: "Frameworks",
    items: ["Next.js", "React", "Node.js", "Express", "tRPC", "FastAPI", "Ruby on Rails", "GraphQL"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "Weaviate", "Redis", "Supabase", "Firebase"],
  },
  {
    label: "Infra and tools",
    items: ["Docker", "Kubernetes", "AWS", "Azure", "Git", "Stripe", "PostHog", "Sentry"],
  },
];
