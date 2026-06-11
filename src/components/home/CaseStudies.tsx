import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { caseStudies } from '../../data/caseStudies'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'

const gradientMap: Record<string, string> = {
  fintech: 'from-blue-500/20 to-cyan-500/20',
  healthcare: 'from-emerald-500/20 to-teal-500/20',
  saas: 'from-purple-500/20 to-indigo-500/20',
  ecommerce: 'from-orange-500/20 to-amber-500/20',
}

export default function CaseStudies() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Case Studies"
          title="Real Results for Real Clients"
          description="See how we've helped organizations strengthen their security posture and prevent potential breaches."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.slice(0, 4).map((study, i) => (
            <GlassCard key={study.id} delay={i * 0.1} className="!p-0 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${gradientMap[study.image]}`} />
              <div className="p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-medium text-accent-primary">
                    {study.industry}
                  </span>
                  <span className="text-xs text-text-muted">{study.service}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold">{study.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-text-muted">
                  {study.summary}
                </p>
                <ul className="mb-4 space-y-2">
                  {study.results.slice(0, 2).map((result) => (
                    <li key={result} className="flex items-start gap-2 text-sm text-text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                      {result}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/case-studies"
                  className="inline-flex items-center text-sm font-medium text-accent-primary hover:underline"
                >
                  Read case study <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
