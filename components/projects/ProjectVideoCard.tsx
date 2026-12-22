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
    <figure className="min-w-0 w-full">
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
      <figcaption className="section-body mt-3 break-words text-sm leading-relaxed">
        <span className="font-semibold text-purple">{t("projects.videoSummary")}: </span>
        {video.summary}
      </figcaption>
    </figure>
  );
}

const linkBase =
  "btn-press focus-ring inline-flex max-w-full items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:py-3 sm:text-sm";

/** Source / live links; `codeOnRequest` covers private repos (set `githubUrl` and drop the flag to publish). */
export function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLocale();
  const github = project.githubUrl?.trim();
  const live = project.liveDemoUrl?.trim();
  return (
    <div className="flex flex-wrap gap-3">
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
          {project.liveDemoLabel || t("projects.liveSite")}
        </a>
      ) : null}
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
      {project.extraLinks?.map((item) => (
        <a
          key={item.url}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(linkBase, "inner-panel section-title hover:border-purple/50")}
        >
          <FaExternalLinkAlt className="h-3 w-3 text-purple" />
          {item.label}
        </a>
      ))}
    </div>
  );
}

function WriteupBlock({ label, items }: { label: UiKey; items?: string[] }) {
  const { t } = useLocale();
  if (!items?.length) return null;
  return (
    <div className="inner-panel min-w-0 overflow-hidden p-4 sm:p-5">
      <h4 className="text-xs font-bold uppercase tracking-widest text-purple">{t(label)}</h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="section-body flex min-w-0 gap-3 text-sm leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" aria-hidden />
            <span className="min-w-0 flex-1 break-words">{item}</span>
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
    <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
      {hasProblem ? (
        <div className="inner-panel min-w-0 overflow-hidden border-amber-500/30 p-4 sm:p-5 md:col-span-2 md:p-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">{t("projects.problem")}</h4>
          {project.challenge ? (
            <p className="section-title mt-3 break-words text-base font-semibold leading-snug sm:text-lg">
              {project.challenge}
            </p>
          ) : null}
          {project.overview ? (
            <p className="section-body mt-3 break-words text-sm leading-relaxed md:text-base">
              {project.overview}
            </p>
          ) : null}
          {project.challengeDetail ? (
            <p className="section-body mt-3 break-words text-sm leading-relaxed md:text-base">
              {project.challengeDetail}
            </p>
          ) : null}
          {project.solution || project.solutionDetail ? (
            <div className="mt-5 border-t border-purple/20 pt-4">
              {project.solution ? (
                <p className="break-words text-base font-semibold leading-snug text-purple">
                  {project.solution}
                </p>
              ) : null}
              {project.solutionDetail ? (
                <p className="section-body mt-2 break-words text-sm leading-relaxed md:text-base">
                  {project.solutionDetail}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
      {metrics.length ? (
        <ul className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 md:col-span-2">
          {metrics.map((metric) => (
            <li key={metric.id} className="inner-panel min-w-0 p-4 text-center sm:p-5">
              <p className="section-title break-words text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                {metric.value}
              </p>
              <p className="section-body mt-1.5 break-words text-xs leading-snug md:text-sm">
                {metric.label}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
      <WriteupBlock label="projects.whatItDoes" items={project.whatItDoes} />
      <WriteupBlock label="projects.howItWorks" items={project.howItWorks} />
      {project.benchmark ? (
        <div className="inner-panel min-w-0 overflow-hidden p-4 sm:p-5 md:col-span-2 md:p-6">
          <h4 className="break-words text-xs font-bold uppercase tracking-widest text-purple">
            {project.benchmark.title}
          </h4>
          {project.benchmark.subtitle ? (
            <p className="section-body mt-2 break-words text-sm leading-relaxed">
              {project.benchmark.subtitle}
            </p>
          ) : null}

          {/* Mobile stacked cards (zero horizontal overflow on narrow phones) */}
          <div className="mt-4 space-y-3 sm:hidden">
            {project.benchmark.rows.map((row, rIdx) => (
              <div
                key={rIdx}
                className="rounded-xl border border-page bg-page-elevated/50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70"
              >
                <p className="break-words text-xs font-semibold text-page-fg dark:text-white">
                  {row[0]}
                </p>
                <dl className="mt-2.5 space-y-1.5 text-xs">
                  {project.benchmark!.columns.slice(1).map((col, idx) => {
                    const colIndex = idx + 1;
                    const isHighlight = colIndex === project.benchmark!.highlightCol;
                    return (
                      <div key={col} className="flex flex-col gap-0.5 border-t border-page/60 pt-1.5 dark:border-slate-800/70">
                        <dt className="text-[11px] text-page-muted">{col}</dt>
                        <dd
                          className={cn(
                            "break-words",
                            isHighlight
                              ? "font-semibold text-purple"
                              : "section-body"
                          )}
                        >
                          {row[colIndex]}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            ))}
          </div>

          {/* Tablet/Desktop comparison table */}
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-page dark:border-slate-800 sm:block">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-page bg-page-elevated/70 dark:border-slate-800 dark:bg-slate-950/80">
                  {project.benchmark.columns.map((col, idx) => (
                    <th
                      key={col}
                      className={cn(
                        "px-3.5 py-2.5 font-semibold",
                        idx === project.benchmark!.highlightCol
                          ? "text-purple"
                          : "text-page-fg dark:text-slate-200"
                      )}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-page dark:divide-slate-800/80">
                {project.benchmark.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-purple/5">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={cn(
                          "px-3.5 py-2.5 align-top",
                          cIdx === 0
                            ? "font-medium text-page-fg dark:text-slate-100"
                            : cIdx === project.benchmark!.highlightCol
                              ? "font-semibold text-purple"
                              : "section-body"
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {project.benchmark.footnote ? (
            <p className="section-body mt-3 break-words text-xs leading-relaxed sm:text-sm">
              {project.benchmark.footnote}
            </p>
          ) : null}
        </div>
      ) : null}
      {project.techTags?.length ? (
        <div className="inner-panel min-w-0 overflow-hidden p-4 sm:p-5 md:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-widest text-purple">{t("projects.techStack")}</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techTags.map((tag) => (
              <li
                key={tag}
                className="max-w-full break-words rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-xs font-medium text-purple"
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
        <div className="min-w-0 md:col-span-2">
          <WriteupBlock label="projects.impact" items={project.outcomes} />
        </div>
      ) : null}
    </div>
  );
}

/** Homepage card: video, title, tagline, stack highlights and links; the full write-up lives on the case-study page. */
export function ProjectVideoCard({ project, index }: { project: Project; index?: number }) {
  const { t } = useLocale();
  if (!project.video) return null;
  const previewTags = (project.techTags ?? []).slice(0, 6);
  const num = index != null ? String(index).padStart(2, "0") : null;

  return (
    <article className="surface-panel group relative overflow-hidden p-4 transition duration-300 hover:border-purple/40 sm:p-5 md:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-purple/10 opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative z-10 grid min-w-0 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-2xl bg-gradient-to-br from-purple/25 via-transparent to-cyan-500/20 p-[1px]">
            <div className="rounded-[15px] bg-page-card-solid p-2 dark:bg-slate-950/90">
              <ProjectDemoVideo video={project.video} />
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between space-y-4 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {num ? (
                <span className="rounded-full border border-purple/35 bg-purple/10 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-purple">
                  {num}
                </span>
              ) : null}
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                HD Demo
              </span>
              {project.liveDemoUrl ? (
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Live
                </span>
              ) : null}
            </div>

            <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-page-fg md:text-2xl">
              <Link
                href={`/projects/${project.id}`}
                className="transition hover:text-purple"
              >
                {project.title}
              </Link>
            </h3>

            {project.tagline ? (
              <p className="text-sm font-medium text-purple">{project.tagline}</p>
            ) : null}

            <p className="section-body text-sm leading-relaxed md:text-[15px]">
              {project.des}
            </p>

            {previewTags.length > 0 ? (
              <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={t("projects.techStack")}>
                {previewTags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-page bg-page-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-page-muted dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="space-y-3 border-t border-page pt-4 dark:border-slate-800/80">
            <ProjectLinks project={project} />
            <Link
              href={`/projects/${project.id}`}
              className="link-underline group/cs inline-flex items-center gap-2 text-sm font-semibold text-purple"
            >
              {t("projects.caseStudy")}
              <FaArrowRight className="h-3 w-3 transition-transform group-hover/cs:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
