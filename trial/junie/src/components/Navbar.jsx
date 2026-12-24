import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import useTheme from '../hooks/useTheme.js'

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/#about', label: 'About' },
  { to: '/#stack', label: 'Stack' },
  { to: '/blog', label: 'Blog' },
  { to: '/#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { preference, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" className="display text-3xl tracking-tighter">
          hm<span className="acid">.</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className="text-sm font-medium text-muted transition hover:text-paper">
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/harshit-mehtaa"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-muted transition hover:text-acid"
            >
              GitHub ↗
            </a>
          </li>
          <li>
            <ThemeToggle preference={preference} setTheme={setTheme} />
          </li>
        </ul>

        <button
          className="text-paper md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-line px-6 py-4 md:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm text-muted hover:text-paper"
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-2">
            <ThemeToggle preference={preference} setTheme={setTheme} />
          </li>
        </ul>
      )}
    </header>
  )
}