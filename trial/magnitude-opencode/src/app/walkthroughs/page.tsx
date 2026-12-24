import Link from "next/link";
import { getWalkthroughs, formatDate } from "@/lib/content";

export default function WalkthroughsPage() {
  const entries = getWalkthroughs();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="mb-2 text-sm font-medium text-pillar-visualization">
        Immersive Visualization
      </p>
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">
        Walkthroughs
      </h1>
      <p className="mb-8 max-w-2xl text-zinc-400">
        AI-powered immersive visualization for clients: walkthrough videos and
        4K raytraced renders of spaces under renovation — so homeowners can
        experience the finished house before a single wall changes.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {entries.map((e) => {
          const fm = e.frontmatter as { videoUrl?: string; cover?: string };
          return (
            <Link
              key={e.slug}
              href={`/walkthroughs/${e.slug}`}
              className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-pillar-visualization/50"
            >
              <div className="aspect-video w-full bg-zinc-800">
                {fm.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={fm.cover}
                    alt={e.frontmatter.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                    Cover render coming soon
                  </div>
                )}
              </div>
              <div className="p-5">
                <h2 className="mb-1 font-semibold text-zinc-100">
                  {e.frontmatter.title}
                </h2>
                <p className="text-sm text-zinc-400">{e.frontmatter.summary}</p>
                <p className="mt-3 text-xs text-zinc-500">
                  {formatDate(e.frontmatter.date)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
