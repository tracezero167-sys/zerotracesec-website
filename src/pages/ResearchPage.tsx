import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import SEO from '../components/seo/SEO'
import { researchArticles } from '../data/research'
import GlassCard from '../components/ui/GlassCard'
import CTASection from '../components/home/CTASection'

export default function ResearchPage() {
  return (
    <>
      <SEO
        title="Research"
        description="Latest security research, vulnerability analysis, and security guides from the ZeroTraceSec team."
        path="/research"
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
              Research
            </span>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Security Research &{' '}
              <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-lg leading-relaxed text-text-muted md:text-xl">
              In-depth vulnerability analysis, security guides, and industry research from
              our offensive security team.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {researchArticles.map((article, i) => (
              <GlassCard key={article.id} delay={i * 0.06}>
                <span className="mb-3 inline-block rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-medium text-accent-primary">
                  {article.category}
                </span>
                <h2 className="mb-3 text-lg font-semibold leading-snug">{article.title}</h2>
                <p className="mb-4 text-sm leading-relaxed text-text-muted">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>
                    {new Date(article.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
