import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { industries } from '../data/industries'
import GlassCard from '../components/ui/GlassCard'
import CTASection from '../components/home/CTASection'

export default function IndustriesPage() {
  return (
    <>
      <SEO
        title="Industries"
        description="Industry-specific security assessments for banking, healthcare, education, e-commerce, SaaS, and government sectors."
        path="/industries"
      />

      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-secondary/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="mb-4 inline-block font-mono text-sm tracking-wider text-accent-secondary uppercase">
              Industries
            </span>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Security Tailored to{' '}
              <span className="gradient-text">Your Industry</span>
            </h1>
            <p className="text-lg leading-relaxed text-text-muted md:text-xl">
              Every industry faces unique security challenges and regulatory requirements.
              Our assessments are tailored to address sector-specific threats and compliance needs.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {industries.map((industry, i) => (
              <GlassCard key={industry.id} delay={i * 0.08}>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent-secondary/10">
                  <industry.icon className="h-7 w-7 text-accent-secondary" />
                </div>
                <h2 className="mb-3 text-2xl font-bold">{industry.title}</h2>
                <p className="mb-6 leading-relaxed text-text-muted">{industry.description}</p>
                <h3 className="mb-3 text-sm font-semibold tracking-wider text-accent-primary uppercase">
                  Key Challenges
                </h3>
                <div className="flex flex-wrap gap-2">
                  {industry.challenges.map((challenge) => (
                    <span
                      key={challenge}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-text-muted"
                    >
                      {challenge}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
