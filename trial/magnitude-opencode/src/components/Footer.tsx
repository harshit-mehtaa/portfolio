import Link from "next/link";

const CURRENT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-zinc-500 sm:flex-row">
        <p>© {CURRENT_YEAR} Harshit Mehta</p>
        <div className="flex gap-4">
          <a href="https://github.com/harshit-mehtaa" className="hover:text-zinc-300">
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/harshit-mehtaa"
            className="hover:text-zinc-300"
          >
            LinkedIn
          </a>
          <a href="mailto:hdm23061993@gmail.com" className="hover:text-zinc-300">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
