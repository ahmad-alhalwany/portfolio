"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaCommentDots,
  FaEnvelope,
  FaFilePdf,
  FaPaperPlane,
  FaRedoAlt,
  FaTimes,
} from "react-icons/fa";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { RESUME_PATH_DE, RESUME_PATH_EN } from "@/lib/resume";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string };

const COPY = {
  en: {
    launcher: "Ask Ahmad",
    title: "Ask Ahmad",
    subtitle: "AI Portfolio Assistant · EN / DE / AR",
    greeting:
      "Hi! I'm **Ask Ahmad** — ask me anything about Ahmad's projects (like **Barrierefreies Trier**, **Idea-to-Venture**, or **Cosonova**), tech stack, experience, or availability in Germany.",
    placeholder: "Ask about projects, stack, Chancenkarte, CV…",
    thinking: "Thinking…",
    reset: "Reset conversation",
    close: "Close chat",
    cvEn: "CV · EN",
    cvDe: "CV · DE",
    contact: "Contact",
    error: "I'm having trouble responding right now. Please try the [contact form](/#contact) instead.",
    fallback: "Sorry, I couldn't generate a response.",
    quickPrompts: [
      "Why hire Ahmad as a Full-Stack & AI Engineer?",
      "Tell me about Idea-to-Venture & LangGraph",
      "What is Barrierefreies Trier?",
      "Work permit, relocation & German level?",
      "Experience at Al Ankabot & LIT-Co (Plaze)?",
    ],
  },
  de: {
    launcher: "Ask Ahmad",
    title: "Ask Ahmad",
    subtitle: "KI-Portfolio-Assistent · DE / EN / AR",
    greeting:
      "Hallo! Ich bin **Ask Ahmad** — frag mich alles zu Ahmads Projekten (z. B. **Barrierefreies Trier**, **Idea-to-Venture** oder **Cosonova**), seinem Tech-Stack, seiner Berufserfahrung oder seiner Verfügbarkeit in Deutschland.",
    placeholder: "Frage zu Projekten, Stack, Chancenkarte, Lebenslauf…",
    thinking: "Antwort wird erstellt…",
    reset: "Gespräch zurücksetzen",
    close: "Chat schließen",
    cvEn: "CV · EN",
    cvDe: "CV · DE",
    contact: "Kontakt",
    error: "Antwort gerade nicht möglich. Nutze bitte das [Kontaktformular](/#contact).",
    fallback: "Entschuldigung, ich konnte keine Antwort erzeugen.",
    quickPrompts: [
      "Warum Ahmad als Full-Stack & AI Engineer?",
      "Erzähl mir von Idea-to-Venture & LangGraph",
      "Was ist Barrierefreies Trier?",
      "Chancenkarte, Umzug & Deutschkenntnisse?",
      "Erfahrung bei Al Ankabot & LIT-Co (Plaze)?",
    ],
  },
} as const;

