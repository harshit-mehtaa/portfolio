export default function Contact() {
  return (
    <section id="contact" className="rule py-24">
      <p className="kicker">
        <span className="num">04</span> / Contact
      </p>
      <h2 className="display mt-8 max-w-[14em] text-[clamp(38px,5vw,72px)]">
        Let's build something<span className="acid">.</span>
      </h2>
      <p className="mt-6 max-w-[30em] text-lg leading-relaxed text-muted">
        Whether it's a project, a question about AI, or just a hello — my inbox
        is open.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a href="mailto:harshit.mehta@example.com" className="btn btn-solid">
          Say hello
        </a>
        <a
          href="https://github.com/harshit-mehtaa"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          GitHub ↗
        </a>
      </div>
      <p className="fig mt-8">harshit.mehta@example.com</p>
    </section>
  )
}