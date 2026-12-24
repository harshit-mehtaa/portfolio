import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getWalkthroughs, getWalkthrough, formatDate } from "@/lib/content";
import VideoEmbed from "@/components/VideoEmbed";

export function generateStaticParams() {
  return getWalkthroughs().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(
  props: PageProps<"/walkthroughs/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const entry = getWalkthrough(slug);
  return { title: entry?.frontmatter.title ?? "Walkthrough" };
}

export default async function WalkthroughPage(
  props: PageProps<"/walkthroughs/[slug]">
) {
  const { slug } = await props.params;
  const entry = getWalkthrough(slug);
  if (!entry) notFound();

  const fm = entry.frontmatter as { videoUrl?: string };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium text-pillar-visualization">
          Immersive Visualization
        </p>
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">
          {entry.frontmatter.title}
        </h1>
        <p className="mb-4 text-zinc-400">{entry.frontmatter.summary}</p>
        <p className="text-sm text-zinc-500">{formatDate(entry.frontmatter.date)}</p>
      </header>

      <div className="mb-8">
        <VideoEmbed url={fm.videoUrl} title={entry.frontmatter.title} />
      </div>

      <div className="prose prose-invert max-w-none">
        <MDXRemote source={entry.content} />
      </div>
    </article>
  );
}
