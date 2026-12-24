import Link from "next/link";
import { getAiEntries, formatDate } from "@/lib/content";

export default function AiPage() {
  const entries = getAiEntries();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="mb-2 text-sm font-medium text-pillar-ai">AI Expertise</p>
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">AI</h1>
      <p className="mb-8 max-w-2xl text-zinc-400">
        I don&apos;t just use AI tools — I engineer with them. Agentic
        development pipelines, LLM-powered projects, and AI-driven visualization,
        documented as real case studies.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {entries.map((e) => (
          <Link
            key={e.slug}
            href={`/ai/${e.slug}`}
            className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6 hover:border-pillar-ai/50"
          >
            <h2 className="mb-2 font-semibold text-zinc-100">
              {e.frontmatter.title}
            </h2>
            <p className="mb-3 text-sm text-zinc-400">{e.frontmatter.summary}</p>
            <p className="text-xs text-zinc-500">{formatDate(e.frontmatter.date)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
