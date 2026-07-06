const stats = [
  {
    figure: '1.7B+',
    label: 'people require treatment for at least one neglected tropical disease each year',
  },
  {
    figure: '<2%',
    label: 'of global pharmaceutical R&D spend historically reaches neglected diseases',
  },
  {
    figure: '300M+',
    label: 'people live with a rare disease worldwide — most with no approved therapy',
  },
  {
    figure: '10–15yr',
    label: 'typical timeline for a drug built from scratch; repurposing can start from year one',
  },
]

export default function Problem() {
  return (
    <section id="problem" className="border-y border-forest/10 bg-mist">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            The market has already told us which diseases it won't fund.
          </h2>
          <p className="mt-4 text-slate">
            Neglected tropical diseases and rare diseases share the same root problem: too few
            paying patients to justify a decade of novel drug development. The compounds that
            could treat them may already be sitting in a pharmacy.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-forest/10 bg-paper p-6">
              <div className="font-display text-3xl font-semibold text-ink">{s.figure}</div>
              <p className="mt-2 text-sm leading-relaxed text-slate">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
