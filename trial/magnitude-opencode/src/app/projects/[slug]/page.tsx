import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProjects, getProject, formatDate } from "@/lib/content";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const entry = getProject(slug);
  return { title: entry?.frontmatter.title ?? "Project" };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const entry = getProject(slug);
  if (!entry) notFound();

  const fm = entry.frontmatter as { repo?: string; stack?: string[] };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8">
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">
          {entry.frontmatter.title}
        </h1>
        <p className="mb-4 text-zinc-400">{entry.frontmatter.summary}</p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-zinc-500">{formatDate(entry.frontmatter.date)}</span>
          {fm.repo && (
            <a
              href={fm.repo}
              className="rounded border border-zinc-700 px-2 py-0.5 text-zinc-200 hover:border-zinc-500"
            >
              Repository ↗
            </a>
          )}
        </div>
        {fm.stack && (
          <div className="mt-3 flex flex-wrap gap-2">
            {fm.stack.map((s) => (
              <span
                key={s}
                className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </header>
      <div className="prose prose-invert max-w-none">
        <MDXRemote source={entry.content} />
      </div>
    </article>
  );
}
