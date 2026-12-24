import Link from "next/link";
import { getBlogPosts, formatDate } from "@/lib/content";

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">Blog</h1>
      <p className="mb-8 text-zinc-400">
        Technical writing on software engineering, AI pipelines, and open source.
      </p>

      <ul className="divide-y divide-zinc-800 rounded-lg border border-zinc-800">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="block p-5 hover:bg-zinc-900/50"
            >
              <h2 className="mb-1 font-semibold text-zinc-100">
                {post.frontmatter.title}
              </h2>
              <p className="mb-2 text-sm text-zinc-400">{post.frontmatter.summary}</p>
              <p className="text-xs text-zinc-500">{formatDate(post.frontmatter.date)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
