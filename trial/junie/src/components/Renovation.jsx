function FloorPlan() {
  return (
    <svg
      viewBox="0 0 400 320"
      role="img"
      aria-label="Blueprint-style floor plan of a house with a dashed walking route from the living area to the kitchen"
      className="block w-full rounded-2xl border border-line bg-panel"
    >
      {/* walls */}
      <g className="text-muted" stroke="currentColor" strokeWidth="2" fill="none">
        <rect x="20" y="20" width="360" height="280" />
        <line x1="200" y1="20" x2="200" y2="140" />
        <line x1="20" y1="140" x2="120" y2="140" />
        <line x1="280" y1="140" x2="380" y2="140" />
        <line x1="200" y1="220" x2="200" y2="300" />
      </g>
      {/* room labels */}
      <g className="text-muted" fill="currentColor" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="2">
        <text x="40" y="60">LIVING</text>
        <text x="290" y="60">KITCHEN</text>
        <text x="40" y="180">BEDROOM</text>
        <text x="290" y="180">STUDY</text>
        <text x="150" y="270">HALL</text>
      </g>
      {/* walking route */}
      <path
        d="M 110 100 C 160 100, 170 60, 210 60 S 260 100, 300 100"
        fill="none"
        className="text-acid"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="7 6"
        strokeLinecap="round"
      />
      {/* start / end markers */}
      <circle cx="110" cy="100" r="6" className="text-acid" fill="currentColor" />
      <circle cx="300" cy="100" r="6" fill="none" className="text-acid" stroke="currentColor" strokeWidth="2.5" />
      <g className="text-acid" fill="currentColor" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.5">
        <text x="88" y="126">START</text>
        <text x="282" y="126">VIEWPOINT</text>
      </g>
    </svg>
  )
}

export default function Renovation() {
  return (
    <article className="mt-16 grid items-center gap-12 border-t border-line pt-16 md:grid-cols-[47%_53%]">
      <div className="md:pl-[8%] md:order-2">
        <h2 className="display text-[clamp(34px,4vw,56px)]">
          Home Renovation Walkthrough<span className="acid">.</span>
        </h2>
        <p className="mt-5 max-w-[30em] text-lg leading-relaxed text-muted">
          What does it feel like to walk through a house that doesn't exist
          yet? For a client mid-renovation, I built two ways to find out — an
          interactive 3D experience they could explore themselves, and a
          guided film rendered in 4K.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {['Three.js', 'WebGL', 'Ray tracing', '4K render'].map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <details className="walk mt-8">
          <summary>Interactive 3D walkthrough</summary>
          <p className="mt-3 text-muted">
            A browser experience with game-style controls — the client chose
            where to go, looked around, and got a feel for the scale of each
            room before a single wall moved.
          </p>
        </details>
        <details className="walk">
          <summary>4K ray-traced film</summary>
          <p className="mt-3 text-muted">
            A guided tour rendered in 4K with ray tracing, bringing out how
            light falls across surfaces and reflects off the chosen finishes.
          </p>
        </details>

        <div className="mt-8 flex flex-wrap gap-4">
          <span className="btn cursor-not-allowed opacity-50" aria-disabled="true">
            Explore the house ↗
          </span>
          <span className="btn cursor-not-allowed opacity-50" aria-disabled="true">
            Watch the 4K film ↗
          </span>
        </div>
        <p className="fig mt-3">Links go live once the files are shareable.</p>
      </div>

      <figure className="md:order-1">
        <FloorPlan />
        <figcaption className="mt-3">
          Fig. 03 / Walking route · concept illustration
        </figcaption>
      </figure>
    </article>
  )
}