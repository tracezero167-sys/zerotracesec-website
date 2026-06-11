import { motion } from 'framer-motion'
import { Check, Bot } from 'lucide-react'
import SEO from '../components/seo/SEO'
import { serviceCategories, agentAI } from '../data/services'
import GlassCard from '../components/ui/GlassCard'
import CTASection from '../components/home/CTASection'

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services"
        description="Cybersecurity, web development, IT solutions, consulting, and Agnt AI automation — comprehensive digital services from ZeroTraceSec."
        path="/services"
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
              Main Services
            </span>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Complete Digital{' '}
              <span className="gradient-text">Solutions</span>
            </h1>
            <p className="text-lg leading-relaxed text-text-muted md:text-xl">
              Cybersecurity, web development, IT support, consulting, and AI automation —
              everything your business needs under one roof.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-8">
          {serviceCategories.map((category, catIndex) => (
            <div key={category.id} id={category.id} className="scroll-mt-28">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-8 flex items-center gap-4"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                    category.accent === 'primary'
                      ? 'bg-accent-primary/10'
                      : 'bg-accent-secondary/10'
                  }`}
                >
                  <category.icon
                    className={`h-7 w-7 ${
                      category.accent === 'primary'
                        ? 'text-accent-primary'
                        : 'text-accent-secondary'
                    }`}
                  />
                </div>
                <div>
                  <span className="text-2xl">{category.emoji}</span>
                  <h2 className="text-2xl font-bold md:text-3xl">{category.title}</h2>
                  <p className="mt-1 text-sm text-text-muted">{category.description}</p>
                </div>
              </motion.div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item, i) => (
                  <div key={item.id} id={item.id} className="scroll-mt-28">
                    <GlassCard delay={catIndex * 0.05 + i * 0.03}>
                      <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-text-muted">
                        {item.description}
                      </p>
                    </GlassCard>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div id="agent-ai" className="scroll-mt-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 flex items-center gap-4"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-primary/10">
                <Bot className="h-7 w-7 text-accent-primary" />
              </div>
              <div>
                <span className="text-2xl">🤖</span>
                <h2 className="text-2xl font-bold md:text-3xl">{agentAI.title}</h2>
                <p className="mt-1 text-sm text-accent-primary">{agentAI.tagline}</p>
              </div>
            </motion.div>

            <GlassCard className="!p-0 overflow-hidden">
              <div className="grid lg:grid-cols-3">
                <div className="border-b border-white/5 bg-accent-primary/5 p-8 lg:border-r lg:border-b-0">
                  <p className="leading-relaxed text-text-muted">{agentAI.description}</p>
                </div>
                <div className="col-span-2 p-8">
                  <h3 className="mb-4 text-sm font-semibold tracking-wider text-accent-primary uppercase">
                    Capabilities
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {agentAI.features.map((feature) => (
                      <div key={feature.title} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-secondary/10">
                          <Check className="h-3 w-3 text-accent-secondary" />
                        </div>
                        <div>
                          <span className="text-sm font-medium">{feature.title}</span>
                          <p className="mt-0.5 text-xs text-text-muted">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
