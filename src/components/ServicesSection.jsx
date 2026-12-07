import { SERVICES } from '../data/suryacareData'

const BADGE_CLASSES = {
  'muted-mono':
    'inline-flex items-center px-3 py-1 rounded-full bg-light-surface-muted border border-border-hairline font-mono text-mono-sm text-light-on-surface tabular-nums',
  amber:
    'inline-flex items-center px-3 py-1 rounded-full bg-solar-amber-tint border border-solar-amber font-label text-label-sm text-light-on-surface tabular-nums',
}

/**
 * 2x2 visual service card grid on desktop (md/lg+), single-column stack on mobile (<768px).
 */
export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="flex flex-col gap-gutter-lg lg:gap-gutter-xl"
    >
      <div className="flex flex-col gap-gutter-sm max-w-2xl">
        <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
          WHAT WE OFFER
        </p>
        <h2
          id="services-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
        >
          Complete preventive care for rooftop solar plants.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl items-stretch">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            className="h-full bg-light-surface-card border border-border-hairline rounded-lg overflow-hidden flex flex-col"
          >
            <img
              src={service.image}
              alt={service.imageAlt}
              className="w-full aspect-video object-cover border-b border-border-hairline block"
            />
            <div className="p-gutter-lg lg:p-card-pad flex flex-col gap-gutter-sm flex-1">
              <h3 className="font-title text-title-md text-light-on-surface">
                {service.title}
              </h3>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                {service.description}
              </p>
              <footer className="pt-2 lg:pt-3 mt-auto">
                <span className={BADGE_CLASSES[service.badgeVariant]}>
                  {service.badgeLabel}
                </span>
              </footer>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
