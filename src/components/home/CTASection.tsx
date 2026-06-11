import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

export default function CTASection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-accent-primary/20 bg-gradient-to-br from-accent-primary/10 via-background-secondary to-accent-secondary/5 p-12 text-center md:p-16"
        >
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-accent-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent-secondary/10 blur-3xl" />

          <div className="relative z-10">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Ready to Strengthen Your{' '}
              <span className="gradient-text">Security Posture?</span>
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-text-muted">
              Get a comprehensive security assessment from our offensive security experts.
              Identify vulnerabilities before attackers do.
            </p>
            <Button to="/contact" size="lg">
              Request Security Assessment
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
