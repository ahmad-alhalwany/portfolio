"use client";

import React from "react";
import dynamic from "next/dynamic";
import { SiteNavbar } from "@/components/nav/SiteNavbar";
import { getSiteNavItems } from "@/lib/site-nav";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { LocalizedSkeleton } from "@/components/ui/localized-skeleton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { RESUME_PATH_DE, RESUME_PATH_EN } from "@/lib/resume";
import { HeroSection } from "@/lib/types";
import { defaultContactSection, mergeContactSection } from "@/lib/contact-defaults";
import { defaultWorkExperience } from "@/lib/work-defaults";
import { defaultSkillsSection } from "@/lib/skills-defaults";
import Hero from "@/components/Hero";

const RecentProject = dynamic(() => import("@/components/RecentProject"), {
  loading: () => <LocalizedSkeleton uiKey="loading.projects" />,
});
const WorkExperienceSection = dynamic(
  () =>
    import("@/components/experience/WorkExperienceSection").then((m) => ({
      default: m.WorkExperienceSection,
    })),
  { loading: () => <LocalizedSkeleton uiKey="loading.experience" /> }
);
const Skills = dynamic(() => import("@/components/Skills"), {
  loading: () => <LocalizedSkeleton uiKey="loading.skills" />,
});
const Footer = dynamic(() => import("@/components/Footer"), {
  loading: () => <LocalizedSkeleton uiKey="loading.contact" />,
});

const defaultHero: HeroSection = {
  subtitle: "Ahmad Alhalwany",
  title: "Full-Stack & AI Engineer – I build production web apps and AI systems end to end.",
  availabilityBadge: "Open to full-time roles in Germany",
  description: "",
  skillChips: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "TypeScript", "Next.js"],
  facts: "Arabic (native) · English (B2) · German (B1, improving – intensive course)",
  ctaLabel: "Download CV",
  ctaLink: RESUME_PATH_EN,
  secondaryCtaLabel: "Contact",
  secondaryCtaLink: "#contact",
  resumeUrl: RESUME_PATH_EN,
  resumeUrlDe: RESUME_PATH_DE,
  resumeLabel: "Download CV (EN)",
  resumeLabelDe: "Lebenslauf (DE)",
  resumeTagline: "CV · English & German",
};

const defaultContactSocial = [
  { id: 1, img: "/git.svg", link: "https://github.com/ahmad-alhalwany" },
  { id: 3, img: "/link.svg", link: "https://www.linkedin.com/in/ahmad-alhalwany/" },
];

const Home = () => {
  const { content, locale } = useLocale();
  const hero = content?.hero ?? defaultHero;
  const navItems = React.useMemo(
    () =>
      getSiteNavItems(locale, {
        en: hero.resumeUrl,
        de: hero.resumeUrlDe,
      }),
    [locale, hero.resumeUrl, hero.resumeUrlDe]
  );

  const projects = content?.projects ?? [];
  const workExperience =
    content?.workExperience?.length ? content.workExperience : defaultWorkExperience;
  const contact = mergeContactSection(
    content?.contact ?? { ...defaultContactSection, socialMedia: defaultContactSocial },
    defaultContactSocial
  );

  return (
    <main id="main-content" className="relative mx-auto flex flex-col items-center justify-center overflow-hidden bg-page px-5 sm:px-10">
      <div className="max-w-7xl w-full">
        <SiteNavbar items={navItems} />
        <Hero hero={hero} projectCount={content?.projects?.length} />
        <ScrollReveal variant="fadeUp">
          <RecentProject projects={projects} totalCount={content?.projects?.length} />
        </ScrollReveal>
        <ScrollReveal variant="fadeUp">
          <WorkExperienceSection items={workExperience} />
        </ScrollReveal>
        <ScrollReveal variant="fadeUp">
          <Skills skillsSection={content?.skillsSection ?? defaultSkillsSection} />
        </ScrollReveal>
        <Footer contact={contact} />
      </div>
    </main>
  );
};

export default Home;
