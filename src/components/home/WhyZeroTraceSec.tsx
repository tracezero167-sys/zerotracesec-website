import { Target, FileText, Zap, Headphones } from 'lucide-react'
import { whyChooseUs } from '../../data/metrics'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

const icons = [Target, FileText, Zap, Headphones]

export default function WhyZeroTraceSec() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Why ZeroTraceSec"
          title="Security Testing Done Right"
          description="We combine offensive security expertise with a commitment to delivering clear, actionable results."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i]
            return (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="group flex gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-primary/20 bg-accent-primary/5 transition-colors group-hover:border-accent-primary/40 group-hover:bg-accent-primary/10">
                    <Icon className="h-6 w-6 text-accent-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                    <p className="leading-relaxed text-text-muted">{item.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
