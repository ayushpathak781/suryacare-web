import { WHY_CLEAN_PILLARS } from '../data/suryacareData'

function PillarIcon({ type }) {
  if (type === 'sun') {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v3m0 12v3M5.636 5.636l2.121 2.121m8.486 8.486l2.121 2.121M3 12h3m12 0h3M5.636 18.364l2.121-2.121m8.486-8.486l2.121-2.121" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    )
  }

  if (type === 'shield') {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
        <path d="M9.5 12l2 2 3.5-4" />
      </svg>
    )
  }

  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 12h6m-6 4h4" />
    </svg>
  )
}

/**
 * Editorial 3-pillar value proposition grid.
 * Mobile (<768px): 1-column stack with compact card padding.
 * Desktop (md/lg+): 3-column equal-height grid with full card-pad spacing.
 */
export default function WhyCleanSection() {
  return (
    <section
      id="why-clean"
      aria-labelledby="why-clean-heading"
      className="flex flex-col gap-gutter-lg lg:gap-gutter-xl"
    >
      <div className="flex flex-col gap-gutter-sm max-w-2xl">
        <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
          WHO WE ARE &amp; HOW WE PROTECT YOUR PLANT
        </p>
        <h2
          id="why-clean-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
        >
          Engineering-grade care, not casual housekeeping.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
        {WHY_CLEAN_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="h-full bg-light-surface-card border border-border-hairline rounded-lg p-gutter-lg lg:p-card-pad flex flex-col gap-gutter-sm lg:gap-gutter-md"
          >
            <div
              className="w-10 h-10 rounded-md bg-light-surface-muted border border-border-hairline flex items-center justify-center text-light-on-surface"
              aria-hidden="true"
            >
              <PillarIcon type={pillar.icon} />
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">
              {pillar.title}
            </h3>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
