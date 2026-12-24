import Link from "next/link";
import { getBlogPosts, getProjects, formatDate } from "@/lib/content";

const pillars = [
  {
    href: "/projects",
    title: "Software Engineering",
    color: "text-pillar-engineering",
    border: "hover:border-pillar-engineering/50",
    blurb:
      "Production-grade applications with real architecture, testing and CI — plus open-source contributions to Kubernetes and tooling ecosystems.",
  },
  {
    href: "/ai",
    title: "AI Expertise",
    color: "text-pillar-ai",
    border: "hover:border-pillar-ai/50",
    blurb:
      "Agentic development pipelines, LLM-powered tooling, and AI-assisted visualization — building software *with* AI agents, day to day.",
  },
  {
    href: "/walkthroughs",
    title: "Immersive Visualization",
    color: "text-pillar-visualization",
    border: "hover:border-pillar-visualization/50",
    blurb:
      "AI-generated walkthroughs and 4K raytraced renders that let clients walk through their home before it exists.",
  },
];

export default function Home() {
  const projects = getProjects().slice(0, 3);
  const posts = getBlogPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <section className="mb-16">
        <p className="mb-2 text-sm font-medium text-pillar-ai">
          Senior Systems Software Engineer · Open-source enthusiast
        </p>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
          I build production software, engineer AI pipelines, and visualize
          spaces before they exist.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">
          I&apos;m Harshit Mehta. Three pillars of my work live on this site:
          reliable software engineering, hands-on AI expertise, and immersive
          architectural visualization for clients.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/projects"
            className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-300"
          >
            View my work
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-500"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section className="mb-16 grid gap-4 sm:grid-cols-3">
        {pillars.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className={`rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 transition-colors ${p.border}`}
          >
            <h2 className={`mb-2 font-semibold ${p.color}`}>{p.title}</h2>
            <p className="text-sm text-zinc-400">{p.blurb}</p>
          </Link>
        ))}
      </section>

      <section className="mb-16">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-100">Case studies</h2>
          <Link href="/projects" className="text-sm text-zinc-400 hover:text-zinc-100">
            All projects →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-600"
            >
              <h3 className="mb-1 font-semibold text-zinc-100">
                {p.frontmatter.title}
              </h3>
              <p className="text-sm text-zinc-400">{p.frontmatter.summary}</p>
              <p className="mt-3 text-xs text-zinc-500">
                {formatDate(p.frontmatter.date)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-100">Latest writing</h2>
          <Link href="/blog" className="text-sm text-zinc-400 hover:text-zinc-100">
            All posts →
          </Link>
        </div>
        <ul className="divide-y divide-zinc-800 rounded-lg border border-zinc-800">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="flex items-center justify-between gap-4 p-4 hover:bg-zinc-900/50"
              >
                <span className="font-medium text-zinc-100">
                  {post.frontmatter.title}
                </span>
                <span className="shrink-0 text-xs text-zinc-500">
                  {formatDate(post.frontmatter.date)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
