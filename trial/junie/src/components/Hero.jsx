import SignalField from './SignalField.jsx'

export default function Hero() {
  return (
    <section className="grid items-center gap-12 py-16 md:grid-cols-[55%_45%] md:py-24">
      <div>
        <p className="kicker">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-acid align-middle" />
          Applied AI Engineer · Pune, India
        </p>
        <h1 className="display mt-6 text-[clamp(52px,9vw,116px)]">
          Harshit
          <br />
          Mehta<span className="acid">.</span>
        </h1>
        <p className="mt-6 max-w-[26em] text-lg leading-relaxed text-muted">
          I build AI-powered products and the engineering around them — from
          model pipelines to the interfaces people actually touch.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#work" className="btn btn-solid">
            View my work ↓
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
      </div>
      <SignalField />
    </section>
  )
}