"use client";

import { SkillsSection } from "@/lib/types";
import { SectionHeading } from "@/components/motion/SectionHeading";

/** Three short lines: category label + tools joined by " · ". */
const Skills = ({ skillsSection }: { skillsSection: SkillsSection }) => {
  const categories = skillsSection.categories.filter((c) => c.skills.length > 0);
  if (categories.length === 0) return null;

  return (
    <section id="skills" className="scroll-mt-24 py-16">
      <SectionHeading>{skillsSection.title}</SectionHeading>
      {skillsSection.description ? (
        <p className="section-body mx-auto mt-4 max-w-2xl text-center text-sm md:text-base">
          {skillsSection.description}
        </p>
      ) : null}
      <dl className="surface-panel mx-auto mt-8 max-w-4xl divide-y divide-page-border p-2 dark:divide-slate-800/80 sm:p-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex flex-col gap-1 px-3 py-3 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <dt className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-purple sm:w-44">
              {category.title}
            </dt>
            <dd className="section-body text-sm leading-relaxed md:text-base">
              {category.skills.map((s) => s.name).join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
