import { roadmap } from '../data'

export default function Roadmap() {
  return (
    <section id="roadmap" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          An 18-month path to one validated candidate
        </h2>
        <p className="mt-4 text-slate">
          The goal isn't a longer list of hypotheses — it's proof that the pipeline can carry one
          candidate all the way to a peer-reviewed result. Everything after that compounds.
        </p>
      </div>
      <div className="mt-14 space-y-0">
        {roadmap.map((phase, i) => (
          <div
            key={phase.title}
            className="flex flex-col gap-4 border-t border-forest/15 py-8 sm:flex-row sm:items-baseline sm:gap-10"
          >
            <div className="flex shrink-0 items-baseline gap-3 sm:w-40">
              <span className="font-mono text-xs text-lime-deep">0{i + 1}</span>
              <span className="font-mono text-xs uppercase tracking-wide text-slate">{phase.window}</span>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">{phase.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">{phase.description}</p>
            </div>
          </div>
        ))}
        <div className="border-t border-forest/15" />
      </div>
    </section>
  )
}
