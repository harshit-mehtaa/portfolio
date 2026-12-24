const options = [
  { value: 'system', label: 'Auto', title: 'Follow system theme' },
  { value: 'light', label: 'Light', title: 'Light theme' },
  { value: 'dark', label: 'Dark', title: 'Dark theme' },
]

export default function ThemeToggle({ preference, setTheme }) {
  return (
    <div
      className="flex items-center gap-1 rounded-full border border-line p-1"
      role="group"
      aria-label="Theme"
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setTheme(opt.value)}
          title={opt.title}
          aria-pressed={preference === opt.value}
          className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition ${
            preference === opt.value
              ? 'bg-acid text-ink'
              : 'text-muted hover:text-paper'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}