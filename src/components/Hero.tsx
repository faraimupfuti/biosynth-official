import NetworkGraph from './NetworkGraph'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-lime-soft px-3 py-1 font-mono text-xs uppercase tracking-wide text-forest">
            AI-guided drug repurposing
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
            New treatments hiding inside drugs the world already approved.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
            BioSynth maps existing drugs against neglected tropical diseases and rare diseases —
            conditions too small or too poor to attract new drug development on their own — and
            ranks which approved compounds are worth testing next.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#access"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-lime transition-transform hover:-translate-y-0.5 hover:bg-forest focus-ring"
            >
              Explore the platform
            </a>
            <a
              href="#pipeline"
              className="rounded-full border border-forest/20 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-forest/40 focus-ring"
            >
              See how scoring works
            </a>
          </div>
        </div>
        <div>
          <NetworkGraph />
          <p className="mt-3 text-center font-mono text-xs text-slate">
            A live sketch of BioSynth's repurposing graph — hover a node to see what it is.
          </p>
        </div>
      </div>
    </section>
  )
}
