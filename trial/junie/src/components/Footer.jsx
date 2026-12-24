export default function Footer() {
  return (
    <footer className="rule flex items-center justify-between px-6 py-8 max-w-6xl mx-auto">
      <p className="text-sm text-muted">© {new Date().getFullYear()} Harshit Mehta</p>
      <a href="#top" className="text-sm font-medium text-muted transition hover:text-acid">
        Back to top ↑
      </a>
    </footer>
  )
}