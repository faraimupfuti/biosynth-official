export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              A drug already sitting on a shelf could be the fastest path to treatment.
            </h2>
            <p className="mt-4 max-w-md text-sm text-paper/70">
              BioSynth is built by AfriGenomics Ventures for research groups, NGOs, and funders
              working on diseases the market keeps deprioritizing.
            </p>
            <a
              href="mailto:hello@biosynth.health"
              className="mt-6 inline-block rounded-full bg-lime px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-lime-deep focus-ring"
            >
              Get in touch
            </a>
          </div>
          <div className="grid grid-cols-2 gap-6 text-sm text-paper/70">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-lime/70">Focus areas</p>
              <ul className="mt-3 space-y-2">
                <li>Neglected tropical diseases</li>
                <li>Rare & genetic disorders</li>
                <li>Drug repurposing research</li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-lime/70">Site</p>
              <ul className="mt-3 space-y-2">
                <li><a href="#pipeline" className="hover:text-paper focus-ring">How it works</a></li>
                <li><a href="#diseases" className="hover:text-paper focus-ring">Diseases</a></li>
                <li><a href="#foundations" className="hover:text-paper focus-ring">Data & partners</a></li>
                <li><a href="#roadmap" className="hover:text-paper focus-ring">Roadmap</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} BioSynth · AfriGenomics Ventures</span>
          <span>Built with React, TypeScript & Tailwind</span>
        </div>
      </div>
    </footer>
  )
}
