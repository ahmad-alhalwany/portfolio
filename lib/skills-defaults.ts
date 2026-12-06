import { SkillItem, SkillsSection } from "@/lib/types";

const line = (names: string[]): SkillItem[] =>
  names.map((name, i) => ({ id: i + 1, name, level: "Mid", display: "chip" }));

/** Fallback when CMS content has not loaded yet — mirrors data/content.json */
export const defaultSkillsSection: SkillsSection = {
  title: "Skills",
  description: "",
  categories: [
    {
      id: 1,
      title: "Backend",
      skills: line(["Python", "FastAPI", "Django / DRF", "PostgreSQL", "Redis", "REST & WebSocket APIs"]),
    },
    {
      id: 2,
      title: "Frontend & Mobile",
      skills: line(["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native (Expo)"]),
    },
    {
      id: 3,
      title: "AI & Infra",
      skills: line(["LLM agents (LangGraph)", "RAG (pgvector)", "ML / Computer Vision", "Docker", "GitHub Actions CI", "Linux"]),
    },
  ],
};
