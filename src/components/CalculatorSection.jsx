import { useState } from 'react'
import {
  AMC_VISITS_PER_YEAR,
  PRICING_TIERS,
  SYSTEM_SIZES,
  TIN_SHED_SURCHARGE_PER_VISIT,
  WHATSAPP_BUSINESS_NUMBER,
} from '../data/suryacareData'

function formatINR(amount) {
  return '₹' + amount.toLocaleString('en-IN')
}

function buildWhatsAppUrl({
  name,
  whatsapp,
  area,
  sizeLabel,
  planLabel,
  tinShed,
  surcharge,
  totalPrice,
  priceUnit,
  grossSavings,
  netSavings,
  savingsUnit,
}) {
  const roofType = tinShed
    ? `Tin-shed / Elevated Roof (+${formatINR(TIN_SHED_SURCHARGE_PER_VISIT)}/visit; +${formatINR(surcharge)} total)`
    : 'Standard Concrete Terrace'

  const lines = [
    'Hello SuryaCare Solutions, I would like to book a rooftop solar cleaning slot:',
    '',
    `• Name: ${name}`,
    `• WhatsApp: ${whatsapp}`,
    `• Area / Locality: ${area}`,
    `• System Size: ${sizeLabel}`,
    `• Plan: ${planLabel}`,
    `• Roof Type: ${roofType}`,
    `• Estimated Price: ${formatINR(totalPrice)} ${priceUnit}`,
    `• Est. Yield Recovered: ~${formatINR(grossSavings)} ${savingsUnit} (Net: ~${formatINR(netSavings)} ${savingsUnit})`,
    '• DPDP Privacy Consent: Confirmed',
  ]

  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

/**
 * Interactive kW Price & Savings Calculator.
 * Mobile (<768px): single-column stack with stacked summary & form fields.
 * Desktop (lg+): 12-column split (6/6) with right hairline divider, 2-column summary & form row.
 */
export default function CalculatorSection() {
  const [selectedSize, setSelectedSize] = useState('1-3')
  const [selectedPlan, setSelectedPlan] = useState('amc')
  const [tinShed, setTinShed] = useState(false)
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [area, setArea] = useState('')
  const [consent, setConsent] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const tier = PRICING_TIERS[selectedSize]
  const isAmc = selectedPlan === 'amc'
  const visits = isAmc ? AMC_VISITS_PER_YEAR : 1
  const basePrice = isAmc ? tier.amc : tier.onetime
  const surcharge = tinShed ? TIN_SHED_SURCHARGE_PER_VISIT * visits : 0
  const totalPrice = basePrice + surcharge
  const priceUnit = isAmc ? '/ yr' : '/ visit'

  const amcBundleSavings = tier.onetime * AMC_VISITS_PER_YEAR - tier.amc
  const grossSavings = isAmc ? tier.annualSavings : Math.round(tier.annualSavings / AMC_VISITS_PER_YEAR)
  const netSavings = Math.max(0, grossSavings - totalPrice)
  const savingsUnit = isAmc ? '/ yr' : '/ visit'

  function handleSubmit(event) {
    event.preventDefault()

    const cleanName = name.trim()
    const cleanWhatsapp = whatsapp.trim()
    const digitsOnly = cleanWhatsapp.replace(/\D/g, '')
    const cleanArea = area.trim()

    if (!cleanName) {
      setFeedback({ type: 'error', message: 'Please enter your name before booking on WhatsApp.' })
      return
    }
    if (digitsOnly.length < 10) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid 10-digit WhatsApp number.',
      })
      return
    }
    if (!cleanArea) {
      setFeedback({
        type: 'error',
        message: 'Please enter your area or locality so we can check route availability.',
      })
      return
    }
    if (!consent) {
      setFeedback({
        type: 'error',
        message: 'Please accept the required DPDP privacy consent checkbox to continue.',
      })
      return
    }

    const planLabel = isAmc ? 'Quarterly AMC (4 visits/yr)' : 'One-Time Clean'
    const whatsappUrl = buildWhatsAppUrl({
      name: cleanName,
      whatsapp: cleanWhatsapp,
      area: cleanArea,
      sizeLabel: tier.label,
      planLabel,
      tinShed,
      surcharge,
      totalPrice,
      priceUnit,
      grossSavings,
      netSavings,
      savingsUnit,
    })

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setFeedback({
      type: 'success',
      message: `Opening WhatsApp for ${cleanName} (${tier.label} • ${planLabel} • ${formatINR(totalPrice)} ${priceUnit}).`,
      url: whatsappUrl,
    })
  }

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="flex flex-col gap-gutter-lg lg:gap-gutter-xl"
    >
      <div className="flex flex-col gap-gutter-sm max-w-2xl">
        <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
          TRANSPARENT PRICING &amp; SAVINGS
        </p>
        <h2
          id="calculator-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
        >
          Calculate your roof care plan.
        </h2>
      </div>

      <div className="bg-light-surface-card border border-border-hairline rounded-lg p-gutter-lg md:p-card-pad lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        {/* Controls Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg border-b lg:border-b-0 lg:border-r border-border-hairline pb-gutter-lg lg:pb-0 lg:pr-8">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-body-sm font-bold text-light-on-surface">
              System Size
            </span>
            <div className="grid grid-cols-3 gap-gutter-sm" role="radiogroup" aria-label="System Size">
              {SYSTEM_SIZES.map((size) => {
                const active = selectedSize === size.id
                return (
                  <button
                    key={size.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSize(size.id)}
                    className={
                      active
                        ? 'px-2 lg:px-3 py-2.5 rounded border border-solar-amber bg-solar-amber-tint font-mono text-mono-sm text-light-on-surface font-bold tabular-nums transition-colors duration-state-change ease-state-change'
                        : 'px-2 lg:px-3 py-2.5 rounded border border-border-hairline bg-light-surface hover:bg-light-surface-muted font-mono text-mono-sm text-light-on-surface-variant tabular-nums transition-colors duration-state-change ease-state-change'
                    }
                  >
                    {size.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-body-sm font-bold text-light-on-surface">
              Service Frequency
            </span>
            <div
              className="grid grid-cols-2 gap-gutter-sm p-1 rounded bg-light-surface-muted border border-border-hairline"
              role="radiogroup"
              aria-label="Service Frequency"
            >
              {[
                { id: 'amc', label: 'Quarterly AMC' },
                { id: 'onetime', label: 'One-Time Clean' },
              ].map((plan) => {
                const active = selectedPlan === plan.id
                return (
                  <button
                    key={plan.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={
                      active
                        ? 'px-3 lg:px-4 py-2 rounded bg-light-surface-card border border-border-hairline font-label text-body-sm font-bold text-light-on-surface transition-colors duration-state-change ease-state-change'
                        : 'px-3 lg:px-4 py-2 rounded border border-transparent font-label text-body-sm font-bold text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change'
                    }
                  >
                    {plan.label}
                  </button>
                )
              })}
            </div>
          </div>

          <label className="flex items-start gap-3 p-3.5 lg:p-4 rounded bg-light-surface border border-border-hairline cursor-pointer">
            <input
              type="checkbox"
              checked={tinShed}
              onChange={(e) => setTinShed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded-sm border-border-hairline text-solar-amber focus:ring-0"
            />
            <span className="text-body-md text-light-on-surface">
              Tin-shed / elevated roof{' '}
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                (+₹150/visit{isAmc ? ' • +₹600/yr' : ''})
              </span>
            </span>
          </label>

          <div className="hidden lg:flex mt-auto pt-2 border-t border-border-hairline flex-col gap-1">
            <p className="text-body-sm text-light-on-surface-variant">
              Includes deionized water rinse, zero-walk telescopic reach, and 10-point PDF Solar Health Report.
            </p>
          </div>
        </div>

        {/* Summary & WhatsApp Form Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md p-gutter-md lg:p-5 rounded-md bg-light-surface border border-border-hairline">
            <div className="md:col-span-5 flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Total Plan Price
              </span>
              <div className="font-mono text-mono-lg-mobile md:text-mono-lg text-light-on-surface tabular-nums whitespace-nowrap">
                {formatINR(totalPrice)}{' '}
                <span className="text-body-md font-normal text-light-on-surface-variant">
                  {priceUnit}
                </span>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {isAmc
                  ? `Save ${formatINR(amcBundleSavings)} vs 4 visits`
                  : `4 visits/yr AMC: ${formatINR(tier.amc + (tinShed ? TIN_SHED_SURCHARGE_PER_VISIT * AMC_VISITS_PER_YEAR : 0))}`}
              </span>
            </div>

            <div className="md:col-span-7 flex flex-col gap-1 pt-gutter-md border-t border-border-hairline md:pt-0 md:border-t-0 md:border-l md:pl-5">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant whitespace-nowrap">
                {isAmc ? 'Est. Annual Savings Recovered' : 'Est. Savings Recovered'}
              </span>
              <div className="font-mono text-headline-sm text-forest-green tabular-nums pt-1">
                ~{formatINR(grossSavings)} {savingsUnit}
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                Net gain after plan:{' '}
                <span className="whitespace-nowrap">
                  ~{formatINR(netSavings)} {savingsUnit}
                </span>
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-body-sm font-bold text-light-on-surface">
                  Your Name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Harpreet Singh"
                  required
                  className="w-full bg-light-surface border border-border-hairline rounded px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-solar-amber focus:ring-0 transition-colors duration-state-change ease-state-change"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-body-sm font-bold text-light-on-surface">
                  WhatsApp Number
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full bg-light-surface border border-border-hairline rounded px-3.5 py-2.5 font-mono text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-solar-amber focus:ring-0 transition-colors duration-state-change ease-state-change"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-body-sm font-bold text-light-on-surface">
                Area / Locality
              </span>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g., Sunny Enclave, Kharar or Civil Lines, Etawah"
                required
                className="w-full bg-light-surface border border-border-hairline rounded px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-solar-amber focus:ring-0 transition-colors duration-state-change ease-state-change"
              />
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                aria-required="true"
                className="mt-0.5 w-4 h-4 rounded-sm border-border-hairline text-solar-amber focus:ring-0"
              />
              <span className="text-body-sm text-light-on-surface-variant">
                I consent under the <strong className="text-light-on-surface">DPDP Act</strong> to SuryaCare Solutions processing my contact details to confirm my slot and send the 10-point Solar Health PDF Report via WhatsApp.
              </span>
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-solar-amber hover:bg-solar-amber-hover text-light-on-primary font-label text-label-lg px-6 py-3.5 rounded transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-surface"
            >
              Book Slot on WhatsApp →
            </button>

            {feedback && (
              <div
                role="status"
                className={
                  feedback.type === 'error'
                    ? 'rounded px-3.5 py-2.5 bg-light-surface-card border border-error-red text-body-sm text-error-red'
                    : 'rounded px-3.5 py-2.5 bg-forest-green-tint border border-forest-green/30 text-body-sm text-forest-green flex flex-wrap items-center justify-between gap-2'
                }
              >
                <span>{feedback.message}</span>
                {feedback.url && (
                  <a
                    href={feedback.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline underline-offset-4 hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
                  >
                    Open WhatsApp →
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
