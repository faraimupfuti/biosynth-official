import { pipeline } from '../data'

export default function Pipeline() {
  return (
    <section id="pipeline" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          From graph to ranked hypothesis, in four honest steps.
        </h2>
        <p className="mt-4 text-slate">
          This is a real sequence, not a decoration — each stage depends on the one before it, and
          a candidate never skips ahead to validation without an explainable path to get there.
        </p>
      </div>
      <div className="mt-14 grid gap-0 lg:grid-cols-4 lg:gap-6">
        {pipeline.map((step, i) => (
          <div key={step.title} className="relative border-t border-forest/15 pt-6 lg:border-t-0 lg:pl-0">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-lime-deep">0{i + 1}</span>
              <span className="font-mono text-xs uppercase tracking-wide text-slate">{step.label}</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">{step.description}</p>
            {i < pipeline.length - 1 && (
              <span className="pointer-events-none absolute -right-3 top-6 hidden font-display text-lime-deep lg:block">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
