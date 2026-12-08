import { Locale } from "@/lib/locale";

export type UiKey =
  | "nav.home"
  | "nav.skills"
  | "nav.projects"
  | "nav.blog"
  | "nav.experience"
  | "nav.contact"
  | "nav.cv"
  | "nav.cvEn"
  | "nav.cvDe"
  | "nav.portfolio"
  | "nav.navigate"
  | "nav.close"
  | "nav.openToHire"
  | "nav.portalTitle"
  | "nav.portalSubtitle"
  | "nav.portalSubtitleBlog"
  | "nav.youAreHere"
  | "nav.downloadPdf"
  | "nav.hireReady"
  | "nav.insights"
  | "footer.hiringLine"
  | "footer.brandTagline"
  | "blog.commentsKicker"
  | "blog.commentsTitle"
  | "blog.commentsSubtitle"
  | "blog.commentsLoading"
  | "blog.commentsEmpty"
  | "blog.commentFormTitle"
  | "blog.commentName"
  | "blog.commentEmail"
  | "blog.commentMessage"
  | "blog.commentSubmit"
  | "blog.commentSending"
  | "blog.commentPending"
  | "blog.commentError"
  | "newsletter.kicker"
  | "newsletter.title"
  | "newsletter.subtitle"
  | "newsletter.placeholder"
  | "newsletter.cta"
  | "newsletter.sending"
  | "newsletter.consent"
  | "newsletter.consentRequired"
  | "newsletter.success"
  | "newsletter.error"
  | "lang.en"
  | "lang.de"
  | "lang.switchToEn"
  | "lang.switchToDe"
  | "loading.skills"
  | "loading.projects"
  | "loading.contact"
  | "loading.experience"
  | "projects.featuredLead"
  | "projects.featuredAccent"
  | "projects.viewAll"
  | "projects.viewAllCount"
  | "projects.whatItDoes"
  | "projects.howItWorks"
  | "projects.techStack"
  | "projects.decisions"
  | "projects.limitations"
  | "projects.codeOnRequest"
  | "projects.viewSource"
  | "projects.liveSite"
  | "projects.caseStudy"
  | "projects.videoSummary"
  | "projects.watchDemo"
  | "projects.problem"
  | "projects.impact"
  | "projects.gallery"
  | "projects.galleryTitle"
  | "projects.galleryHint"
  | "work.titleLead"
  | "work.titleAccent"
  | "work.viewTimeline"
  | "education.page.back"
  | "education.page.badge"
  | "education.page.titleLead"
  | "education.page.titleAccent"
  | "education.page.subtitle"
  | "education.page.stat.credentials"
  | "education.page.stat.degrees"
  | "education.page.stat.certificates"
  | "education.page.filter.all"
  | "education.page.filter.degrees"
  | "education.page.filter.certificates"
  | "education.page.filter.bootcamps"
  | "experience.page.back"
  | "experience.page.badge"
  | "experience.page.titleLead"
  | "experience.page.titleAccent"
  | "experience.page.subtitle"
  | "experience.page.stat.roles"
  | "experience.page.stat.companies"
  | "experience.page.stat.years"
  | "experience.page.downloadCv"
  | "experience.page.downloadCvDe"
  | "experience.page.filter.all"
  | "experience.page.filter.fulltime"
  | "experience.page.filter.internship"
  | "experience.page.filter.freelance"
  | "blog.pageTitle"
  | "blog.pageSubtitle"
  | "blog.featured"
  | "blog.moreArticles"
  | "blog.minRead";

