export default function About() {
  return (
    <section id="about" className="rule py-20">
      <p className="kicker">
        <span className="num">02</span> / About me
      </p>
      <h2 className="display mt-8 max-w-[16em] text-[clamp(34px,4vw,56px)]">
        From models to interfaces<span className="acid">.</span>
      </h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <p className="max-w-[34em] text-lg leading-relaxed text-muted">
          I work across the stack — training and evaluating models on one end,
          shipping the dashboards and APIs people use on the other. I care about
          the unglamorous middle: data quality, honest evaluation, and
          interfaces that make AI output verifiable instead of magical.
        </p>
        <div className="max-w-[34em] space-y-4 text-lg leading-relaxed text-muted">
          <p>
            One question I keep coming back to: how do you answer something
            like "where did my money go this month?" in plain language — with
            a way to check every answer against the original data?
          </p>
          <p>
            Currently exploring LLM applications, retrieval-augmented
            generation, and practical MLOps. I like building end-to-end and
            shipping fast.
          </p>
        </div>
      </div>
    </section>
  )
}

const stack = [
  { label: 'Core', items: ['Python', 'SQL', 'JavaScript', 'TypeScript'] },
  { label: 'AI / ML', items: ['PyTorch', 'scikit-learn', 'Transformers', 'RAG', 'LangChain'] },
  { label: 'Web', items: ['React', 'Node.js', 'FastAPI', 'Tailwind CSS'] },
  { label: 'Ops', items: ['Docker', 'AWS', 'Git', 'Linux'] },
]

export function Stack() {
  return (
    <section id="stack" className="rule py-20">
      <p className="kicker">
        <span className="num">03</span> / Stack
      </p>
      <div className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
        {stack.map((group) => (
          <div key={group.label}>
            <h3 className="fig mb-4">{group.label}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}