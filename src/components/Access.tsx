import { tiers } from '../data'

export default function Access() {
  return (
    <section id="access" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Built for researchers first, funders and partners close behind.
        </h2>
        <p className="mt-4 text-slate">
          The public graph stays free for academic use. Everything past that scales with the
          scope of the collaboration, not a seat count.
        </p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`flex flex-col rounded-2xl border p-7 ${
              t.highlighted ? 'border-ink bg-ink text-paper' : 'border-forest/10 bg-mist text-ink'
            }`}
          >
            <h3 className="font-display text-xl font-semibold">{t.name}</h3>
            <p className={`mt-1 text-sm ${t.highlighted ? 'text-lime/80' : 'text-slate'}`}>{t.audience}</p>
            <p className="mt-5 font-display text-2xl font-semibold">{t.price}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.highlighted ? 'bg-lime' : 'bg-lime-deep'}`} />
                  <span className={t.highlighted ? 'text-paper/90' : 'text-slate'}>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="mailto:hello@biosynth.health"
              className={`mt-8 rounded-full px-5 py-2.5 text-center text-sm font-medium transition-colors focus-ring ${
                t.highlighted
                  ? 'bg-lime text-ink hover:bg-lime-deep'
                  : 'bg-ink text-lime hover:bg-forest'
              }`}
            >
              {t.price === 'Free' ? 'Create an account' : 'Talk to the team'}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
