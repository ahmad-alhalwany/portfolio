"use client";

import { SkillsSection, SkillCategory, SkillItem } from "@/lib/types";
import { StaggerItem, StaggerReveal } from "@/components/motion/StaggerReveal";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

const LEVEL_STEPS: Record<string, number> = {
  Junior: 1,
  Mid: 2,
  Senior: 3,
};

const LEVEL_COLOR: Record<string, string> = {
  Junior: "bg-amber-400",
  Mid: "bg-sky-400",
  Senior: "bg-fuchsia-500",
};

const LEVEL_LABEL: Record<string, Record<"en" | "de", string>> = {
  Junior: { en: "Junior", de: "Junior" },
  Mid: { en: "Mid", de: "Mittel" },
  Senior: { en: "Senior", de: "Senior" },
};

const COUNT_LABEL: Record<"en" | "de", string> = {
  en: "skills",
  de: "Skills",
};

function SkillRow({ skill }: { skill: SkillItem }) {
  const { locale } = useLocale();
  const steps = LEVEL_STEPS[skill.level] ?? 2;
  const colorClass = LEVEL_COLOR[skill.level] || "bg-purple";
  const levelLabel = LEVEL_LABEL[skill.level]?.[locale] ?? skill.level;

  return (
    <li className="flex items-center justify-between gap-3 border-b border-page py-2.5 text-sm last:border-0 dark:border-slate-800/70">
      <span className="min-w-0 break-words leading-snug text-page-fg dark:text-slate-200">{skill.name}</span>
      <span className="flex shrink-0 items-center gap-2" title={levelLabel}>
        <span className="flex gap-0.5" aria-hidden>
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn("h-1.5 w-4 rounded-full", i <= steps ? colorClass : "bg-page-elevated dark:bg-slate-800")}
            />
          ))}
        </span>
        <span className="w-14 text-right text-[10px] uppercase tracking-[0.14em] text-page-muted dark:text-slate-400">
          {levelLabel}
        </span>
      </span>
    </li>
  );
}

function SkillChips({ skills }: { skills: SkillItem[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill.id}
          className="rounded-full border border-purple/25 bg-purple/10 px-3.5 py-2 text-sm font-medium text-purple transition hover:border-purple/40 hover:bg-purple/15"
        >
          {skill.name}
        </li>
      ))}
    </ul>
  );
}

function SkillCard({
  category,
  className,
}: {
  category: SkillCategory;
  className?: string;
}) {
  const { locale } = useLocale();
  const isChipCategory = category.skills.every((s) => s.display === "chip");
  const barSkills = category.skills.filter((s) => s.display !== "chip");
  const chipSkills = category.skills.filter((s) => s.display === "chip");

  return (
    <StaggerItem className={className}>
      <div className="interactive-card h-full min-w-0 bg-page-card-solid p-6 dark:bg-slate-950 dark:shadow-lg dark:shadow-slate-950/20">
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="text-sm uppercase tracking-[0.24em] text-purple">{category.title}</p>
          <span className="rounded-full bg-page-elevated px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-page-muted dark:bg-slate-900 dark:text-slate-300">
            {category.skills.length} {COUNT_LABEL[locale]}
          </span>
        </div>
        <div className="space-y-4">
          {isChipCategory ? (
            <SkillChips skills={category.skills} />
          ) : (
            <>
              <ul>
                {barSkills.map((skill) => (
                  <SkillRow key={skill.id} skill={skill} />
                ))}
              </ul>
              {chipSkills.length > 0 ? <SkillChips skills={chipSkills} /> : null}
            </>
          )}
        </div>
      </div>
    </StaggerItem>
  );
}

const Skills = ({ skillsSection }: { skillsSection: SkillsSection }) => {
  const categories = skillsSection.categories;

  return (
    <section id="skills" className="section-shell mt-10 max-w-full overflow-x-hidden p-6">
      <div className="grid min-w-0 gap-10 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="inner-panel min-w-0 space-y-6 self-start p-6 sm:p-8 hover-glow xl:sticky xl:top-28">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-purple">
            Skills & Technologies
          </div>
          <div className="space-y-4">
            <h2 className="section-title text-3xl">{skillsSection.title}</h2>
            <p className="section-body max-w-2xl">{skillsSection.description}</p>
          </div>
        </div>
        <StaggerReveal className="grid min-w-0 gap-6 md:grid-cols-2 [&>*]:min-w-0">
          {categories.map((category) => (
            <SkillCard
              key={category.id}
              category={category}
              className={cn(category.id === 6 && "md:col-span-2")}
            />
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
};

export default Skills;
