const rows = [
  { label: 'Housing', value: '₹20,000', pct: 40 },
  { label: 'Groceries', value: '₹8,500', pct: 17 },
  { label: 'Transport', value: '₹4,000', pct: 8 },
  { label: 'AI tools & courses', value: '₹2,400', pct: 5 },
]

export default function ExpenseMockup() {
  return (
    <figure>
      <div className="rounded-2xl border border-line bg-panel p-7">
        <div className="flex items-baseline justify-between">
          <span className="fig">December budget</span>
          <span className="fig acid">65% used</span>
        </div>
        <p className="mt-4 text-4xl font-bold tracking-tight">
          ₹32,500
          <span className="ml-2 text-sm font-normal text-muted">of ₹50,000</span>
        </p>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-acid" style={{ width: '65%' }} />
        </div>
        <ul className="mt-5">
          {rows.map((r) => (
            <li
              key={r.label}
              className="flex items-center justify-between border-t border-line py-3 text-sm"
            >
              <span className="text-muted">{r.label}</span>
              <span className="font-mono">{r.value}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3">Fig. 02 / Monthly view · sample data</figcaption>
    </figure>
  )
}