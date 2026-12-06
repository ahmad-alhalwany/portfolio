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

/** Compact list: two lines per role (role · company · period, then one-line summary). */
export function WorkExperienceSection({ items }: Props) {
  const { t } = useLocale();
  if (items.length === 0) return null;

  return (
    <section className="scroll-mt-24 py-16" id="work">
      <SectionHeading>
        {t("work.titleLead")} <span className="text-purple">{t("work.titleAccent")}</span>
      </SectionHeading>

      <ol className="surface-panel mx-auto mt-8 max-w-4xl divide-y divide-page-border p-2 dark:divide-slate-800/80 sm:p-4">
        {items.map((item) => (
          <li key={item.id} className="px-3 py-3">
            <p className="flex flex-wrap items-baseline gap-x-2 text-sm md:text-base">
              <span className="section-title">{getRole(item)}</span>
              <span className="text-purple">· {getCompany(item)}</span>
              {item.period ? (
                <span className="text-xs text-page-muted dark:text-slate-500 sm:ml-auto">{item.period}</span>
              ) : null}
            </p>
            <p className="section-body mt-1 line-clamp-2 text-sm leading-relaxed">{item.desc || item.overview}</p>
          </li>
        ))}
      </ol>

      <ScrollReveal className="mt-6 flex justify-center" variant="fadeUp">
        <Link
          href="/experience"
          className="link-underline inline-flex items-center gap-2 text-sm font-medium text-purple"
        >
          {t("work.viewTimeline")}
          <FaArrowRight className="h-3 w-3" />
        </Link>
      </ScrollReveal>
    </section>
  );
}
