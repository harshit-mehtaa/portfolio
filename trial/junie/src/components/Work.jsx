import ExpenseMockup from './ExpenseMockup.jsx'
import Renovation from './Renovation.jsx'

export default function Work() {
  return (
    <section id="work" className="rule py-20">
      <p className="kicker">
        <span className="num">01</span> / Featured work
      </p>

      <article className="mt-10 grid items-center gap-12 md:grid-cols-[53%_47%]">
        <div className="md:pr-[8%]">
          <h2 className="display text-[clamp(34px,4vw,56px)]">
            Expense Tracker<span className="acid">.</span>
          </h2>
          <p className="mt-5 max-w-[30em] text-lg leading-relaxed text-muted">
            A self-hosted dashboard for tracking personal spending. Log
            transactions, group them into categories, and watch a monthly
            budget against reality — built end-to-end as a practice ground for
            clean architecture.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['React', 'Node.js', 'JavaScript', 'REST API'].map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>

          <details className="walk mt-8">
            <summary>Why I built it</summary>
            <p className="mt-3 text-muted">
              Tracking money is boring until it isn't — the interesting part is
              the data model: separating transfers from spending, handling
              partial months, and keeping categories honest when the same
              merchant shows up three ways.
            </p>
          </details>
          <details className="walk">
            <summary>What it taught me</summary>
            <p className="mt-3 text-muted">
              State management at scale, form validation edge cases, and why
              sample data with realistic texture beats lorem ipsum every time.
            </p>
          </details>
          <details className="walk">
            <summary>What's next</summary>
            <p className="mt-3 text-muted">
              An AI layer: "Where did my money go this month?" answered in
              plain language, with every figure traceable back to the original
              transactions.
            </p>
          </details>

          <a
            href="https://github.com/harshit-mehtaa/expense-tracker"
            target="_blank"
            rel="noreferrer"
            className="btn mt-8"
          >
            View source on GitHub ↗
          </a>
        </div>
        <ExpenseMockup />
      </article>

      <Renovation />
    </section>
  )
}