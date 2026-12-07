/**
 * Hero section.
 * Mobile (<768px): single-column stack with UDYAM pill alongside eyebrow, full-width primary CTA, and compact photo bar.
 * Desktop (lg+): 60/40 (7/5) 12-column asymmetric grid with inline CTAs.
 */
export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center"
    >
      <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md lg:gap-gutter-lg pr-0 lg:pr-8">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-muted border border-border-hairline font-label text-label-sm uppercase text-light-on-surface tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-solar-amber" aria-hidden="true" />
            <span className="md:hidden">PREVENTIVE SOLAR CARE</span>
            <span className="hidden md:inline">PREVENTIVE SOLAR CARE &amp; HEALTH AUDITS</span>
          </p>
          <span
            role="status"
            className="inline-flex md:hidden items-center px-3 py-1 rounded-full bg-light-surface-card border border-border-hairline font-label text-label-sm uppercase text-light-on-surface-variant"
          >
            UDYAM REGISTERED
          </span>
        </div>

        <h1
          id="hero-heading"
          className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
        >
          Protect your rooftop investment. Recover up to 25% lost solar power.
        </h1>

        <p className="text-body-md lg:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          Dust, bird droppings, and hard-water stains silently degrade solar panels and void warranties. We clean with soft deionized water and deliver a 10-point digital health report after every visit.
        </p>

        <div className="w-full lg:w-auto flex flex-col lg:flex-row lg:flex-wrap lg:items-center gap-gutter-md lg:gap-gutter-lg pt-1 lg:pt-2">
          <a
            href="#calculator"
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-solar-amber hover:bg-solar-amber-hover text-light-on-primary font-label text-label-lg px-6 py-3.5 rounded transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-surface"
          >
            Check Your Roof Price
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-1.5 text-light-on-surface hover:text-solar-amber font-label text-label-lg underline underline-offset-4 decoration-border-hairline hover:decoration-solar-amber py-1 lg:py-0 transition-colors duration-state-change ease-state-change"
          >
            See What We Inspect →
          </a>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="relative rounded-lg overflow-hidden border border-border-hairline bg-light-surface-card">
          <img
            src="/images/hero_solar_terrace.jpg"
            alt="Sunlit monocrystalline rooftop solar panels on a modern Indian concrete terrace in morning light"
            className="w-full aspect-[4/3] object-cover block"
          />
          <div className="m-3 lg:m-gutter-md bg-light-surface-card border border-border-hairline rounded-md px-3.5 py-2.5 lg:px-4 lg:py-3 flex items-center lg:justify-between gap-2.5 lg:gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-forest-green shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                Efficiency Restored:{' '}
                <strong className="text-forest-green">+22.4%</strong> • Glass Integrity:{' '}
                <strong className="text-forest-green">Verified</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
