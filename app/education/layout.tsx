import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Education",
  description: "Education background and learning journey of Ahmad Alhalwany, Full-Stack & AI Engineer.",
  path: "/education",
});

export default function EducationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
