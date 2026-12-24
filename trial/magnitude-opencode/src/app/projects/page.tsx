import Link from "next/link";
import { unstable_cache } from "next/cache";
import { getProjects, formatDate } from "@/lib/content";

type GitHubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
};

const getRepos = unstable_cache(
  async (): Promise<GitHubRepo[]> => {
    try {
      const res = await fetch(
        "https://api.github.com/users/harshit-mehtaa/repos?per_page=100&sort=pushed",
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!res.ok) return [];
      const data: GitHubRepo[] = await res.json();
      return data
        .filter((r) => !r.fork)
        .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
    } catch {
      return [];
    }
  },
  ["github-repos"],
  { revalidate: 3600 }
);

export default async function ProjectsPage() {
  const projects = getProjects();
  const repos = await getRepos();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">
        Projects
      </h1>
      <p className="mb-8 max-w-2xl text-zinc-400">
        Case studies of production-grade software I&apos;ve built — architecture,
        testing, deployment, and the decisions behind them.
      </p>

      <div className="mb-12 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6 hover:border-pillar-engineering/50"
          >
            <h2 className="mb-2 font-semibold text-zinc-100">
              {p.frontmatter.title}
            </h2>
            <p className="mb-3 text-sm text-zinc-400">{p.frontmatter.summary}</p>
            <p className="text-xs text-zinc-500">{formatDate(p.frontmatter.date)}</p>
          </Link>
        ))}
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">Open source on GitHub</h2>
        {repos.length === 0 ? (
          <p className="text-sm text-zinc-500">
            Repository feed unavailable — see{" "}
            <a
              href="https://github.com/harshit-mehtaa?tab=repositories"
              className="text-zinc-300 underline"
            >
              all repositories on GitHub
            </a>
            .
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {repos.map((r) => (
              <li key={r.name}>
                <a
                  href={r.html_url}
                  className="block rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 hover:border-zinc-600"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-medium text-zinc-100">{r.name}</span>
                    {r.language && (
                      <span className="text-xs text-zinc-500">{r.language}</span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-400">
                    {r.description ?? "No description"}
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">
                    ★ {r.stargazers_count} · pushed{" "}
                    {new Date(r.pushed_at).toLocaleDateString("en-IN", { timeZone: "UTC" })}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
