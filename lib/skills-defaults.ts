import { SkillItem, SkillsSection } from "@/lib/types";

const SENIOR = ["Python", "JavaScript", "React", "Next.js"];

const line = (names: string[]): SkillItem[] =>
  names.map((name, i) => ({
    id: i + 1,
    name,
    level: SENIOR.includes(name) ? "Senior" : "Mid",
    display: "chip",
  }));

/** Fallback when CMS content has not loaded yet — mirrors data/content.json */
export const defaultSkillsSection: SkillsSection = {
  title: "Skills",
  description: "",
  categories: [
    {
      id: 1,
      title: "Backend",
      skills: line(["Python", "Django / DRF", "PostgreSQL", "REST & WebSocket APIs"]),
    },
    {
      id: 2,
      title: "Frontend & Mobile",
      skills: line(["JavaScript", "React", "Next.js", "TypeScript", "React Native (Expo)"]),
    },
    {
      id: 3,
      title: "AI & ML",
      skills: line(["LangGraph", "Multi-agent orchestration", "Human-in-the-loop", "RAG (pgvector)", "LLM evals", "Multi-provider LLM fallback", "Langfuse", "ML / Computer Vision"]),
    },
    {
      id: 4,
      title: "Tools & infrastructure",
      skills: line(["FastAPI", "Redis", "Alembic", "GitHub Actions", "Docker Compose", "Hetzner", "Caddy", "PostgreSQL Row-Level Security", "Docker", "Linux"]),
    },
  ],
};
