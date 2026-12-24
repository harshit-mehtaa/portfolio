import { Link } from 'react-router-dom'
import { posts } from '../data/posts.js'

export default function Blog() {
  return (
    <section className="py-20">
      <p className="kicker">
        <span className="num">05</span> / Writing
      </p>
      <h1 className="display mt-8 text-[clamp(38px,5vw,72px)]">
        Notes<span className="acid">.</span>
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        On AI, engineering, and things I'm learning along the way.
      </p>

      <div className="mt-12">
        {posts.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="group grid gap-4 border-t border-line py-8 transition md:grid-cols-[140px_1fr_auto] md:items-baseline"
          >
            <time className="fig">{post.date}</time>
            <div>
              <h2 className="display text-2xl transition group-hover:text-acid md:text-3xl">
                {post.title}
              </h2>
              <p className="mt-2 max-w-[40em] text-muted">{post.excerpt}</p>
            </div>
            <span className="fig transition group-hover:text-acid">Read →</span>
          </Link>
        ))}
        <div className="border-t border-line" />
      </div>
    </section>
  )
}