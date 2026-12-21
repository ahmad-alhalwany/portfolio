"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaDownload,
  FaGithub,
  FaGraduationCap,
  FaLayerGroup,
  FaLinkedinIn,
  FaLocationArrow,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { HeroSection } from "@/lib/types";
import { FlipWords } from "@/components/ui/flip-words";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { getHeroChipClass } from "@/lib/hero-chip-styles";

const DEFAULT_FLIP = [
  "production web apps",
  "full-stack systems",
  "hire-ready products",
];

type Props = {
  hero: HeroSection;
  projectCount?: number;
  className?: string;
};

function splitHeadline(title: string): { role: string; pitch: string | null } {
  const sep = title.includes(" – ") ? " – " : title.includes(" — ") ? " — " : null;
  if (!sep) return { role: title, pitch: null };
  const idx = title.indexOf(sep);
  return {
    role: title.slice(0, idx).trim(),
    pitch: title.slice(idx + sep.length).trim(),
  };
}

export function HeroIntro({ hero, projectCount, className }: Props) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const flipWords =
    hero.flipWords && hero.flipWords.length > 0 ? hero.flipWords : DEFAULT_FLIP;
  const chips = hero.skillChips ?? [];
  const ctaIsFile = /\.pdf($|\?)/i.test(hero.ctaLink);
  const useFlip = Boolean(hero.headlineLead && hero.headlineEnd);
  const { role, pitch } = splitHeadline(hero.title);

  const snapshotItems =
    locale === "de"
      ? [
          { icon: FaMapMarkerAlt, label: "Standort", value: "Trier, Deutschland" },
          { icon: FaCheckCircle, label: "Arbeitserlaubnis", value: "Chancenkarte · Sofort verfügbar" },
          { icon: FaGraduationCap, label: "Abschluss", value: "B.Sc. AI Engineering (ZAB)" },
          {
            icon: FaLayerGroup,
            label: "Portfolio",
            value: projectCount ? `${projectCount} Projekte live` : "Produktive Systeme",
            href: "#projects",
          },
        ]
      : [
          { icon: FaMapMarkerAlt, label: "Location", value: "Trier, Germany" },
          { icon: FaCheckCircle, label: "Work Permit", value: "Chancenkarte · Immediate" },
          { icon: FaGraduationCap, label: "Degree", value: "B.Sc. AI Engineering (ZAB)" },
          {
            icon: FaLayerGroup,
            label: "Shipped Work",
            value: projectCount ? `${projectCount} live projects` : "Production systems",
            href: "#projects",
          },
        ];

  return (
    <motion.div
      className={cn("flex w-full max-w-4xl flex-col items-center text-center", className)}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Top status & identity bar */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
        {hero.subtitle ? (
          <div className="inline-flex items-center gap-2.5 rounded-full border border-page bg-page-card px-3.5 py-1.5 shadow-sm backdrop-blur-md">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-purple to-cyan-500 font-display text-[11px] font-extrabold text-white">
              AA
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-page-fg">
              {hero.subtitle}
            </span>
          </div>
        ) : null}

        {hero.availabilityBadge ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wide text-emerald-700 dark:text-emerald-300">
              {hero.availabilityBadge}
            </span>
          </div>
        ) : null}
      </div>

      {/* Primary headline */}
      <h1 className="w-full break-words font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-page-fg sm:text-5xl md:text-6xl lg:text-[4.25rem]">
        {useFlip ? (
          <>
            <span className="block">{hero.headlineLead}</span>
            <span className="mt-1 block w-full">
              <FlipWords
                words={flipWords}
                className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl"
              />
            </span>
            <span className="mt-1 block text-page-muted dark:text-slate-200">
              {hero.headlineEnd}
            </span>
          </>
        ) : pitch ? (
          <>
            <span className="text-gradient-brand block">{role}</span>
            <span className="mx-auto mt-4 block max-w-3xl font-sans text-lg font-medium leading-relaxed tracking-normal text-page-muted sm:text-xl md:text-2xl dark:text-slate-300">
              {pitch}
            </span>
          </>
        ) : (
          <span className="text-gradient-brand">{role}</span>
        )}
      </h1>

      {hero.description ? (
        <p className="mt-5 max-w-xl text-center text-sm leading-relaxed text-page-muted md:text-lg dark:text-slate-300">
          {hero.description}
        </p>
      ) : null}

      {hero.facts ? (
        <p className="mt-4 font-mono text-xs tracking-wide text-page-muted sm:text-sm dark:text-slate-400">
          {hero.facts}
        </p>
      ) : null}

      {/* Core stack chips */}
      {chips.length > 0 ? (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {chips.map((chip) => (
            <span
              key={chip}
              className={cn(
                "rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wide shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5 sm:text-xs",
                getHeroChipClass(chip)
              )}
            >
              {chip}
            </span>
          ))}
        </div>
      ) : null}

      {/* Aligned primary CTAs + 1-click GitHub & LinkedIn */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={hero.ctaLink}
          {...(ctaIsFile ? { download: true } : {})}
          className="btn-press focus-ring group relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-purple to-indigo-600 px-6 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.65)] transition hover:brightness-110"
        >
          <span>{hero.ctaLabel}</span>
          {ctaIsFile ? (
            <FaDownload className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          ) : (
            <FaLocationArrow className="h-3.5 w-3.5" />
          )}
        </a>

        {hero.secondaryCtaLabel && hero.secondaryCtaLink ? (
          <Link
            href={hero.secondaryCtaLink}
            className="btn-press focus-ring group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-page bg-page-card-solid px-6 text-sm font-semibold text-page-fg shadow-sm transition hover:border-purple/50 hover:bg-purple/5 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100"
          >
            {hero.secondaryCtaLabel}
            <FaArrowRight className="h-3 w-3 text-purple transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : null}

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="btn-press focus-ring inline-flex h-12 w-12 items-center justify-center rounded-xl border border-page bg-page-card-solid text-page-muted transition hover:border-purple/50 hover:text-page-fg dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:text-white"
          >
            <FaGithub className="h-5 w-5" />
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="btn-press focus-ring inline-flex h-12 w-12 items-center justify-center rounded-xl border border-page bg-page-card-solid text-page-muted transition hover:border-purple/50 hover:text-[#0A66C2] dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:text-[#38bdf8]"
          >
            <FaLinkedinIn className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* Recruiter quick-scan snapshot bar */}
      <div className="mt-10 grid w-full grid-cols-1 gap-3 text-left min-[420px]:grid-cols-2 sm:mt-12 sm:grid-cols-4">
        {snapshotItems.map((item) => {
          const Icon = item.icon;
          const cardContent = (
            <div className="surface-panel group flex h-full min-w-0 flex-col justify-between rounded-2xl p-3.5 transition duration-200 hover:border-purple/40 sm:p-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-page-muted">
                <Icon className="h-3.5 w-3.5 shrink-0 text-purple" />
                <span className="truncate">{item.label}</span>
              </div>
              <p className="mt-2 break-words font-display text-sm font-semibold leading-snug text-page-fg">
                {item.value}
              </p>
            </div>
          );

          return item.href ? (
            <Link key={item.label} href={item.href} className="focus-ring rounded-2xl">
              {cardContent}
            </Link>
          ) : (
            <div key={item.label}>{cardContent}</div>
          );
        })}
      </div>
    </motion.div>
  );
}
