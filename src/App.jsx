import Header from './components/Header'
import HeroSection from './components/HeroSection'
import WhyCleanSection from './components/WhyCleanSection'
import ComparisonSection from './components/ComparisonSection'
import ServicesSection from './components/ServicesSection'
import CalculatorSection from './components/CalculatorSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header />

      <main className="flex-1">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin pt-gutter-xl pb-16 lg:pt-section-gap lg:pb-section-gap flex flex-col gap-16 lg:gap-section-gap">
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
