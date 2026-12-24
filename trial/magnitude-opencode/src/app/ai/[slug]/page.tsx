import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAiEntries, getAiEntry, formatDate } from "@/lib/content";

export function generateStaticParams() {
  return getAiEntries().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(
  props: PageProps<"/ai/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const entry = getAiEntry(slug);
  return { title: entry?.frontmatter.title ?? "AI" };
}

export default async function AiPage(props: PageProps<"/ai/[slug]">) {
  const { slug } = await props.params;
  const entry = getAiEntry(slug);
  if (!entry) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium text-pillar-ai">AI Expertise</p>
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">
          {entry.frontmatter.title}
        </h1>
        <p className="mb-4 text-zinc-400">{entry.frontmatter.summary}</p>
        <p className="text-sm text-zinc-500">{formatDate(entry.frontmatter.date)}</p>
      </header>
      <div className="prose prose-invert max-w-none">
        <MDXRemote source={entry.content} />
      </div>
    </article>
  );
}
