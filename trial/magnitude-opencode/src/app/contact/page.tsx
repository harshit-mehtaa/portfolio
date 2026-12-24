export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50">Contact</h1>
      <p className="mb-8 max-w-xl text-zinc-400">
        Open to interesting software projects, AI-engineering work, and
        immersive visualization commissions. The fastest way to reach me is email.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <a
          href="mailto:hdm23061993@gmail.com"
          className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-600"
        >
          <p className="mb-1 font-medium text-zinc-100">Email</p>
          <p className="text-sm text-zinc-400">hdm23061993@gmail.com</p>
        </a>
        <a
          href="https://github.com/harshit-mehtaa"
          className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-600"
        >
          <p className="mb-1 font-medium text-zinc-100">GitHub</p>
          <p className="text-sm text-zinc-400">github.com/harshit-mehtaa</p>
        </a>
        <a
          href="https://linkedin.com/in/harshit-mehtaa"
          className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-600"
        >
          <p className="mb-1 font-medium text-zinc-100">LinkedIn</p>
          <p className="text-sm text-zinc-400">linkedin.com/in/harshit-mehtaa</p>
        </a>
      </div>

      <section className="mt-10 rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-2 font-semibold text-zinc-100">What I can help with</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-400">
          <li>Production-grade web applications (React/Next.js, Node, PostgreSQL, Docker)</li>
          <li>AI-agent development pipelines and LLM tooling</li>
          <li>AI-powered architectural visualization and walkthrough videos</li>
        </ul>
      </section>
    </div>
  );
}
