import Header from './components/Header'
import HeroSection from './components/HeroSection'
import WhyCleanSection from './components/WhyCleanSection'
import ComparisonSection from './components/ComparisonSection'
import ServicesSection from './components/ServicesSection'
import CalculatorSection from './components/CalculatorSection'
import Footer from './components/Footer'
import HealthReportGenerator from './components/HealthReportGenerator'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')

  if (path === '/report' || path === '/tech') {
    return <HealthReportGenerator />
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header />

      <main className="flex-1">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin pt-gutter-xl pb-16 lg:pb-24">
          <HeroSection />
          <WhyCleanSection />
          <ComparisonSection />
          <ServicesSection />
          <CalculatorSection />
        </div>
      </main>

      <Footer />
    </div>
  )
}