const UI: Record<Locale, Record<UiKey, string>> = {
  en: {
    "nav.home": "Home",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.blog": "Blog",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "nav.cv": "CV",
    "nav.cvEn": "CV · EN",
    "nav.cvDe": "CV · DE",
    "nav.portfolio": "Portfolio",
    "nav.navigate": "Navigate",
    "nav.close": "Close",
    "nav.openToHire": "Open to hire",
    "nav.portalTitle": "Pick a dimension",
    "nav.portalSubtitle": "Every section of the portfolio — one click away.",
    "nav.portalSubtitleBlog": "Jump between portfolio and articles.",
    "nav.youAreHere": "You are here",
    "nav.downloadPdf": "Download PDF",
    "nav.hireReady": "Full-Stack & AI",
    "nav.insights": "insights",
    "footer.hiringLine": "Built for hiring teams · Open to full-time roles",
    "footer.brandTagline": "Full-Stack & AI Engineer",
    "blog.commentsKicker": "Discussion",
    "blog.commentsTitle": "Comments",
    "blog.commentsSubtitle": "Questions or feedback on this article — published after review.",
    "blog.commentsLoading": "Loading comments…",
    "blog.commentsEmpty": "No comments yet. Be the first to share your thoughts.",
    "blog.commentFormTitle": "Leave a comment",
    "blog.commentName": "Name",
    "blog.commentEmail": "Email (not shown publicly)",
    "blog.commentMessage": "Your comment",
    "blog.commentSubmit": "Post comment",
    "blog.commentSending": "Sending…",
    "blog.commentPending": "Thanks! Your comment will appear after approval.",
    "blog.commentError": "Could not post your comment. Try again later.",
    "newsletter.kicker": "Newsletter",
    "newsletter.title": "Stay in the loop",
    "newsletter.subtitle": "Occasional notes on engineering, projects, and new articles — no spam.",
    "newsletter.placeholder": "you@company.com",
    "newsletter.cta": "Subscribe",
    "newsletter.sending": "Subscribing…",
    "newsletter.consent": "I agree to receive email updates and can unsubscribe anytime.",
    "newsletter.consentRequired": "Please confirm you want to receive emails.",
    "newsletter.success": "Thanks — you are on the list.",
    "newsletter.error": "Could not subscribe. Try again later.",
    "lang.en": "EN",
    "lang.de": "DE",
    "lang.switchToEn": "Switch to English",
    "lang.switchToDe": "Switch to German",
    "loading.skills": "Loading skills…",
    "loading.projects": "Loading projects…",
    "loading.contact": "Loading contact…",
    "loading.experience": "Loading experience…",
    "projects.featuredLead": "Featured",
    "projects.featuredAccent": "projects",
    "projects.viewAll": "View all projects",
    "projects.viewAllCount": "View all {n} projects",
    "projects.whatItDoes": "What it does",
    "projects.howItWorks": "How it works / architecture",
    "projects.techStack": "Tech stack",
    "projects.decisions": "Engineering decisions",
    "projects.limitations": "Known limitations / next steps",
    "projects.codeOnRequest": "Code on request",
    "projects.viewSource": "View source code",
    "projects.liveSite": "Live site",
    "projects.caseStudy": "Case study",
    "projects.videoSummary": "Video summary",
    "projects.watchDemo": "Watch demo video",
    "projects.problem": "The problem & why it matters",
    "projects.impact": "Impact & results",
    "projects.gallery": "Gallery",
    "projects.galleryTitle": "Screenshots & UI",
    "projects.galleryHint": "Click any image to view it full size.",
    "work.titleLead": "Work",
    "work.titleAccent": "experience",
    "work.viewTimeline": "View full career timeline",
    "education.page.back": "Back to portfolio",
    "education.page.badge": "Learning journey",
    "education.page.titleLead": "Education",
    "education.page.titleAccent": "& Certificates",
    "education.page.subtitle":
      "University foundation, professional certificates, and continuous upskilling — presented as a visual timeline of everything I studied and shipped.",
    "education.page.stat.credentials": "Credentials",
    "education.page.stat.degrees": "Degrees",
    "education.page.stat.certificates": "Certificates",
    "education.page.filter.all": "All credentials",
    "education.page.filter.degrees": "Degrees",
    "education.page.filter.certificates": "Certificates",
    "education.page.filter.bootcamps": "Bootcamps",
    "experience.page.back": "Back to portfolio",
    "experience.page.badge": "Career timeline",
    "experience.page.titleLead": "Work",
    "experience.page.titleAccent": "experience",
    "experience.page.subtitle":
      "Every role, responsibility, and stack — laid out so recruiters and hiring managers can understand how I work without opening a PDF first.",
    "experience.page.stat.roles": "Roles",
    "experience.page.stat.companies": "Companies",
    "experience.page.stat.years": "Years active",
    "experience.page.downloadCv": "Download CV (English)",
    "experience.page.downloadCvDe": "Download CV (German)",
    "experience.page.filter.all": "All roles",
    "experience.page.filter.fulltime": "Full-time",
    "experience.page.filter.internship": "Internships",
    "experience.page.filter.freelance": "Freelance",
    "blog.pageTitle": "Articles & Insights",
    "blog.pageSubtitle": "Technical notes, project breakdowns, and lessons from the field.",
    "blog.featured": "Featured",
    "blog.moreArticles": "More articles",
    "blog.minRead": "min read",
  },
  de: {
    "nav.home": "Start",
    "nav.skills": "Skills",
    "nav.projects": "Projekte",
    "nav.blog": "Blog",
    "nav.experience": "Erfahrung",
    "nav.contact": "Kontakt",
    "nav.cv": "CV",
    "nav.cvEn": "CV · EN",
    "nav.cvDe": "CV · DE",
    "nav.portfolio": "Portfolio",
    "nav.navigate": "Navigation",
    "nav.close": "Schließen",
    "nav.openToHire": "Offen für Jobs",
    "nav.portalTitle": "Wähle eine Dimension",
    "nav.portalSubtitle": "Jeder Bereich des Portfolios — ein Klick entfernt.",
    "nav.portalSubtitleBlog": "Zwischen Portfolio und Artikeln wechseln.",
    "nav.youAreHere": "Du bist hier",
    "nav.downloadPdf": "PDF herunterladen",
    "nav.hireReady": "Full-Stack & AI",
    "nav.insights": "Einblicke",
    "footer.hiringLine": "Für HR-Teams · Offen für Festanstellung",
    "footer.brandTagline": "Full-Stack & AI Engineer",
    "blog.commentsKicker": "Diskussion",
    "blog.commentsTitle": "Kommentare",
    "blog.commentsSubtitle": "Fragen oder Feedback — nach Freigabe sichtbar.",
    "blog.commentsLoading": "Kommentare werden geladen…",
    "blog.commentsEmpty": "Noch keine Kommentare. Schreib den ersten.",
    "blog.commentFormTitle": "Kommentar schreiben",
    "blog.commentName": "Name",
    "blog.commentEmail": "E-Mail (nicht öffentlich)",
    "blog.commentMessage": "Dein Kommentar",
    "blog.commentSubmit": "Absenden",
    "blog.commentSending": "Wird gesendet…",
    "blog.commentPending": "Danke! Dein Kommentar erscheint nach Freigabe.",
    "blog.commentError": "Kommentar konnte nicht gesendet werden.",
    "newsletter.kicker": "Newsletter",
    "newsletter.title": "Auf dem Laufenden bleiben",
    "newsletter.subtitle": "Gelegentliche Updates zu Engineering, Projekten und neuen Artikeln.",
    "newsletter.placeholder": "du@firma.de",
    "newsletter.cta": "Abonnieren",
    "newsletter.sending": "Wird gesendet…",
    "newsletter.consent": "Ich möchte E-Mails erhalten und kann mich jederzeit abmelden.",
    "newsletter.consentRequired": "Bitte bestätige den Erhalt von E-Mails.",
    "newsletter.success": "Danke — du bist auf der Liste.",
    "newsletter.error": "Anmeldung fehlgeschlagen. Bitte später erneut versuchen.",
    "lang.en": "EN",
    "lang.de": "DE",
    "lang.switchToEn": "Auf Englisch wechseln",
    "lang.switchToDe": "Auf Deutsch wechseln",
    "loading.skills": "Skills werden geladen…",
    "loading.projects": "Projekte werden geladen…",
    "loading.contact": "Kontakt wird geladen…",
    "loading.experience": "Erfahrung wird geladen…",
    "projects.featuredLead": "Ausgewählte",
    "projects.featuredAccent": "Projekte",
    "projects.viewAll": "Alle Projekte ansehen",
    "projects.viewAllCount": "Alle {n} Projekte ansehen",
    "projects.whatItDoes": "Was es macht",
    "projects.howItWorks": "Funktionsweise / Architektur",
    "projects.techStack": "Tech-Stack",
    "projects.decisions": "Technische Entscheidungen",
    "projects.limitations": "Bekannte Einschränkungen / nächste Schritte",
    "projects.codeOnRequest": "Code auf Anfrage",
    "projects.viewSource": "Quellcode ansehen",
    "projects.liveSite": "Live-Website",
    "projects.caseStudy": "Fallstudie",
    "projects.videoSummary": "Videozusammenfassung",
    "projects.watchDemo": "Demovideo ansehen",
    "projects.problem": "Das Problem & warum es wichtig ist",
    "projects.impact": "Wirkung & Ergebnisse",
    "projects.gallery": "Galerie",
    "projects.galleryTitle": "Screenshots & Oberfläche",
    "projects.galleryHint": "Klicken Sie auf ein Bild, um es in voller Größe zu sehen.",
    "work.titleLead": "Berufs",
    "work.titleAccent": "erfahrung",
    "work.viewTimeline": "Vollständige Karriere-Timeline",
    "education.page.back": "Zurück zum Portfolio",
    "education.page.badge": "Lernreise",
    "education.page.titleLead": "Bildung",
    "education.page.titleAccent": "& Zertifikate",
    "education.page.subtitle":
      "Universitätsgrundlage, berufliche Zertifikate und kontinuierliches Upskilling — als visuelle Timeline dessen, was ich gelernt und umgesetzt habe.",
    "education.page.stat.credentials": "Qualifikationen",
    "education.page.stat.degrees": "Abschlüsse",
    "education.page.stat.certificates": "Zertifikate",
    "education.page.filter.all": "Alle Qualifikationen",
    "education.page.filter.degrees": "Abschlüsse",
    "education.page.filter.certificates": "Zertifikate",
    "education.page.filter.bootcamps": "Bootcamps",
    "experience.page.back": "Zurück zum Portfolio",
    "experience.page.badge": "Karriere-Timeline",
    "experience.page.titleLead": "Berufs",
    "experience.page.titleAccent": "erfahrung",
    "experience.page.subtitle":
      "Jede Rolle, Verantwortung und jeder Stack — damit Recruiter und Hiring Manager verstehen, wie ich arbeite, ohne zuerst ein PDF zu öffnen.",
    "experience.page.stat.roles": "Rollen",
    "experience.page.stat.companies": "Unternehmen",
    "experience.page.stat.years": "Aktive Jahre",
    "experience.page.downloadCv": "CV laden (Englisch)",
    "experience.page.downloadCvDe": "CV laden (Deutsch)",
    "experience.page.filter.all": "Alle Rollen",
    "experience.page.filter.fulltime": "Vollzeit",
    "experience.page.filter.internship": "Praktika",
    "experience.page.filter.freelance": "Freelance",
    "blog.pageTitle": "Artikel & Einblicke",
    "blog.pageSubtitle": "Technische Notizen, Projekt-Breakdowns und Learnings aus der Praxis.",
    "blog.featured": "Empfohlen",
    "blog.moreArticles": "Weitere Artikel",
    "blog.minRead": "Min. Lesezeit",
  },
};

export function t(locale: Locale, key: UiKey): string {
  return UI[locale][key] ?? UI.en[key] ?? key;
}
