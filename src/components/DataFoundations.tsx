import { dataSources, partnerTypes } from '../data'

export default function DataFoundations() {
  return (
    <section id="foundations" className="border-y border-forest/10 bg-mist">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            The graph is only as credible as what feeds it.
          </h2>
          <p className="mt-4 text-slate">
            BioSynth's scoring model is trained on open, well-curated pharmacological and genomic
            data — not on assumptions. Every ranked candidate can be traced back to a real
            database entry.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dataSources.map((d) => (
            <div key={d.name} className="rounded-2xl border border-forest/10 bg-paper p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-lime-deep">{d.kind}</p>
              <h3 className="mt-2 font-display text-base font-semibold text-ink">{d.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{d.role}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-2xl">
          <h3 className="font-display text-2xl font-semibold text-ink">Who validates a candidate</h3>
          <p className="mt-3 text-slate">
            A ranked candidate is a hypothesis, not a result. It only becomes useful once someone
            with a bench and the right disease model can test it.
          </p>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {partnerTypes.map((p) => (
            <div key={p.name} className="rounded-2xl border border-forest/10 bg-paper p-6">
              <h4 className="font-display text-base font-semibold text-ink">{p.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
