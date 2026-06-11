import { securityMetrics } from '../../data/metrics'
import SectionHeading from '../ui/SectionHeading'
import AnimatedCounter from '../ui/AnimatedCounter'

export default function SecurityMetrics() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-background-secondary/50" />
      <div className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-primary/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="By The Numbers"
          title="Proven Track Record"
          description="Our experience speaks through the results we deliver for organizations worldwide."
        />

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {securityMetrics.map((metric) => (
            <AnimatedCounter
              key={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
