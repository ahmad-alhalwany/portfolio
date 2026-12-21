"use client";

import { SkillsSection } from "@/lib/types";
import { SectionHeading } from "@/components/motion/SectionHeading";

/** Scannable Bento grid of skill categories and pill badges. */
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

      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 px-0 sm:grid-cols-2 sm:px-4">
        {categories.map((category, idx) => (
          <div
            key={category.id}
            className="surface-panel min-w-0 rounded-2xl p-4 transition duration-200 hover:border-purple/40 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-purple">
                {category.title}
              </h3>
              <span className="font-mono text-[11px] text-page-muted">
                0{idx + 1}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.id}
                  className="rounded-lg border border-page bg-page-card-solid px-3 py-1.5 text-xs font-medium text-page-fg transition hover:border-purple/45 hover:text-purple dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 sm:text-sm"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
