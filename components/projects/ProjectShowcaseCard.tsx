"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Project } from "@/lib/types";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { getProjectHighlight } from "@/lib/project-utils";
import { getProjectTechStack } from "@/lib/project-tech";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { SIZES } from "@/lib/image-config";
import { cn } from "@/lib/utils";

type Variant = "hero" | "standard";

type Props = {
  project: Project;
  variant?: Variant;
  className?: string;
};

export function ProjectShowcaseCard({ project, variant = "standard", className }: Props) {
  const { t } = useLocale();
  const isHero = variant === "hero";
  const highlight = getProjectHighlight(project);
  const techItems = getProjectTechStack(project.iconLists).slice(0, isHero ? 6 : 5);
  const hasLive = Boolean(project.liveDemoUrl?.trim());
  const hasGithub = Boolean(project.githubUrl?.trim());

  return (
    <Link
      href={`/projects/${project.id}`}
      className={cn(
        "surface-panel hover-lift group flex h-full flex-col overflow-hidden transition-colors hover:border-purple/40",
        isHero ? "lg:min-h-[420px]" : "min-h-[300px]",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full shrink-0 overflow-hidden border-b border-page bg-slate-900 dark:border-slate-800/80",
          isHero ? "aspect-[16/9]" : "aspect-[16/10]"
        )}
      >
        <OptimizedImage
          src={project.img}
          alt={project.title}
          fill
          sizes={isHero ? SIZES.projectCard : SIZES.projectThumb}
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent"
        />

        <div className="absolute left-3 top-3 z-20 flex flex-wrap gap-1.5 sm:left-4 sm:top-4">
          {isHero && (
            <span className="rounded-full border border-purple/45 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-purple backdrop-blur-md">
              Featured
            </span>
          )}
          {hasLive && (
            <span className="rounded-full border border-emerald-400/40 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-300 backdrop-blur-md">
              Live
            </span>
          )}
          {hasGithub && (
            <span className="rounded-full border border-slate-500/40 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-200 backdrop-blur-md">
              GitHub
            </span>
          )}
          {!hasGithub && project.codeOnRequest && (
            <span className="rounded-full border border-slate-500/40 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-200 backdrop-blur-md">
              {t("projects.codeOnRequest")}
            </span>
          )}
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col", isHero ? "p-6 md:p-7" : "p-5")}>
        <h3
          className={cn(
            "font-display font-bold leading-snug tracking-tight text-page-fg transition group-hover:text-purple",
            isHero ? "text-xl md:text-2xl" : "text-lg"
          )}
        >
          {project.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm font-medium text-purple">{highlight}</p>

        <p className="section-body mt-2 line-clamp-2 flex-1 text-sm leading-relaxed">
          {project.des}
        </p>

        {project.demoNote ? (
          <p className="mt-2 text-xs text-page-muted">{project.demoNote}</p>
        ) : null}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-page pt-4 dark:border-slate-800/80">
          <div className="flex items-center">
            {techItems.map((item, index) => (
              <div
                key={`${item.icon}-${index}`}
                title={item.name}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-page bg-page-card-solid shadow-sm dark:border-slate-700/80 dark:bg-slate-950"
                style={{ transform: `translateX(-${5 * index}px)` }}
              >
                <OptimizedImage
                  src={item.icon}
                  alt={item.name}
                  width={20}
                  height={20}
                  sizes={SIZES.icon}
                  className="p-1"
                />
              </div>
            ))}
          </div>

          <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-purple">
            {t("projects.caseStudy")}
            <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
