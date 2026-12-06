import { getResumeDeUrl, getResumeEnUrl, resolveResumeUrl, type ResumeUrls } from "@/lib/resume";
import { Locale } from "@/lib/locale";
import { t, UiKey } from "@/lib/ui-translations";

export type SiteNavItem = {
  name: string;
  link: string;
  /** Stable id for icons (from hash / path) */
  id: string;
  /** Shown in the compact top bar on large screens */
  primary?: boolean;
  download?: boolean;
};

function navIdFromLink(link: string, key: string): string {
  if (key.startsWith("nav.cv")) return key === "nav.cvDe" ? "cv-de" : "cv-en";
  if (link.startsWith("#")) return link.slice(1);
  if (link === "/") return "home";
  return link.split("/").filter(Boolean)[0] ?? "home";
}

const NAV_KEYS: {
  key: UiKey;
  link: string | ((resume: ResumeUrls) => string);
  primary?: boolean;
  download?: boolean;
}[] = [
  { key: "nav.home", link: "#home", primary: true },
  { key: "nav.projects", link: "#projects", primary: true },
  { key: "nav.experience", link: "#work", primary: true },
  { key: "nav.skills", link: "#skills" },
  { key: "nav.contact", link: "#contact", primary: true },
  { key: "nav.blog", link: "/blog" },
  {
    key: "nav.cvEn",
    link: (resume) => resolveResumeUrl(getResumeEnUrl(resume)),
    download: true,
    primary: true,
  },
  {
    key: "nav.cvDe",
    link: (resume) => resolveResumeUrl(getResumeDeUrl(resume)),
    download: true,
  },
];

export function getSiteNavItems(locale: Locale, resumeUrls: ResumeUrls = {}): SiteNavItem[] {
  return NAV_KEYS.map(({ key, link, primary, download }) => {
    const resolvedLink = typeof link === "function" ? link(resumeUrls) : link;
    return {
      name: t(locale, key),
      link: resolvedLink,
      id: navIdFromLink(resolvedLink, key),
      primary,
      download,
    };
  });
}

export function getBlogNavItems(locale: Locale): SiteNavItem[] {
  return [
    {
      name: t(locale, "nav.portfolio"),
      link: "/",
      id: "home",
      primary: true,
    },
    {
      name: t(locale, "nav.blog"),
      link: "/blog",
      id: "blog",
      primary: true,
    },
  ];
}
