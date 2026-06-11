import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { industries } from '../../data/industries'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'

export default function Industries() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-secondary/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Industries"
          title="Security Across Every Sector"
          description="Industry-specific security expertise tailored to your regulatory requirements and threat landscape."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <GlassCard key={industry.id} delay={i * 0.08}>
              <Link to="/industries" className="group block">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-secondary/10 transition-colors group-hover:bg-accent-secondary/20">
                  <industry.icon className="h-6 w-6 text-accent-secondary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent-secondary">
                  {industry.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {industry.description}
                </p>
              </Link>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 font-medium text-accent-secondary transition-colors hover:text-accent-secondary/80"
          >
            Explore all industries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
