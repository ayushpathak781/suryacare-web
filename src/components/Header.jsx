/**
 * Minimal top navigation bar.
 * Mobile (<768px): compact padding, brand wordmark + Calculate Quote pill.
 * Desktop (md/lg+): adds UDYAM REGISTERED pill and primary section links.
 */
export default function Header() {
  return (
    <header className="border-b border-border-hairline bg-light-surface">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-md lg:py-gutter-lg flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <a
            href="#"
            className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-on-surface rounded"
          >
            <span className="font-headline text-headline-sm text-light-on-surface tracking-tight">
              SuryaCare
            </span>
          </a>
          <span
            role="status"
            className="hidden md:inline-flex items-center px-3 py-1 rounded-full bg-light-surface-muted border border-border-hairline font-label text-label-sm uppercase text-light-on-surface-variant"
          >
            UDYAM REGISTERED
          </span>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-gutter-xl">
          <div className="hidden md:flex items-center gap-gutter-xl">
            <a
              href="#why-clean"
              className="text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Why Clean?
            </a>
            <a
              href="#process"
              className="text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Our Process
            </a>
            <a
              href="#calculator"
              className="text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Pricing
            </a>
          </div>

          <a
            href="#calculator"
            className="inline-flex items-center justify-center gap-2 bg-light-surface-card hover:bg-light-surface-muted text-light-on-surface border border-border-hairline font-label text-body-sm px-4 py-1.5 lg:px-5 lg:py-2 rounded-full transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-surface"
          >
            Calculate Quote
          </a>
        </nav>
      </div>
    </header>
  )
}
