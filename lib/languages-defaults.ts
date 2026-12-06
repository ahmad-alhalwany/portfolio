import { LanguagesSection } from "@/lib/types";

export const defaultLanguagesSection: LanguagesSection = {
  title: "Languages I communicate in",
  description:
    "Clear communication across teams and markets — from my native Arabic to professional English and German I am actively improving.",
  languages: [
    {
      id: "ar",
      name: "Arabic",
      nativeLabel: "العربية",
      levelLabel: "Native · mother tongue",
      level: "native",
      progress: 100,
      flag: "🇸🇾",
      note: "Fluent in professional and technical communication.",
      learning: false,
    },
    {
      id: "en",
      name: "English",
      nativeLabel: "English",
      levelLabel: "B2 — Upper intermediate",
      level: "b2",
      progress: 72,
      progressLabel: "Professional proficiency",
      flag: "🇬🇧",
      note: "Comfortable in meetings, documentation, and day-to-day dev collaboration.",
      learning: false,
    },
    {
      id: "de",
      name: "German",
      nativeLabel: "Deutsch",
      levelLabel: "B1 (placement test) — B1 course in progress",
      level: "b1",
      progress: 60,
      progressLabel: "Proficiency",
      flag: "🇩🇪",
      note: "Placed at B1 by placement test; now taking a B1 course for work and daily life in Germany.",
      learning: true,
    },
  ],
};
