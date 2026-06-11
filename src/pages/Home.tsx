import SEO from '../components/seo/SEO'
import Hero from '../components/home/Hero'
import TrustedPartner from '../components/home/TrustedPartner'
import Services from '../components/home/Services'
import AgentAI from '../components/home/AgentAI'
import WhyZeroTraceSec from '../components/home/WhyZeroTraceSec'
import Methodology from '../components/home/Methodology'
import SecurityMetrics from '../components/home/SecurityMetrics'
import ReportsShowcase from '../components/home/ReportsShowcase'
import Industries from '../components/home/Industries'
import CaseStudies from '../components/home/CaseStudies'
import Research from '../components/home/Research'
import CTASection from '../components/home/CTASection'

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <Hero />
      <TrustedPartner />
      <Services />
      <AgentAI />
      <WhyZeroTraceSec />
      <Methodology />
      <SecurityMetrics />
      <ReportsShowcase />
      <Industries />
      <CaseStudies />
      <Research />
      <CTASection />
    </>
  )
}
