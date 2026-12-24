const skills = [
  { group: "Languages", items: ["Python", "Java", "TypeScript", "Go (learning)", "SQL"] },
  { group: "Backend & infra", items: ["Express", "Prisma", "PostgreSQL", "Docker", "Nginx", "CI/CD", "Kubernetes (learning)"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { group: "AI engineering", items: ["Agentic pipelines (multi-agent orchestration)", "Tier-based model routing", "Sub-agent design", "AI-assisted visualization"] },
  { group: "Practices", items: ["Test-driven development (100% backend coverage)", "Code review discipline", "Open-source contribution"] },
];

const experience = [
  {
    role: "Senior Systems Software Engineer",
    org: "NVIDIA",
    period: "Present",
    note: "Systems-level software engineering; open-source enthusiast outside work.",
  },
];

const openSource = [
  { name: "helm-dashboard", org: "komodorio", note: "Contributions to the Helm dashboard for Kubernetes." },
  { name: "copybara", org: "google", note: "Contributions to Google's source-transformation tool." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-zinc-50">About</h1>

      <section className="mb-10">
        <p className="text-zinc-300">
          I&apos;m Harshit Mehta, a Senior Systems Software Engineer at NVIDIA with a
          Python and Java background, currently deepening my skills in Kubernetes
          and Go. I care about software that is production-grade: tested, reviewed,
          containerized, and continuously integrated — and I&apos;m actively building
          expertise in AI-engineered workflows, where agents plan, implement, and
          review code under human approval.
        </p>
        <p className="mt-4 text-zinc-300">
          Outside core engineering I contribute to open source (Helm Dashboard,
          Copybara) and work on AI-powered immersive visualization — turning
          renovation plans into walkthrough experiences clients can actually see.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">Experience</h2>
        <ul className="space-y-4">
          {experience.map((e) => (
            <li key={e.org + e.role} className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="font-medium text-zinc-100">{e.role}</p>
              <p className="text-sm text-zinc-400">
                {e.org} · {e.period}
              </p>
              <p className="mt-1 text-sm text-zinc-500">{e.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">Open source</h2>
        <ul className="space-y-3">
          {openSource.map((o) => (
            <li key={o.name} className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="font-medium text-zinc-100">
                {o.org}/{o.name}
              </p>
              <p className="text-sm text-zinc-400">{o.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">Skills</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="mb-2 font-medium text-zinc-100">{s.group}</p>
              <div className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span key={i} className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">Links</h2>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://github.com/harshit-mehtaa"
            className="rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/harshit-mehtaa"
            className="rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
          >
            LinkedIn ↗
          </a>
          <a
            href="/contact"
            className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-300"
          >
            Contact me
          </a>
        </div>
      </section>
    </div>
  );
}
