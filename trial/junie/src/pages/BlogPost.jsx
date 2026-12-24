import { Link, useParams, Navigate } from 'react-router-dom'
import { posts } from '../data/posts.js'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  if (!post) return <Navigate to="/blog" replace />

  return (
    <article className="mx-auto max-w-3xl py-20">
      <Link to="/blog" className="fig transition hover:text-acid">
        ← Back to notes
      </Link>
      <p className="fig mt-8">{post.date}</p>
      <h1 className="display mt-3 text-[clamp(32px,4.5vw,56px)]">
        {post.title}
        <span className="acid">.</span>
      </h1>
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  )
}