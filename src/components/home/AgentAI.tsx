import { motion } from 'framer-motion'
import { ArrowRight, Bot, Sparkles, Zap, Shield } from 'lucide-react'
import { agentAI } from '../../data/services'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import Button from '../ui/Button'

export default function AgentAI() {
  return (
    <section id="agent-ai" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-accent-primary/5 via-background-secondary/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Agnt AI"
          title="Intelligent Automation for Modern Businesses"
          description={agentAI.description}
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {agentAI.features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card glass-card-hover rounded-xl p-5"
                >
                  <h3 className="mb-2 text-sm font-semibold">{feature.title}</h3>
                  <p className="text-xs leading-relaxed text-text-muted">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute h-72 w-72 rounded-full border border-accent-primary/10"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute h-56 w-56 rounded-full border border-accent-secondary/10"
              />

              <div className="relative z-10">
                <div className="absolute -inset-6 rounded-full bg-accent-primary/10 blur-3xl animate-pulse-glow" />
                <div className="glass-card glow-primary flex h-44 w-44 flex-col items-center justify-center rounded-3xl md:h-52 md:w-52">
                  <Bot className="mb-3 h-16 w-16 text-accent-primary md:h-20 md:w-20" strokeWidth={1} />
                  <span className="font-mono text-lg font-bold gradient-text">Agnt AI</span>
                </div>
              </div>

              {[
                { icon: Sparkles, angle: 0 },
                { icon: Zap, angle: 120 },
                { icon: Shield, angle: 240 },
              ].map(({ icon: Icon, angle }, i) => (
                <motion.div
                  key={angle}
                  className="absolute flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-background-secondary/80 backdrop-blur-sm"
                  style={{
                    top: `${50 + 42 * Math.sin((angle * Math.PI) / 180)}%`,
                    left: `${50 + 42 * Math.cos((angle * Math.PI) / 180)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                >
                  <Icon className="h-4 w-4 text-accent-primary" />
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button to="/contact" size="lg">
            Get Agnt AI Demo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button to="/services#agent-ai" variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