/** Safe lightweight inline markdown renderer: [label](url), **bold**, `code`, and bare URLs. */
function renderInline(text: string, keyPrefix: string, onNavigate: () => void): React.ReactNode[] {
  const tokenRegex =
    /(\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|(https?:\/\/[^\s),.;]+))/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3];
      const isExternal = /^https?:\/\//i.test(href);
      const isPdf = /\.pdf($|\?)/i.test(href);

      if (isExternal) {
        parts.push(
          <a
            key={`${keyPrefix}-l-${idx++}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-purple underline decoration-purple/40 underline-offset-2 transition hover:decoration-purple"
          >
            {label}
          </a>
        );
      } else if (isPdf) {
        parts.push(
          <a
            key={`${keyPrefix}-p-${idx++}`}
            href={href}
            download
            className="font-medium text-purple underline decoration-purple/40 underline-offset-2 transition hover:decoration-purple"
          >
            {label}
          </a>
        );
      } else {
        parts.push(
          <Link
            key={`${keyPrefix}-i-${idx++}`}
            href={href}
            onClick={onNavigate}
            className="font-medium text-purple underline decoration-purple/40 underline-offset-2 transition hover:decoration-purple"
          >
            {label}
          </Link>
        );
      }
    } else if (match[4]) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-semibold text-page-fg dark:text-white">
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          className="rounded bg-purple/10 px-1.5 py-0.5 font-mono text-[12px] text-purple"
        >
          {match[5]}
        </code>
      );
    } else if (match[6]) {
      const url = match[6];
      parts.push(
        <a
          key={`${keyPrefix}-u-${idx++}`}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-medium text-purple underline decoration-purple/40 underline-offset-2 transition hover:decoration-purple"
        >
          {url.replace(/^https?:\/\//i, "")}
        </a>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedMessage({ content, onNavigate }: { content: string; onNavigate: () => void }) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = (key: string) => {
    if (bullets.length === 0) return;
    blocks.push(
      <ul key={key} className="my-1.5 space-y-1.5">
        {bullets.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" aria-hidden />
            <span className="min-w-0 flex-1">{renderInline(item, `${key}-${i}`, onNavigate)}</span>
          </li>
        ))}
      </ul>
    );
    bullets = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushBullets(`ul-${idx}`);
      return;
    }
    const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      bullets.push(bulletMatch[1]);
      return;
    }
    flushBullets(`ul-pre-${idx}`);
    blocks.push(
      <p key={`p-${idx}`} className={blocks.length > 0 ? "mt-2" : undefined}>
        {renderInline(line, `p-${idx}`, onNavigate)}
      </p>
    );
  });

  flushBullets("ul-end");
  return <div className="text-[13.5px] leading-relaxed">{blocks}</div>;
}

export function AskAhmadChat() {
  const { locale } = useLocale();
  const copy = COPY[locale === "de" ? "de" : "en"];

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: copy.greeting },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep initial greeting synced with active locale if the user hasn't chatted yet.
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].role === "assistant"
        ? [{ role: "assistant", content: copy.greeting }]
        : prev
    );
  }, [copy.greeting]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, sending]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const resetChat = () => {
    setMessages([{ role: "assistant", content: copy.greeting }]);
    setInput("");
  };

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || sending) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: question }];
    setSending(true);
    setInput("");
    setMessages(nextMessages);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || copy.fallback },
      ]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: copy.error }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Floating launcher pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? copy.close : `${copy.launcher} — ${copy.subtitle}`}
        aria-expanded={open}
        className={cn(
          "btn-press focus-ring group fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2.5 rounded-full border border-purple/40 bg-page-card-solid/95 px-3.5 py-2.5 text-page-fg shadow-[0_12px_36px_-8px_rgba(109,40,217,0.45)] backdrop-blur-xl transition hover:border-purple/70 dark:bg-[#090e24]/95 dark:text-white",
          open ? "h-12 w-12 justify-center p-0" : "h-13 sm:pl-2.5 sm:pr-4"
        )}
      >
        {open ? (
          <FaTimes className="h-4 w-4 text-purple" />
        ) : (
          <>
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-purple to-cyan-500 font-display text-xs font-extrabold text-white shadow-inner">
              AA
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-slate-950 bg-emerald-400" />
              </span>
            </span>
            <span className="hidden text-left sm:block">
              <span className="block font-display text-xs font-bold leading-tight">
                {copy.launcher}
              </span>
              <span className="block font-mono text-[10px] text-page-muted">AI · EN/DE</span>
            </span>
            <FaCommentDots className="h-4 w-4 text-purple sm:hidden" />
          </>
        )}
      </button>

      {/* Dialog panel */}
      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label={copy.title}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-4 z-[90] flex h-[min(76vh,580px)] w-[min(94vw,430px)] flex-col overflow-hidden rounded-3xl border border-page bg-page-card-solid/95 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.55)] backdrop-blur-2xl dark:border-slate-800/90 dark:bg-[#070b1d]/95 sm:right-5"
          >
            {/* Header */}
            <div className="relative border-b border-page bg-gradient-to-r from-violet-600/12 via-purple/8 to-cyan-500/10 px-4 py-3.5 dark:border-slate-800/80">
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-purple to-cyan-500 font-display text-sm font-extrabold text-white shadow-md shadow-purple/25">
                  AA
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-[#070b1d]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold text-page-fg">
                    {copy.title}
                  </p>
                  <p className="truncate font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    {copy.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {messages.length > 1 ? (
                    <button
                      type="button"
                      onClick={resetChat}
                      title={copy.reset}
                      aria-label={copy.reset}
                      className="rounded-lg p-2 text-page-muted transition hover:bg-purple/10 hover:text-page-fg"
                    >
                      <FaRedoAlt className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    title={copy.close}
                    aria-label={copy.close}
                    className="rounded-lg p-2 text-page-muted transition hover:bg-purple/10 hover:text-page-fg"
                  >
                    <FaTimes className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Recruiter quick-access bar */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <a
                  href={RESUME_PATH_EN}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full border border-page bg-page-card-solid/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-page-fg transition hover:border-purple/50 hover:text-purple dark:border-slate-700/80 dark:bg-slate-900/80"
                >
                  <FaFilePdf className="h-2.5 w-2.5 text-purple" />
                  {copy.cvEn}
                </a>
                <a
                  href={RESUME_PATH_DE}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full border border-page bg-page-card-solid/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-page-fg transition hover:border-purple/50 hover:text-purple dark:border-slate-700/80 dark:bg-slate-900/80"
                >
                  <FaFilePdf className="h-2.5 w-2.5 text-cyan-500" />
                  {copy.cvDe}
                </a>
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-page bg-page-card-solid/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-page-fg transition hover:border-purple/50 hover:text-purple dark:border-slate-700/80 dark:bg-slate-900/80"
                >
                  <FaEnvelope className="h-2.5 w-2.5 text-emerald-500" />
                  {copy.contact}
                </Link>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5",
                      m.role === "user"
                        ? "rounded-br-md bg-gradient-to-r from-violet-600 to-indigo-600 text-[13.5px] leading-relaxed text-white shadow-sm"
                        : "rounded-bl-md border border-page bg-page-elevated/70 text-page-fg dark:border-slate-800/90 dark:bg-slate-900/80 dark:text-slate-200"
                    )}
                  >
                    {m.role === "assistant" ? (
                      <FormattedMessage content={m.content} onNavigate={() => setOpen(false)} />
                    ) : (
                      m.content
                    )}
                  </div>
                </div>
              ))}

              {sending ? (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-page bg-page-elevated/70 px-3.5 py-2.5 text-xs text-page-muted dark:border-slate-800/90 dark:bg-slate-900/80">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple" />
                      <span
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple"
                        style={{ animationDelay: "0.15s" }}
                      />
                      <span
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple"
                        style={{ animationDelay: "0.3s" }}
                      />
                    </span>
                    <span className="font-mono text-[11px]">{copy.thinking}</span>
                  </div>
                </div>
              ) : null}

              {messages.length <= 1 && !sending ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {copy.quickPrompts.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q)}
                      className="rounded-xl border border-page bg-page-card-solid px-3 py-1.5 text-left text-[11.5px] font-medium text-page-muted transition hover:border-purple/50 hover:bg-purple/5 hover:text-page-fg dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-page bg-page-card-solid/80 p-3 dark:border-slate-800/80 dark:bg-slate-950/60"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={copy.placeholder}
                className="flex-1 rounded-xl border border-page bg-page-elevated/60 px-3.5 py-2.5 text-sm text-page-fg placeholder:text-page-muted focus:border-purple/60 focus:outline-none focus:ring-2 focus:ring-purple/25 dark:border-slate-800 dark:bg-slate-900/90 dark:text-white"
                disabled={sending}
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send"
                className="btn-press focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-purple/25 transition hover:brightness-110 disabled:opacity-40"
              >
                <FaPaperPlane className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
