import { methodologySteps } from '../../data/metrics'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

export default function Methodology() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-secondary/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Our Methodology"
          title="Security Assessment Process"
          description="A proven, structured approach to identifying and validating security vulnerabilities in your environment."
        />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-8 hidden w-px bg-gradient-to-b from-accent-primary/50 via-accent-primary/20 to-transparent md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-8 md:space-y-12">
            {methodologySteps.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 0.1}>
                <div
                  className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div
                      className={`glass-card rounded-2xl p-6 ${
                        i % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                      }`}
                    >
                      <span className="mb-2 inline-block font-mono text-sm text-accent-primary">
                        {step.step}
                      </span>
                      <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                      <p className="text-sm leading-relaxed text-text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-accent-primary bg-background md:left-1/2 md:block" />

                  <div className="hidden flex-1 md:block" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
