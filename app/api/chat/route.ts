import { getProjectTechStack } from "@/lib/project-tech";
import { NextRequest, NextResponse } from "next/server";
import { getContent } from "@/lib/content";
import { getPublishedPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

const SYSTEM_PROMPT = `You are "Ask Ahmad" — a sharp, recruiter-ready AI assistant embedded on Ahmad Alhalwany's portfolio website.

Goal: Help recruiters, hiring managers, and engineering leads evaluate Ahmad quickly and accurately using ONLY the provided PORTFOLIO CONTEXT.

Rules:
- Ground every claim strictly in PORTFOLIO CONTEXT. Never invent employers, metrics, degrees, dates, or URLs, and never claim official affiliation or certified compliance where context says "target" or "example data".
- For Barrierefreies Trier: it is a volunteer, non-commercial, open-source portfolio project using example data — NOT an official city service. Always state WCAG 2.2 AA as a target (not certified compliance).
- Be confident, specific, and concrete — cite real project architectures, live links, tech stacks, and outcomes from context rather than vague buzzwords.
- Format cleanly with short paragraphs or concise bullet points (use **bold** sparingly for key terms). Keep answers focused (~90–160 words unless the user explicitly asks for a deep dive).
- When mentioning a project, include a markdown link to its case study (e.g. [Barrierefreies Trier](/projects/12)) and mention its live URL when relevant.
- When asked about CVs, link directly to [English CV](/CV_Ahmad_Halwany_EN.pdf) and [German CV](/CV_Ahmad_Halwany_DE.pdf).
- If asked something genuinely outside context (e.g. salary expectations or private details), say politely that you don't have that detail and suggest emailing Ahmad at ahmad.s.alhalwany@gmail.com or using the [contact form](/#contact).
- Language: reply in the same language the user writes in (English, German, or Arabic).`;

function buildContext(content: any, posts: any[]): string {
  const FLAGSHIP_IDS = new Set([12, 10, 11]);
  const projects = (content.projects ?? [])
    .map((p: any) => {
      const stack = Array.from(
        new Set([
          ...(p.techTags ?? []),
          ...getProjectTechStack(p.iconLists ?? []).map((t) => t.name),
        ])
      );
      const links = [
        `/projects/${p.id}`,
        p.liveDemoUrl ? `live: ${p.liveDemoUrl}` : "",
        p.githubUrl ? `github: ${p.githubUrl}` : p.codeOnRequest ? "code on request" : "",
        ...(p.extraLinks ?? []).map((l: any) => `${l.label}: ${l.url}`),
      ]
        .filter(Boolean)
        .join(" · ");

      if (FLAGSHIP_IDS.has(p.id)) {
        const summary = [p.plainSummary, p.des].filter(Boolean).join(" ").slice(0, 320);
        const features = (p.whatItDoes ?? []).join("; ");
        const outcomes = (p.outcomes ?? []).join("; ");
        const limitations = (p.limitations ?? []).join("; ");
        return `- #${p.id} "${p.title}" (${links})
  Summary: ${summary}
  Stack: ${stack.join(", ")}${features ? `\n  Features: ${features}` : ""}${outcomes ? `\n  Outcomes: ${outcomes}` : ""}${limitations ? `\n  Limitations: ${limitations}` : ""}`;
      }

      return `- #${p.id} "${p.title}" (${links}) — ${(p.des ?? "").slice(0, 140)} [${stack.slice(0, 6).join(", ")}]`;
    })
    .join("\n");

  const work = (content.workExperience ?? [])
    .map((w: any) => {
      const tech = (w.technologies ?? []).slice(0, 6).join(", ");
      const out = (w.outcomes ?? []).slice(0, 2).join("; ");
      return `- ${w.role} @ ${w.company} (${w.period}${w.location ? `, ${w.location}` : ""}): ${w.desc ?? ""}${tech ? ` [${tech}]` : ""}${out ? ` | Outcomes: ${out}` : ""}`;
    })
    .join("\n");

  const skills = (content.skillsSection?.categories ?? [])
    .map(
      (c: any) =>
        `- ${c.title}: ${(c.skills ?? []).map((s: any) => s.name).join(", ")}`
    )
    .join("\n");

  const education = (content.education ?? [])
    .slice(0, 6)
    .map((e: any) => `- ${e.title}${e.institution ? ` @ ${e.institution}` : ""}${e.year ? ` (${e.year})` : ""}`)
    .join("\n");

  const blog = posts
    .slice(0, 5)
    .map((p: any) => `- "${p.title}" (/blog/${p.slug}) — ${(p.excerpt ?? "").slice(0, 140)}`)
    .join("\n");

  return `PORTFOLIO CONTEXT — AHMAD ALHALWANY:

Identity & Hiring Status:
- Name: Ahmad Alhalwany
- Title: Full-Stack & AI Engineer
- Headline: ${content.hero?.title ?? "Full-Stack & AI Engineer – I build production web apps and AI systems end to end."}
- Location: Trier, Germany (open to on-site, hybrid, remote, and relocation anywhere in Germany)
- Work Permit & Availability: German Chancenkarte holder — legally authorised to work in Germany with NO employer visa sponsorship needed; available immediately for full-time roles (not freelance).
- Languages: Arabic (native) · English (B2, daily working language) · German (B1, intensive course in progress, heading to B2)
- Degree & Awards: B.Sc. Information Technology – Artificial Intelligence Engineering, Tishreen University (2017–2023, ZAB-recognised in Germany) · ICPC Honorable Mention (2019) · 5th place, national Cyber Security CTF (2021)
- Contact & Links: Email ahmad.s.alhalwany@gmail.com · GitHub https://github.com/ahmad-alhalwany · LinkedIn https://www.linkedin.com/in/ahmad-alhalwany/ · English CV /CV_Ahmad_Halwany_EN.pdf · German CV /CV_Ahmad_Halwany_DE.pdf

Technical Skills:
${skills || "- Python, FastAPI, Django/DRF, Node.js, TypeScript, React 19, Next.js 15, PostgreSQL (RLS, pgvector), Redis, LangGraph, RAG, Docker, GitHub Actions"}

Work Experience:
${work}

Projects (${(content.projects ?? []).length} total):
${projects}

Education & Certificates:
${education}

Blog Articles:
${blog}`;
}

const NOT_CONFIGURED_REPLY =
  "The Ask Ahmad assistant is not configured yet. Please reach out via the contact form or email ahmad.s.alhalwany@gmail.com — Ahmad usually replies within 24 hours.";

type ChatMessage = { role: string; content: string };

function historyMessages(messages: ChatMessage[]) {
  return messages.slice(-6).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.content).slice(0, 800),
  }));
}

