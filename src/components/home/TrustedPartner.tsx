import { CheckCircle2, Award, Users, Clock } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

const trustElements = [
  {
    icon: Award,
    title: 'Certified Experts',
    description: 'Team holds industry-leading offensive security certifications.',
  },
  {
    icon: Users,
    title: '200+ Clients',
    description: 'Trusted by startups, enterprises, and government agencies worldwide.',
  },
  {
    icon: Clock,
    title: '5-10 Day Delivery',
    description: 'Fast turnaround without compromising assessment quality.',
  },
  {
    icon: CheckCircle2,
    title: '98% Satisfaction',
    description: 'Consistently rated excellent by our clients post-engagement.',
  },
]

export default function TrustedPartner() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Trusted Security Partner"
          title="Your Offensive Security Specialists"
          description="ZeroTraceSec delivers cybersecurity, web development, IT solutions, and AI automation — helping businesses grow securely with end-to-end digital expertise."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {trustElements.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="glass-card glass-card-hover rounded-2xl p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/10">
                  <item.icon className="h-6 w-6 text-accent-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-16 rounded-2xl border border-white/5 bg-background-secondary/50 p-8 md:p-12">
            <p className="text-center text-lg leading-relaxed text-text-muted md:text-xl">
              We don&apos;t just find vulnerabilities — we provide{' '}
              <span className="font-medium text-accent-primary">actionable intelligence</span>{' '}
              that empowers your team to build and maintain a robust security posture. Our
              methodology aligns with OWASP, PTES, and NIST standards.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
