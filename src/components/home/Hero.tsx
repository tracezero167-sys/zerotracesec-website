import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Logo from '../ui/Logo'

function HeroVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute inset-0 grid-bg opacity-40" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[400px] w-[400px] rounded-full border border-accent-primary/15"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[300px] w-[300px] rounded-full border border-white/10"
      />

      <div className="relative z-10">
        <div className="absolute -inset-12 rounded-full bg-accent-primary/10 blur-3xl" />
        <Logo height={220} to="" variant="full" />
      </div>

      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <motion.div
          key={angle}
          className="absolute h-2.5 w-2.5 rounded-full bg-accent-primary/70"
          style={{
            top: `${50 + 38 * Math.sin((angle * Math.PI) / 180)}%`,
            left: `${50 + 38 * Math.cos((angle * Math.PI) / 180)}%`,
          }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400">
        <motion.line
          x1="200" y1="200" x2="200" y2="80"
          stroke="rgba(227,30,36,0.25)" strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />
        <motion.line
          x1="200" y1="200" x2="320" y2="140"
          stroke="rgba(255,255,255,0.15)" strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
        />
        <motion.line
          x1="200" y1="200" x2="80" y2="140"
          stroke="rgba(227,30,36,0.25)" strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1.1 }}
        />
        <motion.line
          x1="200" y1="200" x2="280" y2="300"
          stroke="rgba(255,255,255,0.15)" strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1.4 }}
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background-secondary" />
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-accent-primary/5 blur-3xl" />
      <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-white/3 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-primary/25 bg-accent-primary/5 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-accent-primary animate-pulse" />
            <span className="font-mono text-xs tracking-wider text-accent-primary uppercase">
              Attack. Assess. Secure.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 text-4xl leading-tight font-bold tracking-tight md:text-5xl lg:text-6xl xl:text-7xl"
          >
            Secure Before{' '}
            <span className="gradient-text">Attackers Strike.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 max-w-xl text-lg leading-relaxed text-text-muted md:text-xl"
          >
            Cybersecurity, Web Development, IT Solutions, Consulting & Agnt AI —
            complete digital services for modern businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Button to="/contact" size="lg">
              Get Assessment
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button to="/services" variant="outline" size="lg">
              View Services
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden h-[500px] lg:block"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
