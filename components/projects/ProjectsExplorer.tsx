"use client";

import { useMemo, useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { Project } from "@/lib/types";
import { getProjectTechStack } from "@/lib/project-tech";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";

const techNames = (p: Project) => getProjectTechStack(p.iconLists).map((t) => t.name);

type Props = {
  projects: Project[];
};

function extractTags(projects: Project[]): string[] {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const name of techNames(p)) {
      if (name.toLowerCase().includes("gemini")) continue;
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

export function ProjectsExplorer({ projects }: Props) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => extractTags(projects), [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.des ?? "").toLowerCase().includes(q) ||
        techNames(p).some((t) => t.toLowerCase().includes(q));

      const matchesTag = !activeTag || techNames(p).includes(activeTag);

      return matchesQuery && matchesTag;
    });
  }, [projects, query, activeTag]);

  return (
    <div>
      <div className="surface-panel mb-8 flex flex-col gap-4 rounded-2xl p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="relative max-w-md flex-1">
          <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-page-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, description, or tech…"
            className="w-full rounded-xl border border-page bg-page-card-solid py-2.5 pl-10 pr-9 text-sm text-page-fg placeholder:text-page-muted focus:border-purple/50 focus:outline-none focus:ring-2 focus:ring-purple/30 dark:border-slate-800 dark:bg-slate-950/80"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-page-muted hover:bg-purple/10 hover:text-page-fg"
            >
              <FaTimes className="h-3 w-3" />
            </button>
          ) : null}
        </div>

        {allTags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTag(null)}
              className={`rounded-full px-3 py-1.5 font-mono text-xs font-medium transition ${
                !activeTag
                  ? "bg-purple text-white shadow-sm"
                  : "border border-page bg-page-card-solid text-page-muted hover:border-purple/40 hover:text-page-fg dark:border-slate-800 dark:bg-slate-950/70"
              }`}
            >
              All ({projects.length})
            </button>
            {allTags.slice(0, 10).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag((current) => (current === tag ? null : tag))}
                className={`rounded-full px-3 py-1.5 font-mono text-xs font-medium transition ${
                  activeTag === tag
                    ? "bg-purple text-white shadow-sm"
                    : "border border-page bg-page-card-solid text-page-muted hover:border-purple/40 hover:text-page-fg dark:border-slate-800 dark:bg-slate-950/70"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <ProjectsGrid projects={filtered} />
      ) : (
        <div className="surface-panel rounded-2xl p-12 text-center">
          <p className="text-page-muted">No projects match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTag(null);
            }}
            className="mt-3 rounded-full border border-page px-4 py-2 text-xs font-medium text-page-fg transition hover:border-purple/50 hover:text-purple"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