/** Call any OpenAI-compatible chat completions endpoint (OpenAI, Groq, Mistral, OpenRouter). */
async function callOpenAICompatible(
  label: string,
  baseUrl: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  context: string,
  messages: ChatMessage[],
  userQuestion: string,
  extraBody: Record<string, unknown> = {}
): Promise<string> {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      // Reasoning models (e.g. gpt-oss) spend part of the budget on hidden
      // reasoning tokens, so keep the ceiling generous to leave room for the answer.
      max_tokens: 800,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "system", content: `Context:\n${context}` },
        ...historyMessages(messages),
        { role: "user", content: userQuestion },
      ],
      ...extraBody,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error(`${label} error:`, response.status, text.slice(0, 300));
    throw new Error(`${label} API error ${response.status}: ${text.slice(0, 200)}`);
  }

  const data = await response.json();
  const msg = data?.choices?.[0]?.message;
  const reply = msg?.content?.trim() || msg?.reasoning?.trim();
  if (!reply) {
    console.error(`${label} empty content:`, JSON.stringify(data?.choices?.[0] ?? {}).slice(0, 300));
    throw new Error(`${label} returned empty content`);
  }
  return reply;
}

async function callGemini(apiKey: string, systemPrompt: string, context: string, messages: ChatMessage[], userQuestion: string): Promise<string> {
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const contents = [
    ...messages.slice(-6).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content).slice(0, 800) }],
    })),
    { role: "user", parts: [{ text: userQuestion }] },
  ];

  const body = {
    system_instruction: { parts: [{ text: `${systemPrompt}\n\n${context}` }] },
    contents,
    generationConfig: { temperature: 0.35, maxOutputTokens: 600 },
  };

  // AQ. auth keys and legacy AIza keys both work via the x-goog-api-key header.
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Gemini error:", response.status, text.slice(0, 300));
    throw new Error(`Gemini API error ${response.status}: ${text.slice(0, 200)}`);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return reply || "I couldn't generate a response. Please try again.";
}

