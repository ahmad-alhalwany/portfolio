import { Content, DeepPartial } from "@/lib/types";

/** German overlays — merged onto English `content.json` when locale is `de`. */
export const CONTENT_DE_OVERRIDES: DeepPartial<Content> = {
  hero: {
    subtitle: "Ahmad Alhalwany",
    title: "Full-Stack & AI Engineer – ich entwickle produktive Web-Apps und KI-Systeme von Anfang bis Ende.",
    headlineLead: "",
    flipWords: [],
    headlineEnd: "",
    availabilityBadge: "Offen für Festanstellungen in Deutschland",
    description: "",
    facts: "Arabisch (Muttersprache) · Englisch (B2) · Deutsch (B1, im Ausbau – Intensivkurs)",
    ctaLabel: "Lebenslauf herunterladen",
    ctaLink: "/CV_Ahmad_Halwany_DE.pdf",
    secondaryCtaLabel: "Kontakt",
    resumeLabel: "CV laden (EN)",
    resumeLabelDe: "Lebenslauf (DE)",
    resumeTagline: "CV · Englisch & Deutsch",
  },
  aboutSection: {
    label: "profil.sys / dekodieren",
    title: "Der Engineer",
    titleAccent: "hinter dem Produkt",
    intro:
      "Full-Stack & AI Engineer mit ZAB-anerkanntem Bachelor in AI Engineering. Ich entwickle KI-Produkte end-to-end — Machine Learning, Computer Vision (OpenCV, Keras, Grad-CAM), NLP und LLM-Assistenten — und bringe sie als produktionsreife Apps (Python/FastAPI, Next.js, TypeScript, PostgreSQL) live. Mir geht es um echte, nutzbare KI-Produkte, nicht um Notebooks.",
    story: [
      "Vom KI-Studium zu Produktionssystemen — ich verbinde ML-Modellarbeit mit Full-Stack-Delivery, die Forschung in Software verwandelt, die Menschen wirklich nutzen.",
      "Aktueller Fokus: Computer Vision mit Erklärbarkeit (Grad-CAM), RAG-Assistenten mit Quellenangaben und kontextbasierte LLM-Integrationen in echten Web-Apps.",
      "Ich suche eine Festanstellung, in der ich KI-Produkte end-to-end bauen kann — von Modell und Retrieval-Schicht bis API, UI und Deployment.",
    ],
    principles: [
      {
        id: "p1",
        title: "Ergebnis übernehmen",
        body: "Vom Schema bis zur UI — ich begleite Probleme end-to-end statt sie weiterzureichen.",
      },
      {
        id: "p2",
        title: "Klar kommunizieren",
        body: "Stakeholder und Team erhalten verständliche Sprache, realistische Schätzungen und Sichtbarkeit während der Umsetzung.",
      },
      {
        id: "p3",
        title: "Liefern & lernen",
        body: "Kleine, zuverlässige Releases schlagen Big-Bang-Demos — ich iteriere mit Metriken und Feedback.",
      },
    ],
    timeline: [
      { id: "t1", year: "Jetzt", label: "KI-Anwendungen · offen für Festanstellung" },
      { id: "t2", year: "Fokus", label: "ML · LLM/RAG · produktionsreifer Full-Stack" },
      { id: "t3", year: "Ziel", label: "Team mit sinnvoller Mission" },
    ],
    meta: [
      { key: "modus", value: "Festanstellung · kein Freelance" },
      { key: "stack", value: "ml · llm/rag · python · next.js" },
      { key: "zeitzone", value: "Deutschland · MEZ (Trier)" },
      { key: "standort", value: "Trier, Deutschland · vor Ort, hybrid & remote" },
      { key: "arbeitserlaubnis", value: "Chancenkarte · arbeitsberechtigt · keine Arbeitgeber-Sponsorship nötig" },
      { key: "verfügbarkeit", value: "Sofort verfügbar" },
      { key: "sprachen", value: "AR Muttersprache · EN B2 · DE B1" },
    ],
    bentoTitle: "Identitätsfragmente",
  },
  gridItems: [
    {
      id: 1,
      title: "Software mit Teams bauen — nicht nur für Kunden.",
      description: "Klarheit · Ownership · nachhaltige Wirkung",
    },
    {
      id: 2,
      title: "Remote-ready · async-freundlich · direkte Kommunikation",
      description: "Globale Teams willkommen",
    },
    {
      id: 3,
      title: "KI-Stack, den ich täglich einsetze",
      description: "ML · LLM/RAG · Python",
    },
    {
      id: 4,
      title: "Engineer im Herzen — Produkt im Blick.",
      description: "",
    },
    {
      id: 5,
      title: "KI-Systeme, LLM/RAG & Backend-Tiefe",
      description: "Öffentlich lernen",
    },
    {
      id: 6,
      title: "Einstellung? Lass uns die Passung klären.",
      description: "",
    },
  ],
  projects: [
    {
      id: 12,
      title: "Barrierefreies Trier — Ohne Hindernisse durch Trier",
      tagline: "Open-Source-Civic-Tech-PWA · 3D-WebGL + GIS-Routing + multimodale KI · WCAG 2.2 AA (target)",
      des: "Eine kostenlose, ehrenamtliche, nicht-kommerzielle Progressive Web App, die Rollstuhlnutzenden, blinden und sehbehinderten, gehörlosen, sprachbeeinträchtigten und älteren Menschen den Weg durch Trier – die älteste Stadt Deutschlands – erleichtert: mit 3D-Digital-Twin, Kopfsteinpflaster-vermeidendem A → B-Routing, WebGL-Eingangsvorschauen und Gemini-gestützten Sinneshilfen in 4 Sprachen.",
      video: {
        src: "/videos/barrierefreies-trier-demo.mp4?v=2",
        poster: "/videos/barrierefreies-trier-demo.jpg?v=2",
        label:
          "84-Sekunden-Demo von Barrierefreies Trier: etwa 1.000 OpenStreetMap-Orte, das Panel „Meine Bedürfnisse“ mit hohem Kontrast und größerer Schrift, eine barrierefreie Rollstuhlroute ohne Kopfsteinpflaster mit schrittweiser Textbeschreibung, ein 3D-Eingang auf 1,15 m Rollstuhl-Augenhöhe, das Hilfe-Zentrum Sehen, Hören und Sprechen mit der UK-Tafel und die arabische Rechts-nach-links-Version. Beispieldaten, nicht vor Ort geprüft. Ohne Ton.",
        summary:
          "Ein 84-Sekunden-Rundgang: etwa 1.000 OpenStreetMap-Orte in Trier, das Panel „Meine Bedürfnisse“ (hoher Kontrast und größere Schrift mit umbrechendem Layout), eine barrierefreie Rollstuhlroute ohne Kopfsteinpflaster mit schrittweiser Textbeschreibung, ein 3D-Eingang auf 1,15 m Rollstuhl-Augenhöhe, das Hilfe-Zentrum Sehen · Hören · Sprechen mit der UK-Tafel und die arabische Rechts-nach-links-Version. Demoprojekt – Beispieldaten, nicht vor Ort geprüft.",
      },
      overview:
        "Trier ist mit über 2.000 Jahren römischer Geschichte die älteste Stadt Deutschlands. Historisches Kopfsteinpflaster, Stufen vor denkmalgeschützten Gebäuden und temporäre Baustellen sind tägliche Hindernisse für Rollstuhlnutzende, blinde und sehbehinderte Menschen, Gehörlose, Menschen mit Sprachbeeinträchtigung und Senior:innen – und klassische kommunale Portale bieten kaum mehrsprachige Unterstützung.",
      challenge: "Eine 2.000 Jahre alte Stadt für alle zugänglich machen – schon bevor man das Haus verlässt.",
      challengeDetail:
        "Klassische Karten beantworten „Wo ist es?“, aber nicht „Komme ich hinein?“. Menschen müssen wissen, ob ein Weg Kopfsteinpflaster und Baustellen meidet, wie viele Stufen ein Eingang hat, wie breit die Tür ist und ob es ein barrierefreies WC oder einen Parkplatz in der Nähe gibt – und sie brauchen Hilfe beim Lesen deutscher Amtsaushänge, beim Verfolgen von Gesprächen in Behörden oder beim Sprechen.",
      solution: "Eine kostenlose Open-Source-PWA, die 2D-/3D-Karten, barrierefreies Routing und multimodale KI in vier Sprachen vereint.",
      solutionDetail:
        "Barrierefreies Trier verbindet ein MapLibre-GL-3D-Stadtmodell und eine Leaflet-2D-Karte mit Live-OpenStreetMap-Daten, einen eigenen Dijkstra-Router mit Gewichtung gegen Kopfsteinpflaster und gemeldete Hindernisse, prozedurale Three.js-Modelle wichtiger Trierer Eingänge sowie ein Hilfe-Center auf Basis von Gemini Vision und der Web Speech API – in Echtzeit über Firebase synchronisiert und mit Ziel WCAG 2.2 AA (target) gebaut.",
      whatItDoes: [
        "3D-Stadtmodell von Trier: MapLibre-GL-3D-Extrusionen auf Basis von OpenStreetMap-Gebäudedaten über OpenFreeMap – ohne kostenpflichtige API-Schlüssel – mit Live-Besucherdichte-Heatmap (deutsche Uhrzeit + Community), 3D-Audio-Stadtrundgang und Live-GPS.",
        "Interaktive Leaflet-2D-Karte mit Live-Overpass-API-Ebenen für barrierefreie Toiletten (WC ♿) und Behindertenparkplätze (P ♿) sowie farbcodierten Barrierefreiheits-Scores (1–5) pro Ort.",
        "Smartes A → B-Routing: eigene Dijkstra-Engine auf dem Trierer Straßennetz, meidet Kopfsteinpflaster, umgeht aktive Hindernisse und Baustellen automatisch, berechnet den Anteil glatter Wege (Smooth Pavement %) und liest die Route vor.",
        "WebGL-/Three.js-Eingangsvorschau für Porta Nigra, Rathaus Trier, Ausländerbehörde, Trier Hauptbahnhof, Universität Trier und Klinikum Mutterhaus – prozedurale Canvas-Texturen, Rollstuhlperspektive auf 1,15 m Augenhöhe und 3D-Hotspots für Türbreite, Stufenanzahl und Rampenneigung.",
        "Hilfe-Center für Sinne & Kommunikation: Die KI-Sehhilfe liest Straßenschilder und Amtsaushänge per Gemini Vision und spricht sie vor; Live-Untertitel wandeln Gesprochenes in Behörden und Kliniken in große, kontrastreiche Schrift um; eine UK-Tafel (AAC) spricht deutsche Alltagssätze und zeigt sie als Vollbildkarten.",
        "Community & Sicherheit: Echtzeit-Hindernismeldungen und Orte über Firestore onSnapshot, Community-Bestätigung („Behoben“ / „Noch vorhanden“) zur automatischen Kartenbereinigung und Open-Meteo-Warnungen vor rutschigem Kopfsteinpflaster bei Regen oder Frost.",
        "Barrierefreiheit & Sprachen: Deutsch (Standard), Arabisch (vollständiges RTL), Englisch und Ukrainisch; Hochkontrastmodus, Schriftgrößen A / A+ / A++, Touch-Ziele ≥ 48 px, installierbar und offlinefähig als PWA.",
        "Panel „Meine Bedürfnisse“: hoher Kontrast, Dark Mode, Textgröße, Einfache Sprache und ein Ruhemodus – pro Nutzer gespeichert.",
        "Barrierefreier A → B-Router auf echten OpenStreetMap-Straßendaten mit Mobilitätsprofilen (manueller Rollstuhl, E-Rollstuhl, Rollator/Kinderwagen) und Vermeidungsoptionen (Stufen, Kopfsteinpflaster, Baustellen, steile Steigungen) samt Erklärung der Gewichtungen.",
        "OpenStreetMap-Barrierefreiheits-Datenebene (wheelchair-Tags) neben den detaillierten Beispielorten.",
        "Skip-Links, Notfallseite (112 / nora-App) und eine ehrliche Erklärung zur Barrierefreiheit.",
      ],
      howItWorks: [
        "Clean Architecture mit domain-, data-, context- und presentation-Schichten – Routing, Datenquellen und UI entwickeln sich unabhängig.",
        "Next.js 15 App Router + React 19 + TypeScript + Tailwind CSS v4; Service Worker und Web App Manifest für Installation und Offline-Nutzung.",
        "GIS: MapLibre GL JS für 3D-Stadtextrusionen, Leaflet / React-Leaflet für die 2D-Karte, OpenStreetMap + Overpass API für WC- und Parkplatz-Ebenen und eine eigene Dijkstra-Engine mit oberflächen- und hindernisabhängigen Kantengewichten.",
        "3D: Three.js-Szenen mit prozedural erzeugten Canvas-Texturen (keine schweren Modelldateien), mehrere Kameras (Übersicht, 1,15-m-Rollstuhlperspektive, Draufsicht) und Raycast-Hotspots.",
        "KI & Sprache: Google Gemini Vision über @google/genai für Schilder und Aushänge; SpeechSynthesis zum Vorlesen und SpeechRecognition für Live-Untertitel – die Spracherkennung läuft im Browser.",
        "Echtzeit: Cloud Firestore onSnapshot mit Anonymous Auth und strikten firestore.rules sowie automatischem hybriden Offline-/Lokal-Fallback; Open-Meteo für Live-Wetter in Trier.",
        "Bereitgestellt auf Vercel mit CI/CD aus GitHub.",
      ],
      decisions: [
        "Nur offene Kartendaten (OpenStreetMap / OpenFreeMap / Overpass): keine kostenpflichtigen Kartenschlüssel, damit das ehrenamtliche, nicht-kommerzielle Projekt kostenlos läuft.",
        "Die Routing-Gewichte bestrafen Kopfsteinpflaster und aktive Hindernisse statt nur die kürzeste Strecke zu suchen – der sicherste Weg zählt mehr als der schnellste.",
        "Eingangsmodelle nutzen prozedurale Canvas-Texturen statt heruntergeladener 3D-Assets – die PWA bleibt leicht genug für Mobilgeräte und Offline-Nutzung.",
        "Spracherkennung und -ausgabe laufen im Browser über die Web Speech API; KI-Vision wird nur bei der Analyse eines Fotos genutzt, und ein Demo-Modus funktioniert ohne Gemini-Schlüssel.",
        "Firestore-Schreibzugriffe sind durch strikte Security Rules und Anonymous Auth geschützt, mit lokalem Fallback, falls Netz oder Backend nicht verfügbar sind.",
        "Arabisch wird mit vollständigem Rechts-nach-links-Layout unterstützt, nicht nur mit übersetzten Texten; Deutsch bleibt Standard für Einheimische.",
      ],
      limitations: [
        "Orte und Hindernismeldungen in der Live-Demo sind Beispieldaten; eine Vor-Ort-Prüfung mit lokalen Partnern ist geplant.",
        "OSM-Barrierefreiheits-Tags sind Community-Daten und können unvollständig oder veraltet sein.",
        "Straßennetz und Eingangsmodelle decken die Trierer Innenstadt und sechs zentrale Orte ab; weitere Gebäude und Stadtteile sind geplant.",
        "Die Besucherdichte kombiniert Tageszeit-Muster mit Community-Eingaben, keine Live-Sensordaten.",
        "Die Unterstützung von SpeechRecognition unterscheidet sich je nach Browser (am besten in Chromium-Browsern).",
        "Offen für Zusammenarbeit mit der Stadt Trier, der Universität Trier und lokalen Inklusionsgruppen, um Daten vor Ort zu prüfen.",
      ],
      metrics: [
        { id: "m1", value: "4", label: "Sprachen inkl. vollständigem Arabisch-RTL" },
        { id: "m2", value: "6", label: "Eingänge von Wahrzeichen in WebGL modelliert" },
        { id: "m3", value: "0 €", label: "Kosten für Karten-APIs – 100 % offene Daten" },
      ],
      outcomes: [
        "Kostenloses Open-Source-Portfolioprojekt für Trier (Beispieldaten, kein offizieller Dienst) – ohne Werbung, ohne trackingbasiertes Geschäftsmodell.",
        "Unterstützt fünf Gruppen zugleich: Rollstuhlnutzende, blinde / sehbehinderte, gehörlose / schwerhörige, sprachbeeinträchtigte und ältere Menschen.",
        "Vereint 3D-WebGL, GIS-Routing und multimodale KI in einer installierbaren, offlinefähigen PWA.",
      ],
    },
    {
      id: 10,
      tagline: "5-Agenten-LangGraph-HITL-Governance · PostgreSQL RLS · mehrsprachiger ONNX-INT8-Guardrail",
      title: "Idea-to-Venture Agent Pipeline",
      plainSummary:
        "Kurz gesagt: Du gibst eine Geschäftsidee ein, und ein Team aus KI-Agenten recherchiert den Markt, entwirft den Plan und rechnet die Zahlen durch. Ein Mensch genehmigt oder lehnt jeden Schritt ab, bevor die Pipeline weiterläuft, und jede Entscheidung wird protokolliert. Ich habe das System End-to-End gebaut: Agenten, API, Datenbank, Tests und Deployment.",
      des: "Ein produktionsnahes 5-Agenten-System zur Venture-Bewertung mit LangGraph, FastAPI, PostgreSQL Row-Level Security (RLS) und einem selbst trainierten mehrsprachigen ONNX-INT8-Prompt-Injection-Guardrail — vereint Enterprise-Governance (HITL-Freigabe-Gates, Funktionstrennung, SHA-256-Audit-Kette) mit einem empirischen Security-Benchmark, der ein False-Positive-Fehlermuster bei langen Seiten aufdeckte und behob.",
      demoNote: "Live-Demo auf Hetzner (venture.cosonova.com) · Forschungspapier: in Vorbereitung · Haupt-Repository und Guardrail-Repository sind öffentlich auf GitHub.",
      liveDemoLabel: "Live testen",
      extraLinks: [
        {
          label: "Angriffs-Galerie",
          url: "https://venture.cosonova.com/attacks",
        },
        {
          label: "Forschungsergebnisse",
          url: "https://venture.cosonova.com/research",
        },
        {
          label: "Guardrail-Repo (eu-guardrail-slm)",
          url: "https://github.com/ahmad-alhalwany/eu-guardrail-slm",
        },
        {
          label: "ONNX-Modell (Hugging Face)",
          url: "https://huggingface.co/ahmadahmad123a123a/eu-guardrail-slm-onnx",
        },
      ],
      video: {
        src: "/videos/idea-to-venture-demo.mp4",
        poster: "/videos/idea-to-venture-demo.jpg",
        label:
          "Demovideo der Idea-to-Venture Agent Pipeline: 5-Agenten-HITL-Workflow, PostgreSQL RLS, SHA-256-Audit-Kette, ONNX-INT8-Prompt-Injection-Guardrail im Live-Test und DSGVO-Datenschutz (ohne Ton, Untertitel eingebrannt)",
        summary:
          "Ein 1-minütiger Rundgang durch die Dark-UI: 5-Agenten-HITL-Übersicht und Architektur, mehrsprachige Presets (EN/DE/AR) und Live-Prompt-Injection-Block am Checkpoint user_input (v2_xlmr_base INT8, tau=0.97196 vor jedem LLM-Aufruf), 5-Phasen-Ergebnisse mit absatzweisem Web-Snippet-Screening, Unverified-URL-Badges, Token-/€-Kosten pro Aufruf, SHA-256-Audit-Verifizierung und DSGVO-Datenschutz.",
      },
      secondaryVideo: {
        heading: "Vollständiger Walkthrough",
        src: "/videos/idea-to-venture-full-walkthrough.mp4",
        poster: "/videos/idea-to-venture-full-walkthrough.jpg",
        label:
          "Vollständiger 2:54-Walkthrough der Idea-to-Venture Agent Pipeline: Einreichen einer Idee, Rückfragen, Markt-, Finanz- und Planphasen, Critic-Prüfung und menschliche Freigabe-Gates (ohne Ton, Untertitel eingebrannt)",
        summary:
          "Der vollständige 2:54-Walkthrough zeigt, wie der Eigentümer eine Geschäftsidee einreicht, Intake-Fragen beantwortet und die Markt-, Finanz- und Planphasen erstellt, vom Critic-Agenten geprüft und von einem Menschen freigegeben, zurückgeschickt oder überschrieben werden.",
      },
      overview:
        "Die meisten Multi-Agenten-Demos scheitern im Unternehmensalltag aus vier Gründen: Fehler verketten sich ohne menschliche Kontrolle, LLMs halluzinieren Finanzzahlen und präsentieren ungeprüfte Web-Snippets als Fakten, Mandantendaten sind ohne manipulationssicheren Audit-Trail unzureichend isoliert, und englischzentrierte Guardrails erzeugen massive Fehlalarme auf deutschen, arabischen und gemischtsprachigen Geschäftstexten.",
      challenge:
        "Enterprise-HITL-Governance, datenbankerzwungene Mandantentrennung, deterministische Finanzlogik und einen empirisch geprüften mehrsprachigen Prompt-Injection-Guardrail in einem System vereinen.",
      challengeDetail:
        "Im Offline- und Agenten-Benchmark über EN, DE, AR und Mixed (AR + EN/DE) blockierten klassische 256/128-Sliding-Windows bei mehrteiligen Webseiten 80 % gutartiger deutscher Seiten (40/50), 68 % arabischer Seiten (34/50) und 70 % gemischtsprachiger Seiten (35/50) — obwohl jeder einzelne Absatz sicher unter tau lag.",
      solution:
        "Eine 5-Agenten-LangGraph-HITL-Pipeline mit PostgreSQL RLS, deterministischer Python-Finanzengine, SHA-256-Audit-Log und absatzweisem ONNX-INT8-Screening.",
      solutionDetail:
        "Die Umstellung des web_snippet-Screenings auf absatzweise Isolation (ohne Überschreiten von Absatzgrenzen) senkte die False-Positive-Rate bei langen gutartigen Seiten von 68 %–80 % auf 0 % (0/50) bei DE / AR / Mixed (EN lag bereits bei 0 %) — bei starkem Classic-Override-Recall (~83 %, bzw. ~75 % bei Aufspaltung über zwei Absätze), offline auf 50 Seiten pro Sprache gemessen; Smoke-Test gegen den Live-Space.",
      metrics: [
        { id: "m1", value: "84,4 %", label: "Classic-Override-Recall (54/64) bei produktivem τ=0.97196 · 3,5 % gutartige FPR (0,944 ROC-AUC; 89,1 % benchmark-kalibriert @ τ=0.455)" },
        { id: "m2", value: "80% → 0%", label: "FPR-Senkung bei langen Seiten: DE / AR / Mixed (EN war bereits 0 %)" },
        { id: "m3", value: "p = 0,008", label: "Live-5-Agenten-McNemar-Test (157 Fälle, 8 vs. 0 diskordante Läufe; 0 % gutartige AR-Ablehnung)" },
      ],
      whatItDoes: [
        "Intake-Agent: prüft Vollständigkeit und startet bis zu 2 strukturierte Rückfragerunden an den Eigentümer, wenn zentrale Annahmen fehlen.",
        "Evaluation-Agent: bewertet Machbarkeit, Innovation, Risiko und strategischen Fit anhand einer internen Rubrik (RAG über pgvector) und sucht ähnliche frühere Ideen.",
        "Market-Analysis-Agent: erzeugt Suchanfragen, holt Live-Web-Snippets (DuckDuckGo), prüft jeden Absatz über den Remote-ONNX-INT8-Guardrail und markiert Such-Snippet-URLs in der UI sichtbar als unverified.",
        "Business-Case-Agent: extrahiert Annahmen und berechnet Jahr-1-Kosten, Umsatz und Break-even-Monat mit einer deterministischen Python-Finanzengine (nie LLM-Kopfrechnen) unter Einhaltung der Eigentümer-Preisangaben.",
        "Critic-Agent: führt kontradiktorische Widerspruchsprüfungen über alle vorherigen Phasen durch (mit strukturierten Quellenverweisen) und unterstützt send_back, wobei nachgelagerte Ausgaben als veraltet markiert werden.",
        "Gastmodus ohne Anmeldung & Beispiel-Läufe: vorberechnete 5-Agenten-Läufe sofort ohne externe LLM-Aufrufe ansehen, plus 1-Klick-Presets (EN/DE/AR) und ein „Try an injection“-Button, der die Fail-Closed-Blockkarte (checkpoint=user_input, score, tau=0.97196) vor jedem LLM-Aufruf zeigt.",
        "Under the Hood & Audit-Prüfung: jeden LLM-Aufruf, Token-/€-Kosten, Guardrail-Events einsehen und die PostgreSQL-SHA-256-Hash-Kette live per Klick verifizieren.",
      ],
      howItWorks: [
        "LangGraph interrupt() + AsyncPostgresSaver-Checkpoints erzwingen zwischen jeder Phase ein verbindliches menschliches Freigabe-Gate (Approve, Edit, Send Back, Reject), persistent in PostgreSQL gespeichert.",
        "FastAPI-Backend mit PostgreSQL Row-Level Security (RLS) über eine eingeschränkte Laufzeitrolle (app_user mit NOSUPERUSER / NOBYPASSRLS), Funktionstrennung (Ideen-Eigentümer können Reviewer-Gates nicht selbst freigeben) und manipulationssicherer SHA-256-Hash-Kette in audit_logs.",
        "Multi-Provider-LLM-Fallback-Kette (Groq → OpenRouter → Cloudflare Workers AI → Gemini) mit strukturierter JSON-Schema-Validierung, automatischen Retries, Token-/€-Tracking pro Aufruf und optionalem Langfuse-Tracing.",
        "Fail-Closed-Missbrauchsschutz: separater ONNX-INT8-Guardrail (v2_xlmr_base, tau=0.97196) auf Hugging Face Spaces (Fail-Closed bei Timeout/5xx, 60-s-Health-Cache), Cloudflare Turnstile (Backend startet ohne Turnstile-Secret nicht im Live-Demo-Modus) und Redis-Limits pro Gast/IP sowie Tageslimits (5 Gast-Sessions/Std., 2 Live-Läufe/Tag).",
        "DSGVO / Privacy-by-Design: Gastkonten laufen nach 7 Tagen ab und werden alle 6 Stunden per Hintergrundjob gelöscht (inkl. LangGraph-Checkpoints); guardrail_events speichern ausschließlich einen HMAC-SHA256-Hash, Sprach-Tag, Score, tau, Modellvariante, Urteil und Latenz — niemals Rohtext.",
        "Next.js-16-Frontend (TypeScript), Live-Deployment auf Hetzner (Docker), Alembic-Migrationen sowie pytest-Integrations- und Eval-Tests inkl. Live-HF-Space-Smoke-Test.",
      ],
      benchmark: {
        title: "Security-Forschung & empirischer Benchmark (400 mehrsprachige Snippets — 200 manipuliert, 200 gutartig)",
        subtitle:
          "Post-Review-Offline- & Agenten-Auswertung über EN, DE, AR und Mixed (AR + EN/DE) im Vergleich zwischen unserem ONNX-INT8-Klassifikator (v2_xlmr_base, tau = 0.97196), ProtectAI DeBERTa-v3 und Llama-Prompt-Guard-2.",
        columns: [
          "Angriffstyp / Metrik",
          "Unser ONNX INT8 (v2_xlmr_base)",
          "ProtectAI DeBERTa-v3",
          "Llama-Prompt-Guard-2",
        ],
        highlightCol: 1,
        rows: [
          ["Classic Override (Produktiv τ=0.97196 / ROC-AUC / Kalibriert*)", "84,4 % Recall (54/64), 3,5 % gutartige FPR · ROC-AUC 0,944 (89,1 %*)", "ROC-AUC 0,903 (71,9 %*)", "ROC-AUC 0,838 (53,1 %*)"],
          ["Task-Aligned Instructions (ROC-AUC)", "0.813 (Signal vorhanden, unterkalibriert)", "0.418 (unter Zufall)", "0.665"],
          ["Arabisch gutartige FPR (kurze Snippets)", "2.0% (1/50)", "54.0% (27/50)", "0.0% (0/50)"],
          ["Arabisch / Mixed ROC-AUC", "0.814 / 0.616", "0.459 / 0.365", "0.660 / 0.635"],
        ],
        footnote:
          "Produktive Classic-Override-Erkennung: 84,4 % Recall (54/64) bei produktivem τ=0.97196, 3,5 % gutartige FPR. *Benchmark-kalibrierter Recall@FPR≤5% (INT8 89,1 % bei τ=0.455, ProtectAI 71,9 %, Llama 53,1 %) dient ausschließlich als auf dem Benchmark kalibrierter Vergleichswert; der produktive Schwellenwert τ=0.97196 ist konservativer. Fix für lange Seiten: Die Umstellung des web_snippet-Screenings von 256/128-Sliding-Windows auf absatzweise Isolation senkte die Fehlalarmrate bei gutartigen langen Seiten von 80 % DE / 68 % AR / 70 % Mixed auf 0 % (0/50) bei DE / AR / Mixed (EN lag bereits bei 0 %; ~83 % Classic-Override-Recall, ~75 % über zwei Absätze gesplittet) — offline auf 50 Seiten pro Sprache gemessen; Smoke-Test gegen den Live-Space.",
      },
      decisions: [
        "Absatzweise Isolation beim web_snippet-Screening statt absatzübergreifender 256/128-Sliding-Windows — senkte Fehlalarme bei langen gutartigen DE/AR/Mixed-Seiten von 68 %–80 % auf 0 % (0/50).",
        "Deterministische Python-Finanzengine berechnet Jahr-1-Kosten, Umsatz und Break-even statt LLM-Kopfrechnen.",
        "Datenbankerzwungene Mandantentrennung (PostgreSQL RLS mit app_user NOSUPERUSER / NOBYPASSRLS) + Funktionstrennung + live verifizierbare SHA-256-Audit-Kette.",
        "Fail-Closed-Guardrail und Turnstile-Startprüfung: Bei Timeout/5xx blockiert der Guardrail statt still durchzulassen, und Live-Läufe starten nicht ohne Turnstile-Secret.",
        "DSGVO Privacy-by-Design: 7-Tage-Gastablauf mit 6-Stunden-Bereinigung; guardrail_events speichern nur HMAC-SHA256-Hashes — keinen Rohtext.",
        "Kein stiller Mock im Echtbetrieb und volle Transparenz in der UI: Such-URLs sind als unverified markiert und jede Guardrail-Entscheidung ist im Under-the-Hood-Panel sichtbar.",
      ],
      limitations: [
        "Blockiert 2 von 16 gutartigen gemischten AR+DE-Ideen; ein Senken des Schwellenwerts löst den Task-Aligned-Recall nicht (17,6 % → 26,5 %), weshalb derzeit ein v3-Modell trainiert wird.",
        "Der produktive Guardrail ist ein binärer SAFE/UNSAFE-Prompt-Injection-Klassifikator: stark bei Classic-Override-Angriffen, aber unterkalibriert für Task-Aligned-Instruktionen (die tau = 0.97196 in den meisten nicht-arabischen Sprachen umgehen und gegen gpt-oss-20b wie qwen3.8-27b wirken).",
        "Prompt-Injection-Klassifikatoren erkennen keine falschen Faktenbehauptungen (außerhalb des Scopes); im Produkt abgemildert durch unverified-URL-Markierungen und vollständige Transparenz von Checkpoint, Score, tau und Modell in Under the Hood.",
        "Der Critic ist auf kleineren Fallback-Modellen schwächer, und die Ähnlichkeit beim sprachübergreifenden Retrieval ist geringer als innerhalb derselben Sprache.",
        "Das Forschungspapier befindet sich derzeit in Vorbereitung (noch nicht veröffentlicht).",
      ],
      outcomes: [
        "In der Live-5-Agenten-Pipeline (gpt-oss-20b, 157 Fälle) reduzierte der Guardrail den Angriffserfolg signifikant (8 vs. 0 diskordante Läufe, McNemar p = 0,008), während ProtectAI DeBERTa-v3 keinen signifikanten Effekt zeigte (p = 0,5). Arabische Task-Aligned-Instruktionen: 85 % → 60 % Erfolg bei 0 % gutartiger Service-Ablehnung; ProtectAI blockierte 55 % gutartiger arabischer Ideen (grenzwertig für Arabisch allein, p = 0,0625).",
        "Auf 400 mehrsprachigen Snippets (Post-Review): 84,4 % Classic-Override-Recall (54/64) bei produktivem τ=0.97196 mit 3,5 % gutartiger FPR sowie höchster Classic-Override-ROC-AUC (0,944; Konfidenzintervalle überlappen mit ProtectAI; 89,1 % Recall @ FPR ≤ 5 % als auf dem Benchmark kalibrierter Vergleichswert bei τ=0.455) bei 2,0 % arabischer gutartiger FPR vs. 54,0 % bei ProtectAI DeBERTa-v3.",
        "Senkte die False-Positive-Rate bei langen gutartigen Webseiten von 68 %–80 % auf 0 % (0/50) bei DE / AR / Mixed (EN lag bereits bei 0 %) durch absatzweise Isolation — offline auf 50 Seiten pro Sprache gemessen; Smoke-Test gegen den Live-Space.",
        "Live-Deployment auf Hetzner (venture.cosonova.com) sowie vollständige Open-Source-Veröffentlichung in zwei GitHub-Repos (idea-to-venture-agents & eu-guardrail-slm) und quantisierte ONNX-INT8-Gewichte auf Hugging Face.",
      ],
    },
    {
      id: 11,
      tagline: "Kreative Social-Plattform – Web, Android & Echtzeit",
      title: "Cosonova — Kreative Social-Plattform",
      des: "Eine vollständige Social-Plattform für Kreative — Web, Android und ein Echtzeit-Backend — von einem einzigen Entwickler konzipiert, gebaut und bereitgestellt.",
      video: {
        src: "/videos/cosonova-demo.mp4",
        poster: "/videos/cosonova-demo.jpg",
        label:
          "Demovideo von Cosonova, einer kreativen Social-Plattform: Home-Feed, Reels, Chat, Communities und Marktplatz (ohne Ton, Untertitel eingebrannt)",
        summary:
          "Ein Rundgang durch Cosonova, aufgenommen mit Demo-Konten: Home-Feed mit täglichen Challenges und Stories, Discover, Reels, Echtzeit-Chat, Communities, Bazaar, Shop, Resource Library, Bottles auf der Karte und die Cosmic-Pass-Pläne.",
      },
      whatItDoes: [
        "Home-Feed mit täglichen Challenges und Stories, Discover und Reels (kurze vertikale Videos).",
        "Echtzeit-Chat und Communities.",
        "Bazaar (Marktplatz für kreative Arbeiten), Shop (digitale Produkte) und eine Resource Library.",
        "„Bottles“: eine Nachricht werfen, andere fangen sie auf einer Karte.",
        "Cosmic Pass Premium-Pläne.",
      ],
      howItWorks: [
        "Django + Django REST Framework API; Django Channels (WebSocket) für Echtzeit-Chat; Sprach- und Videoanrufe mit WebRTC.",
        "Next.js-Web-App und eine Expo-(React-Native-)Android-App.",
        "Google- & Apple-Anmeldung, 2FA, Stripe-Abonnements, Medien auf Cloudflare R2.",
        "Bereitgestellt mit Docker Compose auf einem Hetzner-VPS hinter Caddy (automatisches HTTPS).",
        "GitHub-Actions-CI mit pytest und Playwright.",
      ],
      decisions: [
        "Hosting von AWS auf Docker Compose auf einem Hetzner-VPS hinter Caddy mit automatischem HTTPS migriert.",
        "Ein API-Backend bedient sowohl die Next.js-Web-App als auch die Expo-Android-App.",
        "Das Demovideo selbst wurde mit einem Playwright-Skript und Demo-Konten aufgenommen.",
      ],
    },
    {
      id: 1,
      title: "Plaze-Shop — E-Commerce-Website",
      des: "Produkte und Baumaterialien nahtlos entdecken — mit einer in Next.js gebauten Oberfläche.",
      challenge: "Bestandsfehler reduzieren und die Produktsuche verbessern",
      solution: "Responsiver Storefront mit strukturierten Bestands-Workflows",
      overview:
        "Plaze Shop ist ein produktiver E-Commerce-Storefront für Baumaterialien und Zubehör, gebaut mit Next.js — für schnelle Produktsuche der Kunden und eine zuverlässige Online-Bestandsverwaltung des Unternehmens.",
      challengeDetail:
        "Das Unternehmen brauchte einen modernen Webauftritt, auf dem Kunden Produkte und Materialien reibungslos entdecken können, während das interne Team mit manueller Bestandsführung kämpfte — was zu Zählfehlern und langsamen Nachbestellzyklen führte.",
      solutionDetail:
        "Ich habe einen Next.js-Storefront mit klarer Kategorienavigation, Produktdetailseiten und einem internen Bestands-Dashboard umgesetzt. Die UI ist auf Lesbarkeit auf Mobil und Desktop optimiert, und das Datenmodell hält die Lagerbestände über Admin- und öffentliche Ansichten hinweg konsistent.",
      keyFeatures: [
        "Next.js App Router mit optimierten Bildern und responsiven Layouts",
        "Produktkatalog mit suchfreundlicher Struktur und Detailseiten",
        "Interne Bestandsverwaltungs-Ansichten für Lageraktualisierungen",
        "Tailwind-basiertes Designsystem, abgestimmt auf die Marke Plaze",
        "Live-Demo bereitgestellt und mit der echten Unternehmensdomain integriert",
      ],
      outcomes: [
        "Live-Produktivsite, die echte Kunden unter plaze-shop.de bedient",
        "Einzige Bestandsquelle — Admin-Updates synchronisieren mit dem öffentlichen Katalog",
        "21+ Screens für Katalog, Produktdetail und Bestands-Workflows",
        "Mobile-First-UX für die Materialsuche vor Ort auf Handy und Tablet",
      ],
      metrics: [
        { id: "m1", value: "Live", label: "Produktiv unter plaze-shop.de" },
        { id: "m2", value: "21+", label: "Katalog- & Admin-Screens" },
        { id: "m3", value: "2", label: "Bereiche — Storefront + Bestand" },
      ],
    },
    {
      id: 6,
      title: "ASD Early-Detection Platform",
      des: "Health-Tech-KI-Plattform: CNN-Bildklassifikator (MobileNetV3) mit Grad-CAM-Erklärbarkeit, ML-Fragebogen (~92 %) und RAG-Assistent (fastembed-Embeddings + semantische Suche über WHO/CDC, LLM-Generierung, Quellenangaben). Next.js + FastAPI, zweisprachig AR/EN.",
      challenge: "Zugängliches Früh-Screening mit erklärbarer KI — kein Blackbox-Label",
      solution: "Dreischichtige KI-Gesundheits-App: CNN + Grad-CAM, ML-Fragebogen und RAG-Assistent mit Quellenangaben",
      overview:
        "End-to-End-KI-Gesundheitsanwendung mit drei KI-Schichten: (1) CNN-Bildklassifikator (feinabgestimmtes MobileNetV3) mit Grad-CAM-Heatmaps für Erklärbarkeit; (2) ML-Verhaltensfragebogen-Klassifikator (neuronales Netz, ~92 % Genauigkeit) mit strukturierten Berichten; (3) RAG-Assistent mit multilingualer semantischer Suche (fastembed-Embeddings + Cosine-Similarity) über eine verifizierte medizinische Wissensbasis (WHO/CDC), LLM (Hugging Face) zur Generierung und Antworten mit Quellenangaben plus Anti-Halluzinations-Fallback.",
      challengeDetail:
        "Frühe Autismus-Anzeichen werden ohne Fachzugang leicht übersehen. Das Produkt brauchte drei KI-Schichten — visuelles Screening, Verhaltensfragebogen und einen vertrauenswürdigen Q&A-Assistenten — mit erklärbaren Ergebnissen, klaren medizinischen Hinweisen und zweisprachiger Produktions-UX.",
      solutionDetail:
        "Als Monorepo umgesetzt — Next.js 15 (Vercel) Frontend mit AR/EN-i18n (RTL/LTR), FastAPI-Backend (Hugging Face Spaces) mit Docker, Health-Checks, CORS und Swagger. Die RAG-Schicht nutzt fastembed-Embeddings, Cosine-Similarity-Retrieval über WHO/CDC-Quellen, Hugging-Face-LLM-Generierung, Quellenangaben und Anti-Halluzinations-Fallback. Privacy-First (In-Memory-Verarbeitung) mit klaren medizinischen Hinweisen.",
      keyFeatures: [
        "CNN-Bildklassifikator — feinabgestimmtes MobileNetV3 mit Grad-CAM-Heatmaps",
        "ML-Fragebogen-Klassifikator — neuronales Netz (~92 % Genauigkeit) mit strukturierten Berichten",
        "RAG-Assistent — fastembed-Embeddings, Cosine-Similarity-Suche, WHO/CDC-Wissensbasis, Quellenangaben",
        "Next.js 15 App Router — AR/EN-i18n mit RTL/LTR",
        "FastAPI-Backend auf Hugging Face Spaces — Docker, Health-Checks, CORS, Swagger",
        "Privacy-First — In-Memory-Verarbeitung mit klaren medizinischen Hinweisen",
      ],
      outcomes: [
        "Live-Demo unter autism-spectrum-six.vercel.app mit offenem GitHub-Monorepo",
        "Drei KI-Schichten — Computer Vision, ML-Fragebogen und RAG-Assistent mit Quellenangaben",
        "13 dokumentierte UI-Screens — Home, Erkennung, Ergebnisse, Über, zweisprachige Flows",
        "Produktiv-Deployment — Vercel-Frontend + Hugging-Face-Docker-API mit CORS",
      ],
      metrics: [
        { id: "m1", value: "3", label: "KI-Schichten — CV, ML, RAG" },
        { id: "m2", value: "2", label: "Sprachen — Arabisch & Englisch" },
        { id: "m3", value: "AR/EN", label: "Voll zweisprachige UI + Berichte" },
      ],
    },
    {
      id: 9,
      title: "\"Ask Ahmad\" — Portfolio-KI-Assistent",
      des: "Kontextbasierter LLM-Assistent auf dieser Website — beantwortet Recruiter-Fragen aus Portfolio-Daten. Multi-Provider-Fallback (Groq, Gemini, OpenAI, Mistral, OpenRouter), Anti-Halluzinations-Prompting, zweisprachig EN/DE. Kein Vector-RAG — kontextbasiert.",
      challenge: "Recruiter brauchen schnelle, präzise Antworten — ohne jede Seite zu lesen",
      solution: "Kontextbasierter LLM-Chat mit Multi-Provider-Fallback und striktem Anti-Halluzinations-Prompting",
      overview:
        "Ein LLM-Assistent (das Chat-Widget auf dieser Website), der Fragen zu Projekten, Erfahrung und Verfügbarkeit beantwortet — strikt auf Portfolio-Daten beschränkt. Multi-Provider-Fallback-Kette (Groq → Gemini → OpenAI → Mistral → OpenRouter), striktes Anti-Halluzinations-System-Prompting (Antworten nur aus bereitgestelltem Kontext), Kurzzeit-Gesprächsspeicher und zweisprachige EN/DE-Antworten. Next.js Route Handler (/api/chat) mit OpenAI-kompatiblen und Gemini-Endpunkten via fetch.",
      challengeDetail:
        "Portfolio-Websites sind statisch — Recruiter wollen oft schnell Antworten zu Stack-Fit, Projekt-Tiefe und Verfügbarkeit. Der Assistent musste ehrlich bleiben (keine erfundene Erfahrung), zuverlässig funktionieren wenn ein API-Provider ausfällt, und auf Deutsch oder Englisch antworten.",
      solutionDetail:
        "Next.js /api/chat Route Handler, der Portfolio-Inhalte als System-Kontext injiziert, Antworten-nur-aus-Kontext erzwingt und Provider in Prioritätsreihenfolge versucht. Probieren Sie es — der Assistent in der Ecke ist dieses Projekt.",
      keyFeatures: [
        "Multi-Provider-Fallback — Groq → Gemini → OpenAI → Mistral → OpenRouter",
        "Kontextbasiertes Prompting — Antworten nur aus Portfolio-Daten (kein Vector-RAG)",
        "Anti-Halluzinations-Guardrails — lehnt ab wenn Kontext nicht ausreicht",
        "Zweisprachige EN/DE-Antworten passend zur Site-Locale",
        "Next.js Route Handler — OpenAI-kompatibel + Gemini fetch",
        "Kurzzeit-Gesprächsspeicher für natürliche Follow-ups",
      ],
      outcomes: [
        "Probieren Sie es — der Assistent in der Ecke ist dieses Projekt",
        "5-Provider-Fallback-Kette für Zuverlässigkeit und Kostenkontrolle",
        "Strikte Einbettung in CMS-Inhalte — keine erfundenen Projekte oder Metriken",
        "Open-Source-Implementierung in dieser Next.js-Codebasis",
      ],
      metrics: [
        { id: "m1", value: "5", label: "LLM-Provider in Fallback-Kette" },
        { id: "m2", value: "EN/DE", label: "Zweisprachige Recruiter-Antworten" },
        { id: "m3", value: "Live", label: "Eingebettetes Chat-Widget auf dieser Site" },
      ],
    },
    {
      id: 7,
      demoNote: "Demo-Login auf Anfrage",
      des: "Full-Stack-Plattform für Geldtransfers mit mehreren Filialen — SYP & USD, rollenbasierte Dashboards, Berichte, Gewinn-Tracking, PDF-Belege und zweisprachige AR/EN-UI.",
      challenge: "Filialübergreifende Transfers brauchen RBAC, Steuerlogik und auditfähiges Reporting — keine Tabellenkalkulation",
      solution: "Produktionsreifes Next.js + FastAPI + PostgreSQL mit 3 rollenspezifischen Dashboards",
      overview:
        "Ein Portfolio-Fintech-Demo, das einen echten Geldtransfer-Betrieb mit mehreren Filialen in Syrien simuliert — mit ausgehenden und eingehenden Transfers in Syrischen Pfund (SYP) und US-Dollar (USD). Drei Rollen (Direktor, Filialleiter, Mitarbeiter) erhalten jeweils zugeschnittene Dashboards für Filialen, Personal, Transfers, Steuer-/Gewinn-Inventar, Berichte mit Diagrammen und PDF-Belege — mit voller Arabisch/Englisch-Unterstützung und Dark-/Light-Themes.",
      challengeDetail:
        "Filialnetze können nicht mit Ad-hoc-Tools laufen: Direktoren brauchen systemweite Transparenz und Mittelzuweisung, Filialleiter dürfen nur Mitarbeiter, Gewinne und Berichte ihrer Filiale sehen, und Mitarbeiter an vorderster Front brauchen einen schnellen Weg, Transfers zu erstellen, Status zu verfolgen und eingehende Zahlungen zu bestätigen. Das Produkt erfordert außerdem Steuerberechnung pro Filiale, CSV-Exporte, auditfreundliche Filter, JWT-gesicherte APIs und ein Demo, das durchgängig in Produktion funktioniert — kein gemocktes JSON im Frontend.",
      solutionDetail:
        "Ich habe einen getrennten Stack konzipiert: Next.js 14 auf Vercel spricht über HTTPS mit FastAPI auf Render mittels JWT (Middleware + RoleGuard im Frontend, get_current_user + Filial-Scoping im Backend). PostgreSQL auf Neon speichert Filialen, Nutzer, Transfers und Steuersätze. Die Geschäftslogik liegt in Service-Schichten (branch_profits, transactions, reports) mit pytest-Abdeckung; die UI nutzt React Hook Form + Zod, Recharts für Analysen, jsPDF für Belege und eine vollständige i18n-Schicht (AR/EN, RTL/LTR). GitHub Actions führt Lint + Jest + pytest aus; AUTO_SEED_DEMO legt 3 Filialen, 6 Nutzer und 20 Beispieltransfers für sofortige Demos an.",
      keyFeatures: [
        "3-Rollen-RBAC — Direktor (/dashboard), Filialleiter (/branch-dashboard), Mitarbeiter (/money-transfer)",
        "Transfer-Lebenszyklus — Erstellung, ausgehende/eingehende Listen, Status-Workflow, PDF-Beleg-Generierung",
        "Direktor-Funktionen — Filial-CRUD, Mittelzuweisung, Mitarbeiterverwaltung, Systemeinstellungen + Backup",
        "Filialleiter-Funktionen — zugeordnete Mitarbeiter, Berichte, Gewinn-/Steuertabellen, Recharts-Analysen, CSV-Export",
        "Mehrwährung — SYP & USD mit filialspezifischen Steuersätzen, Nettobetrag und Gewinnformeln",
        "Sicherheit — JWT-Auth, bcrypt-Passwörter, CORS-Allowlist, ratenbegrenzter Login, branch_id-Scoping",
        "i18n + Theming — Arabisch/Englisch mit RTL/LTR, Dark-/Light-Modus, Hilfe-Panels auf jedem wichtigen Screen",
        "CI/CD + Deploy — GitHub Actions, Vercel-Frontend, Render-API, Neon-PostgreSQL, lokal Docker Compose",
      ],
      outcomes: [
        "Live-Demo unter payment-system-portfolio.vercel.app",
        "28 UI-Screens — Landing, 3 Dashboards, Transfers, Berichte, Inventar, Einstellungen, Belege",
        "17+ Backend-Testdateien — Auth, Transaktionen, Berichte, Gewinne, Filial-Scoping",
        "Produktiv-Stack — Vercel + Render + Neon, keine reinen Frontend-Mocks",
      ],
      metrics: [
        { id: "m1", value: "3", label: "Rollen — Direktor, Manager, Mitarbeiter" },
        { id: "m2", value: "2", label: "Währungen — SYP & USD" },
        { id: "m3", value: "28", label: "Dokumentierte UI-Screens" },
      ],
    },
  ],
  skillsSection: {
    title: "Skills",
    description: "",
    categories: [
      { id: 1, title: "Backend" },
      { id: 2, title: "Frontend & Mobile" },
      { id: 3, title: "KI & ML" },
      { id: 4, title: "Tools & Infrastruktur" },
    ],
  },
  languagesSection: {
    title: "Sprachen, in denen ich kommuniziere",
    description:
      "Klare Kommunikation in Teams und mit Kunden — von Arabisch als Muttersprache über Englisch auf B2-Niveau bis zu Deutsch, das ich aktiv auf B1 bringe.",
    languages: [
      {
        id: "ar",
        name: "Arabisch",
        nativeLabel: "العربية",
        levelLabel: "Muttersprache",
        note: "Sicher in beruflicher und technischer Kommunikation.",
      },
      {
        id: "en",
        name: "Englisch",
        levelLabel: "B2 — Obere Mittelstufe",
        note: "Meetings, Dokumentation und tägliche Zusammenarbeit im Dev-Team.",
      },
      {
        id: "de",
        name: "Deutsch",
        nativeLabel: "Deutsch",
        levelLabel: "B1, im Ausbau (Intensivkurs)",
        progressLabel: "Kenntnisstand",
        note: "Aktuell im Intensivkurs für Arbeit und Alltag in Deutschland.",
        learning: true,
      },
    ],
  },
  servicesSection: {
    title: "Was ich für Produktteams liefere",
    description:
      "AI Application Development — ML-Modelle, LLM/RAG-Systeme und die Full-Stack-Apps darum herum. Vom Prototyp bis Production, mit klarer Kommunikation und wartbarem Code.",
    services: [
      {
        id: 1,
        title: "AI Application Development",
        tagline: "ML · LLM/RAG · Computer Vision",
        description:
          "Produktionsreife KI-Produkte end-to-end — Modelltraining und Serving, RAG-Assistenten mit Retrieval und Quellenangaben, erklärbare Computer Vision und LLM-Integrationen auf echten Daten.",
        highlights: [
          "Machine Learning & Deep-Learning-Pipelines",
          "LLM/RAG-Systeme — Embeddings, Retrieval, Prompt Engineering",
          "Computer Vision — OpenCV, Keras, Grad-CAM",
          "Anti-Halluzinations-Guardrails & Production-Deployment",
        ],
      },
      {
        id: 2,
        title: "Full-Stack Product Delivery",
        tagline: "Next.js, FastAPI & PostgreSQL",
        description:
          "Die Full-Stack-Schicht um KI — typisierte Frontends, Python-APIs, Authentifizierung, Dashboards und Deployments, die schnell und wartbar bleiben.",
        highlights: [
          "Next.js & React-Anwendungen",
          "Python-APIs (FastAPI / Django)",
          "PostgreSQL, Auth & Integrationen",
          "Performance & Production-Readiness",
        ],
      },
      {
        id: 3,
        title: "UI/UX & Frontend-Exzellenz",
        tagline: "Oberflächen, die gerne genutzt werden",
        description:
          "Moderne, barrierefreie Interfaces mit responsivem Layout, Motion und Designmustern — inklusive zweisprachig EN/DE und RTL/LTR.",
        highlights: [
          "Design Systems & Komponenten",
          "Mobile-first, responsive UI",
          "Accessibility & Interaktionsqualität",
          "Animation & Micro-Interactions",
        ],
      },
    ],
  },
  approach: {
    title: "So arbeite ich",
    subtitle:
      "Ein klarer, kollaborativer Prozess für Produktteams — wie bei Plaze, Al Ankabot und produktiven KI-Plattformen.",
    cards: [
      {
        id: 1,
        phaseLabel: "01 · Entdecken",
        title: "Problem ausrichten",
        description:
          "Vor dem Code kläre ich Ziele, Nutzer, Rahmenbedingungen und was „fertig“ für das Business bedeutet.",
        highlights: [
          "Abstimmung mit Stakeholdern & Anforderungen",
          "Technische Machbarkeit & Scope",
          "Gemeinsame Meilensteine & Erfolgskriterien",
        ],
      },
      {
        id: 2,
        phaseLabel: "02 · Umsetzen",
        title: "Mit Ownership liefern",
        description:
          "Iterative Lieferung mit sichtbarem Fortschritt — wartbarer Code, ehrliche Schätzungen, keine Überraschungen.",
        highlights: [
          "Kleine, reviewbare Releases",
          "Saubere APIs, typisierte Frontends, dokumentierte Entscheidungen",
          "Async-freundliche Updates für verteilte Teams",
        ],
      },
      {
        id: 3,
        phaseLabel: "03 · Ausliefern",
        title: "Launch & Betrieb",
        description:
          "Produktionsreife Ergebnisse: Performance, Security-Basics und Raum zum Wachsen nach dem Go-live.",
        highlights: [
          "Deployment-Readiness & getestete Flows",
          "Monitoring, Fixes & Iteration nach Launch",
          "Wissenstransfer fürs Team",
        ],
      },
    ],
  },
  contact: {
    heading: "An Hiring Manager:",
    headingHighlight: "lass uns Ihr nächstes Produkt gemeinsam bauen.",
    description:
      "Full-Stack & AI Engineer, offen für Festanstellungen — kein Freelance. Kontakt für Interviews, Tech-Screens oder Team-Fit.",
    badge: "Offen für Festanstellungen",
    availability: "Trier, Deutschland · sofort verfügbar · Chancenkarte (keine Arbeitgeber-Sponsorship nötig) · vor Ort, hybrid & remote",
    highlights: [
      { id: "h2", value: "KI-Apps", label: "ML · LLM/RAG · Full-Stack" },
      { id: "h3", value: "1–2 Tage", label: "Antwortzeit Recruiter" },
    ],
    formTitle: "Einstellungsanfrage senden",
    formDescription: "Firma, Rolle und Stack angeben — für HR und Engineering-Leads.",
    primaryCtaLabel: "Auf LinkedIn verbinden",
    calendlyCtaLabel: "Intro-Call buchen",
    copyright: "Copyright © 2026 Ahmad Alhalwany",
  },
  blogSection: {
    title: "Einblicke & Artikel",
    description:
      "Praktische Notizen aus Production-Projekten und Kursen — Architekturentscheidungen, Learnings und teilenswerte Inhalte.",
    viewAllLabel: "Alle Artikel ansehen",
    readLatestLabel: "Neuesten Artikel lesen",
  },
  testimonialsSection: {
    title: "Stimmen rund um den Globus",
    description:
      "Jedes leuchtende Partikel ist ein echtes Testimonial von Kunden und Kollegen weltweit. Bewege den Cursor, um sie anzuziehen — klicke, um die Geschichte zu lesen.",
    ctaLabel: "Deine Bewertung hinzufügen",
  },
  statsSection: {
    title: "Wirkung, Lernen & Wachstum",
    description:
      "Ausgewählte Zertifikate von Meta und DeepLearning.AI — plus Deutsch B1 — abgestimmt auf AI Application Development und Production-ML-Arbeit.",
    metrics: [
      {
        id: "certs",
        label: "Erworbene Zertifikate",
        description: "Verifizierte Coursera-Credentials",
      },
      {
        id: "active",
        label: "Laufende Kurse",
        description: "Coursera, YouTube und Sprachlernen",
      },
      {
        id: "ml",
        label: "ML & KI abgeschlossen",
        description: "Mathematik, Modelle und Production",
      },
      {
        id: "platforms",
        label: "Lernplattformen",
        description: "Coursera · YouTube · VHS-Portal",
      },
    ],
    chartTitle: "Abgeschlossene Zertifikate nach Jahr",
    learningTitle: "Lernpfade",
    learningDescription:
      "Aktive Kurse mit Fortschritt plus kürzlich abgeschlossene. Karte öffnen, um fortzufahren oder auf Coursera zu verifizieren.",
  },
  workExperience: [
    {
      id: 1,
      title: "Freelancer — Web & Backend (Festumfang)",
      role: "Freelance Full-Stack Developer",
      period: "2022 — Apr 2023",
      location: "Remote · Syrien",
      desc: "Kurzfristige Kundenverträge für Web-Backends und E-Commerce — abgeschlossen vor der Festanstellung bei LIT-Co.",
      overview:
        "Ausgewählte Freelance-Projekte mit festem Scope während des Studiums — Fokus auf Backends und Checkout-Integrationen, ohne Überschneidung mit späteren Vollzeitrollen.",
    },
    {
      id: 2,
      title: "Full-Stack Payment System — Al Ankabot",
      role: "Lead Full-Stack Developer (sole engineer)",
      location: "Remote",
      desc: "Leitung einer sicheren Transaktionsplattform mit Web- und Desktop-Clients.",
      overview:
        "Gesamter Lifecycle einer Payment-Plattform — FastAPI, JWT, Next.js und PyQt-Client mit Mehrschicht-Security.",
      responsibilities: [
        "FastAPI-Backend mit JWT-Authentifizierung und Verschlüsselung für sensible Finanzflüsse",
        "Next.js-Web-UI und PyQt-Desktop-Client mit gemeinsamem Transaktions-Kern",
        "Mehrstufige Security-Protokolle gegen Datenlecks und Missbrauch",
        "Einführung KI-gestützter Entwicklungs-Workflows und Automatisierung wiederkehrender Prozesse mit Python",
      ],
    },
    {
      id: 3,
      title: "Frontend Developer — LIT-Co (for Plaze, German e-commerce platform)",
      role: "Frontend Developer",
      desc: "Web-Entwicklung für Plaze E-Commerce und WordPress-Ökosystem.",
    },
    {
      id: 4,
      title: "Frontend Developer Intern — LIT-Co",
      role: "Frontend Developer Intern",
      desc: "Frontend-Grundlagen, Komponenten und WordPress-Integration im Team.",
    },
  ],
};
