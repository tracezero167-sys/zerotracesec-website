import { motion } from 'framer-motion'
import { Target, Eye, Users, Shield } from 'lucide-react'
import SEO from '../components/seo/SEO'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/ui/ScrollReveal'
import GlassCard from '../components/ui/GlassCard'
import { methodologySteps } from '../data/metrics'
import CTASection from '../components/home/CTASection'

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about ZeroTraceSec's mission, vision, and team of offensive security experts dedicated to protecting modern businesses."
        path="/about"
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
              About Us
            </span>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Protecting Businesses Through{' '}
              <span className="gradient-text">Offensive Security</span>
            </h1>
            <p className="text-lg leading-relaxed text-text-muted md:text-xl">
              ZeroTraceSec was founded with a single mission: help organizations find and fix
              security vulnerabilities before malicious actors can exploit them.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/10">
                  <Target className="h-6 w-6 text-accent-primary" />
                </div>
                <h2 className="mb-4 text-2xl font-bold">Our Mission</h2>
                <p className="leading-relaxed text-text-muted">
                  To empower organizations with actionable security intelligence through rigorous
                  penetration testing, red team exercises, and security consulting. We believe
                  that proactive security testing is the most effective way to prevent breaches
                  and protect sensitive data.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="glass-card rounded-2xl p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-secondary/10">
                  <Eye className="h-6 w-6 text-accent-secondary" />
                </div>
                <h2 className="mb-4 text-2xl font-bold">Our Vision</h2>
                <p className="leading-relaxed text-text-muted">
                  To become the most trusted offensive security partner for organizations
                  worldwide, setting the standard for quality, transparency, and actionable
                  security assessments that drive real improvements in security posture.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="Our Story"
            title="Built by Practitioners, for Practitioners"
            description="ZeroTraceSec was founded by security professionals who spent years on both sides of the fence — as penetration testers and as defenders building security programs."
          />

          <ScrollReveal>
            <div className="mx-auto max-w-4xl space-y-6 text-lg leading-relaxed text-text-muted">
              <p>
                After witnessing countless organizations struggle with generic security assessments
                that produced laundry lists of findings without context, our founders set out to
                build a different kind of security company.
              </p>
              <p>
                ZeroTraceSec combines deep technical expertise with a business-focused approach.
                Every assessment is conducted by certified offensive security professionals who
                understand not just how to find vulnerabilities, but how to communicate their
                business impact and provide practical remediation guidance.
              </p>
              <p>
                Today, we serve clients across banking, healthcare, SaaS, e-commerce, and
                government sectors, delivering assessments that meet the highest standards of
                quality and professionalism.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="Leadership"
            title="Meet Our Founder"
            align="left"
          />

          <ScrollReveal>
            <div className="glass-card flex flex-col gap-8 rounded-2xl p-8 md:flex-row md:items-center">
              <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20">
                <Users className="h-16 w-16 text-accent-primary" />
              </div>
              <div>
                <h3 className="mb-1 text-2xl font-bold">Security Leadership Team</h3>
                <p className="mb-4 font-mono text-sm text-accent-primary">
                  OSCP, OSWE, CEH, GPEN Certified
                </p>
                <p className="leading-relaxed text-text-muted">
                  Our leadership team brings over 15 years of combined experience in offensive
                  security, having conducted hundreds of penetration tests and red team
                  engagements across diverse industries. Their expertise spans web application
                  security, network penetration testing, cloud security, and adversary simulation.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="Methodology"
            title="How We Work"
            description="Our structured assessment methodology ensures comprehensive coverage and consistent, high-quality results."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {methodologySteps.map((step, i) => (
              <GlassCard key={step.step} delay={i * 0.08}>
                <div className="mb-3 flex items-center gap-3">
                  <Shield className="h-5 w-5 text-accent-primary" />
                  <span className="font-mono text-sm text-accent-primary">{step.step}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{step.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
