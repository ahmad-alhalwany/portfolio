"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProjectShowcaseCard } from "@/components/projects/ProjectShowcaseCard";
import { ProjectVideoCard } from "@/components/projects/ProjectVideoCard";
import { Project } from "@/lib/types";
import { getFeaturedProjects } from "@/lib/project-utils";
import { useLocale } from "@/components/i18n/LocaleProvider";

type Props = {
  projects?: Project[];
  /** Real project count; omitted while CMS content is still loading */
  totalCount?: number;
};

const FEATURED_COUNT = 5;

const RecentProject = ({ projects = [], totalCount }: Props) => {
  const { t } = useLocale();
  const featured = getFeaturedProjects(projects, FEATURED_COUNT);
  const withVideo = featured.filter((p) => p.video);
  const cards = featured.filter((p) => !p.video);

  if (featured.length === 0) return null;

  return (
    <section className="scroll-mt-24 py-16" id="projects">
      <SectionHeading>
        {t("projects.featuredLead")} <span className="text-purple">{t("projects.featuredAccent")}</span>
      </SectionHeading>

      <div className="mx-auto mt-10 max-w-6xl space-y-6 px-0 sm:px-4">
        {withVideo.map((project, index) => (
          <ScrollReveal key={project.id} variant="fadeUp" delay={0.04 * index}>
            <ProjectVideoCard project={project} index={index + 1} />
          </ScrollReveal>
        ))}

        {cards.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2">
            {cards.map((project, index) => (
              <ScrollReveal key={project.id} variant="fadeUp" delay={0.05 * index}>
                <ProjectShowcaseCard project={project} variant="standard" />
              </ScrollReveal>
            ))}
          </div>
        )}

        <ScrollReveal className="flex justify-center pt-4" variant="fadeUp">
          <Link
            href="/projects"
            className="btn-press group inline-flex items-center gap-3 rounded-full border border-purple/40 bg-purple/10 px-8 py-3.5 text-sm font-semibold text-page-fg transition hover:border-purple/60 hover:bg-purple/20 dark:text-white"
          >
            {totalCount
              ? t("projects.viewAllCount").replace("{n}", String(totalCount))
              : t("projects.viewAll")}
            <FaArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default RecentProject;
