"use client";

import Link from "next/link";
import { FaArrowRight, FaExternalLinkAlt, FaGithub, FaLock } from "react-icons/fa";
import { Project, ProjectVideo } from "@/lib/types";
import { UiKey } from "@/lib/ui-translations";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

export function ProjectDemoVideo({ video }: { video: ProjectVideo }) {
  const { t } = useLocale();
  return (
    <figure className="w-full">
      <video
        className="aspect-video w-full rounded-2xl border border-page bg-black dark:border-slate-800"
        src={video.src}
        poster={video.poster}
        width={1280}
        height={720}
        controls
        muted
        playsInline
        preload="none"
        aria-label={video.label}
        title={video.label}
      >
        <a href={video.src} className="text-purple underline">
          {t("projects.watchDemo")}
        </a>
      </video>
      <figcaption className="section-body mt-3 text-sm leading-relaxed">
        <span className="font-semibold text-purple">{t("projects.videoSummary")}: </span>
        {video.summary}
      </figcaption>
    </figure>
  );
}

const linkBase =
  "btn-press focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition";

/** Source / live links; `codeOnRequest` covers private repos (set `githubUrl` and drop the flag to publish). */
export function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLocale();
  const github = project.githubUrl?.trim();
  const live = project.liveDemoUrl?.trim();
  return (
    <div className="flex flex-wrap gap-3">
      {github ? (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(linkBase, "inner-panel section-title hover:border-purple/50")}
        >
          <FaGithub className="h-4 w-4 text-purple" />
          {t("projects.viewSource")}
        </a>
      ) : project.codeOnRequest ? (
        <Link href="/#contact" className={cn(linkBase, "inner-panel section-title hover:border-purple/50")}>
          <FaLock className="h-3.5 w-3.5 text-purple" />
          {t("projects.codeOnRequest")}
        </Link>
      ) : null}
      {live ? (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            linkBase,
            "bg-gradient-to-r from-purple to-violet-600 text-white shadow-lg shadow-purple/20 hover:opacity-95"
          )}
        >
          <FaExternalLinkAlt className="h-3.5 w-3.5" />
          {t("projects.liveSite")}
        </a>
      ) : null}
    </div>
  );
}

function WriteupBlock({ label, items }: { label: UiKey; items?: string[] }) {
  const { t } = useLocale();
  if (!items?.length) return null;
  return (
    <div className="inner-panel p-5">
      <h4 className="text-xs font-bold uppercase tracking-widest text-purple">{t(label)}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="section-body flex gap-3 text-sm leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectWriteup({ project }: { project: Project }) {
  const { t } = useLocale();
  const hasProblem = Boolean(project.overview || project.challenge || project.challengeDetail);
  const metrics = project.metrics ?? [];
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {hasProblem ? (
        <div className="inner-panel border-amber-500/30 p-5 md:col-span-2 md:p-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">{t("projects.problem")}</h4>
          {project.challenge ? (
            <p className="section-title mt-3 text-lg font-semibold leading-snug">{project.challenge}</p>
          ) : null}
          {project.overview ? (
            <p className="section-body mt-3 text-sm leading-relaxed md:text-base">{project.overview}</p>
          ) : null}
          {project.challengeDetail ? (
            <p className="section-body mt-3 text-sm leading-relaxed md:text-base">{project.challengeDetail}</p>
          ) : null}
          {project.solution || project.solutionDetail ? (
            <div className="mt-5 border-t border-purple/20 pt-4">
              {project.solution ? (
                <p className="text-base font-semibold leading-snug text-purple">{project.solution}</p>
              ) : null}
              {project.solutionDetail ? (
                <p className="section-body mt-2 text-sm leading-relaxed md:text-base">{project.solutionDetail}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
      {metrics.length ? (
        <ul className="grid gap-4 sm:grid-cols-3 md:col-span-2">
          {metrics.map((metric) => (
            <li key={metric.id} className="inner-panel p-5 text-center">
              <p className="section-title text-3xl font-bold tracking-tight md:text-4xl">{metric.value}</p>
              <p className="section-body mt-2 text-xs leading-snug md:text-sm">{metric.label}</p>
            </li>
          ))}
        </ul>
      ) : null}
      <WriteupBlock label="projects.whatItDoes" items={project.whatItDoes} />
      <WriteupBlock label="projects.howItWorks" items={project.howItWorks} />
      {project.techTags?.length ? (
        <div className="inner-panel p-5 md:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-widest text-purple">{t("projects.techStack")}</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techTags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-xs font-medium text-purple"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <WriteupBlock label="projects.decisions" items={project.decisions} />
      <WriteupBlock label="projects.limitations" items={project.limitations} />
      {project.outcomes?.length ? (
        <div className="md:col-span-2">
          <WriteupBlock label="projects.impact" items={project.outcomes} />
        </div>
      ) : null}
    </div>
  );
}

/** Homepage card: video, title, tagline and links; the full write-up lives on the case-study page. */
export function ProjectVideoCard({ project }: { project: Project }) {
  const { t } = useLocale();
  if (!project.video) return null;
  return (
    <article className="surface-panel p-5 md:p-8">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="lg:col-span-7">
          <ProjectDemoVideo video={project.video} />
        </div>
        <div className="space-y-4 lg:col-span-5">
          <h3 className="section-title text-xl leading-snug md:text-2xl">{project.title}</h3>
          {project.tagline ? <p className="text-sm font-medium text-purple">{project.tagline}</p> : null}
          <p className="section-body text-sm leading-relaxed md:text-base">{project.des}</p>
          <ProjectLinks project={project} />
          <Link
            href={`/projects/${project.id}`}
            className="link-underline inline-flex items-center gap-2 text-sm font-medium text-purple"
          >
            {t("projects.caseStudy")}
            <FaArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
