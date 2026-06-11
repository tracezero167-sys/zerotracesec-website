import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { caseStudies } from '../data/caseStudies'
import GlassCard from '../components/ui/GlassCard'
import CTASection from '../components/home/CTASection'

const gradientMap: Record<string, string> = {
  fintech: 'from-blue-500/20 to-cyan-500/20',
  healthcare: 'from-emerald-500/20 to-teal-500/20',
  saas: 'from-purple-500/20 to-indigo-500/20',
  ecommerce: 'from-orange-500/20 to-amber-500/20',
}

export default function CaseStudiesPage() {
  return (
    <>
      <SEO
        title="Case Studies"
        description="Real-world security assessment case studies showcasing how ZeroTraceSec helps organizations strengthen their security posture."
        path="/case-studies"
      />

      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-primary/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="mb-4 inline-block font-mono text-sm tracking-wider text-accent-primary uppercase">
              Case Studies
            </span>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Proven Results,{' '}
              <span className="gradient-text">Real Impact</span>
            </h1>
            <p className="text-lg leading-relaxed text-text-muted md:text-xl">
              Explore how our security assessments have helped organizations across industries
              identify critical vulnerabilities and strengthen their defenses.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl space-y-8 px-6 lg:px-8">
          {caseStudies.map((study, i) => (
            <GlassCard key={study.id} delay={i * 0.1} className="!p-0 overflow-hidden">
              <div className={`h-1 bg-gradient-to-r ${gradientMap[study.image]}`} />
              <div className="grid gap-6 p-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-medium text-accent-primary">
                      {study.industry}
                    </span>
                    <span className="text-xs text-text-muted">{study.service}</span>
                  </div>
                  <h2 className="text-xl font-bold md:text-2xl">{study.title}</h2>
                </div>
                <div className="lg:col-span-2">
                  <p className="mb-6 leading-relaxed text-text-muted">{study.summary}</p>
                  <h3 className="mb-3 text-sm font-semibold tracking-wider text-accent-secondary uppercase">
                    Key Results
                  </h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {study.results.map((result) => (
                      <li key={result} className="flex items-start gap-2 text-sm text-text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  )
}
