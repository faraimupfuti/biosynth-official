const links = [
  { href: '#problem', label: 'The gap' },
  { href: '#pipeline', label: 'How it works' },
  { href: '#diseases', label: 'Diseases' },
  { href: '#foundations', label: 'Data & partners' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#access', label: 'Access' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-ink focus-ring">
          <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="#10231A" />
            <circle cx="10" cy="10" r="2.6" fill="#C6F135" />
            <circle cx="22" cy="9" r="2" fill="#C6F135" />
            <circle cx="23" cy="21" r="2.6" fill="#C6F135" />
            <circle cx="9" cy="22" r="2" fill="#C6F135" />
            <line x1="10" y1="10" x2="22" y2="9" stroke="#C6F135" strokeWidth="1" />
            <line x1="10" y1="10" x2="23" y2="21" stroke="#C6F135" strokeWidth="1" />
            <line x1="10" y1="10" x2="9" y2="22" stroke="#C6F135" strokeWidth="1" />
            <line x1="23" y1="21" x2="9" y2="22" stroke="#C6F135" strokeWidth="1" />
          </svg>
          BioSynth
        </a>
        <ul className="hidden gap-7 text-sm text-slate md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-ink focus-ring">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#access"
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-lime transition-colors hover:bg-forest focus-ring"
        >
          Request access
        </a>
      </nav>
    </header>
  )
}
