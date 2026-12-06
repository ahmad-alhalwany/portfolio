import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Work Experience",
  description:
    "Career timeline of Ahmad Alhalwany — AI application development, full-stack engineering, and production ML/LLM work.",
  path: "/experience",
});

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
