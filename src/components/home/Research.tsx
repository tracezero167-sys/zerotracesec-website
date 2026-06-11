import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { researchArticles } from '../../data/research'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'

export default function Research() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-secondary/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Research"
          title="Latest Security Insights"
          description="Stay informed with our vulnerability research, security guides, and industry analysis."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {researchArticles.slice(0, 3).map((article, i) => (
            <GlassCard key={article.id} delay={i * 0.08}>
              <Link to="/research" className="group block">
                <span className="mb-3 inline-block rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-medium text-accent-primary">
                  {article.category}
                </span>
                <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent-primary">
                  {article.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-text-muted">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>
              </Link>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 font-medium text-accent-primary transition-colors hover:text-accent-primary/80"
          >
            View all research <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
