import { COMMON_RISKS, SURYACARE_STANDARD } from '../data/suryacareData'

function ComparisonList({ items, variant }) {
  const isStandard = variant === 'standard'

  return (
    <ul className="flex flex-col gap-gutter-md">
      {items.map((item) => (
        <li key={item.lead} className="flex items-start gap-3">
          <span
            className={
              isStandard
                ? 'mt-0.5 w-6 h-6 rounded-full bg-solar-amber-tint border border-solar-amber flex items-center justify-center text-light-on-surface shrink-0'
                : 'mt-0.5 w-6 h-6 rounded-full bg-light-surface-card border border-border-hairline flex items-center justify-center text-light-on-surface-variant shrink-0'
            }
            aria-hidden="true"
          >
            {isStandard ? (
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            ) : (
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            )}
          </span>
          <p className="text-body-md text-light-on-surface-variant">
            <strong className="text-light-on-surface">{item.lead}</strong> {item.detail}
          </p>
        </li>
      ))}
    </ul>
  )
}

/**
 * Side-by-side comparison on desktop (lg:grid-cols-2), stacked cards on mobile (<768px).
 */
export default function ComparisonSection() {
  return (
    <section
      id="process"
      aria-labelledby="comparison-heading"
      className="flex flex-col gap-gutter-lg lg:gap-gutter-xl"
    >
      <div className="flex flex-col gap-gutter-sm max-w-2xl">
        <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
          THE PROBLEM WITH COMMON CLEANING METHODS
        </p>
        <h2
          id="comparison-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
        >
          Why DIY washing and local maids quietly damage solar panels.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl items-stretch">
        <article className="h-full bg-light-surface-muted border border-border-hairline rounded-lg p-gutter-lg lg:p-card-pad flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm lg:gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              What Most Owners Do Today
            </h3>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant shrink-0">
              High Risk
            </span>
          </div>

          <div className="rounded-md overflow-hidden border border-border-hairline">
            <img
              src="/images/dirty_scaled_panel.jpg"
              alt="Close-up of hard-water white calcium scaling and dust streaks on a solar panel"
              className="w-full aspect-video object-cover block"
            />
          </div>

          <ComparisonList items={COMMON_RISKS} variant="risk" />
        </article>

        <article className="h-full bg-light-surface-card border border-border-hairline border-t-4 border-t-solar-amber rounded-lg p-gutter-lg lg:p-card-pad flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm lg:gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              The SuryaCare Standard
            </h3>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-solar-amber-tint border border-solar-amber font-label text-label-sm text-light-on-surface shrink-0">
              Warranty Safe
            </span>
          </div>

          <div className="rounded-md overflow-hidden border border-border-hairline">
            <img
              src="/images/telescopic_brush_clean.jpg"
              alt="Technician standing on terrace floor using a soft telescopic water-fed brush to clean solar panels"
              className="w-full aspect-video object-cover block"
            />
          </div>

          <ComparisonList items={SURYACARE_STANDARD} variant="standard" />
        </article>
      </div>
    </section>
  )
}
