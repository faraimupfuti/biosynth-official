import { diseases } from '../data'

export default function Diseases() {
  return (
    <section id="diseases" className="border-y border-forest/10 bg-mist">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Where we're pointing the graph first.
          </h2>
          <p className="mt-4 text-slate">
            A working set of neglected tropical diseases and rare disease categories, chosen for
            where an approved-drug shortcut could matter most.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {diseases.map((d) => (
            <article key={d.name} className="flex flex-col rounded-2xl border border-forest/10 bg-paper p-6">
              <span
                className={`w-fit rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wide ${
                  d.category === 'NTD' ? 'bg-lime-soft text-forest' : 'bg-forest text-lime'
                }`}
              >
                {d.category === 'NTD' ? 'Neglected tropical disease' : 'Rare disease'}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{d.name}</h3>
              <p className="mt-2 text-sm text-slate">{d.burden}</p>
              <div className="mt-4 border-t border-forest/10 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-lime-deep">
                  Repurposing lead
                </p>
                <p className="mt-1 text-sm font-medium text-ink">{d.candidate}</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate">{d.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