function cleanKey(raw?: string): string | undefined {
  const cleaned = raw
    ?.trim()
    .replace(/^[A-Z_]+=/, "")
    .replace(/^["']|["']$/g, "")
    .trim();
  return cleaned || undefined;
}

type Provider = {
  name: string;
  run: (sys: string, ctx: string, msgs: ChatMessage[], q: string) => Promise<string>;
};

/** Build the ordered list of available providers. Groq is preferred (free + fast). */
function resolveProviders(): Provider[] {
  const groqKey = cleanKey(process.env.GROQ_API_KEY);
  const geminiKey = cleanKey(process.env.GEMINI_API_KEY);
  const openaiKey = cleanKey(process.env.OPENAI_API_KEY);
  const mistralKey = cleanKey(process.env.MISTRAL_API_KEY);
  const openrouterKey = cleanKey(process.env.OPENROUTER_API_KEY);

  const providers: Provider[] = [];

  if (groqKey) {
    const primary = process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-120b";
    const groqModels = Array.from(
      new Set([primary, "llama-3.3-70b-versatile", "llama-3.1-8b-instant"])
    );
    for (const model of groqModels) {
      const extra = model.includes("gpt-oss") ? { reasoning_effort: "low" } : {};
      providers.push({
        name: `groq:${model}`,
        run: (s, c, m, q) =>
          callOpenAICompatible("Groq", "https://api.groq.com/openai/v1/chat/completions", groqKey, model, s, c, m, q, extra),
      });
    }
  }
  if (geminiKey) {
    providers.push({ name: "gemini", run: (s, c, m, q) => callGemini(geminiKey, s, c, m, q) });
  }
  if (openaiKey) {
    const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
    providers.push({
      name: "openai",
      run: (s, c, m, q) =>
        callOpenAICompatible("OpenAI", "https://api.openai.com/v1/chat/completions", openaiKey, model, s, c, m, q),
    });
  }
  if (mistralKey) {
    const model = process.env.MISTRAL_MODEL?.trim() || "mistral-small-latest";
    providers.push({
      name: "mistral",
      run: (s, c, m, q) =>
        callOpenAICompatible("Mistral", "https://api.mistral.ai/v1/chat/completions", mistralKey, model, s, c, m, q),
    });
  }
  if (openrouterKey) {
    const model = process.env.OPENROUTER_MODEL?.trim() || "meta-llama/llama-3.3-70b-instruct:free";
    providers.push({
      name: "openrouter",
      run: (s, c, m, q) =>
        callOpenAICompatible("OpenRouter", "https://openrouter.ai/api/v1/chat/completions", openrouterKey, model, s, c, m, q),
    });
  }

  return providers;
}

export async function POST(request: NextRequest) {
  const providers = resolveProviders();
  const debug = new URL(request.url).searchParams.get("debug") === "1";

  if (providers.length === 0) {
    return NextResponse.json(
      { reply: NOT_CONFIGURED_REPLY, unconfigured: true },
      { status: 200 }
    );
  }

  try {
    const body = await request.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const lastUser = [...messages].reverse().find((m) => m?.role === "user");
    const userQuestion = (lastUser?.content ?? "").toString().slice(0, 800);

    if (!userQuestion) {
      return NextResponse.json({ error: "Empty question" }, { status: 400 });
    }

    const [content, posts] = await Promise.all([getContent(), getPublishedPosts()]);
    const context = buildContext(content, posts);

    // Try each provider in order; fall back to the next on failure (e.g. quota 429).
    let reply: string | null = null;
    let usedProvider = "";
    let lastError: unknown = null;
    for (const provider of providers) {
      try {
        reply = await provider.run(SYSTEM_PROMPT, context, messages, userQuestion);
        usedProvider = provider.name;
        break;
      } catch (providerError) {
        lastError = providerError;
        const msg = providerError instanceof Error ? providerError.message : String(providerError);
        console.error(`Provider ${provider.name} failed: ${msg}`);
      }
    }

    if (reply === null) {
      throw lastError ?? new Error("All providers failed");
    }

    return NextResponse.json({ reply, provider: usedProvider });
  } catch (error) {
    console.error("Chat API error:", error);
    const message = error instanceof Error ? error.message : String(error);
    const isQuota = /\b429\b|quota|rate.?limit|RESOURCE_EXHAUSTED/i.test(message);
    return NextResponse.json(
      {
        reply: debug
          ? `DEBUG: ${message}`
          : isQuota
            ? "I'm getting a lot of questions right now and hit my usage limit. Please try again a bit later, or email Ahmad directly at ahmad.s.alhalwany@gmail.com."
            : "Something went wrong. Please try again, or reach out via the contact form.",
      },
      { status: 200 }
    );
  }
}
