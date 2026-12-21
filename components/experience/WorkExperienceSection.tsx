"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { WorkExperience } from "@/lib/types";
import { getCompany, getRole } from "@/lib/work-experience-utils";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { useLocale } from "@/components/i18n/LocaleProvider";

type Props = {
  items: WorkExperience[];
};

/** Architectural career timeline: crisp role, company, period and impact summary. */
export function WorkExperienceSection({ items }: Props) {
  const { t } = useLocale();
  if (items.length === 0) return null;

  return (
    <section className="scroll-mt-24 py-16" id="work">
      <SectionHeading>
        {t("work.titleLead")} <span className="text-purple">{t("work.titleAccent")}</span>
      </SectionHeading>

      <div className="relative mx-auto mt-10 max-w-4xl px-0 sm:px-4">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-6 left-[1.65rem] top-6 hidden w-px bg-gradient-to-b from-purple via-purple/35 to-transparent sm:block"
        />

        <ol className="space-y-4">
          {items.map((item, idx) => (
            <li key={item.id} className="relative min-w-0 sm:pl-10">
              <span
                aria-hidden
                className={`absolute left-0.5 top-6 hidden h-3 w-3 rounded-full border-2 sm:block ${
                  idx === 0
                    ? "border-purple bg-purple shadow-[0_0_12px_var(--glow-purple)]"
                    : "border-purple/60 bg-page"
                }`}
              />
              <div className="surface-panel group min-w-0 overflow-hidden rounded-2xl p-4 transition duration-200 hover:border-purple/40 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    <h3 className="break-words font-display text-base font-bold tracking-tight text-page-fg md:text-lg">
                      {getRole(item)}
                    </h3>
                    <span className="max-w-full break-words rounded-xl border border-purple/30 bg-purple/10 px-2.5 py-0.5 text-xs font-semibold text-purple">
                      {getCompany(item)}
                    </span>
                  </div>
                  {item.period ? (
                    <span className="font-mono text-xs font-medium text-page-muted">
                      {item.period}
                    </span>
                  ) : null}
                </div>
                <p className="section-body mt-2.5 break-words text-sm leading-relaxed md:text-[15px]">
                  {item.desc || item.overview}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <ScrollReveal className="mt-8 flex justify-center" variant="fadeUp">
        <Link
          href="/experience"
          className="link-underline group inline-flex items-center gap-2 text-sm font-semibold text-purple"
        >
          {t("work.viewTimeline")}
          <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </Link>
      </ScrollReveal>
    </section>
  );
}
