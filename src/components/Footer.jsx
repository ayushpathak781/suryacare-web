/**
 * Minimal footer.
 * Mobile (<768px): stacked 2-line registration + location info above legal links.
 * Desktop (md/lg+): single-line horizontal flex bar.
 */
export default function Footer() {
  return (
    <footer className="border-t border-border-hairline bg-light-surface">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-sm md:gap-gutter-md text-body-sm text-light-on-surface-variant">
        <div className="flex flex-col md:flex-row md:items-center gap-gutter-sm md:gap-0 font-mono text-mono-sm text-light-on-surface-variant">
          <span>SuryaCare Solutions • UDYAM-UP-23-0043421</span>
          <span className="hidden md:inline">&nbsp;•&nbsp;</span>
          <span>Kharar (Punjab) &amp; Etawah (UP)</span>
        </div>

        <div className="flex items-center gap-gutter-lg pt-1 md:pt-0">
          <a
            href="#calculator"
            className="hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
          >
            Privacy Policy
          </a>
          <a
            href="#process"
            className="hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
          >
            Service Disclaimer
          </a>
        </div>
      </div>
    </footer>
  )
}
