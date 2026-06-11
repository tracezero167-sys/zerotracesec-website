import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { serviceCategories } from '../../data/services'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'

export default function Services() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-secondary/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Main Services"
          title="End-to-End Digital Solutions"
          description="From cybersecurity and web development to IT support, consulting, and AI automation — we deliver everything your business needs to grow securely."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {serviceCategories.map((category, i) => (
            <GlassCard key={category.id} delay={i * 0.08}>
              <Link to={`/services#${category.id}`} className="group block">
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      category.accent === 'primary'
                        ? 'bg-accent-primary/10 group-hover:bg-accent-primary/20'
                        : 'bg-accent-secondary/10 group-hover:bg-accent-secondary/20'
                    }`}
                  >
                    <category.icon
                      className={`h-6 w-6 ${
                        category.accent === 'primary'
                          ? 'text-accent-primary'
                          : 'text-accent-secondary'
                      }`}
                    />
                  </div>
                  <span className="text-2xl">{category.emoji}</span>
                </div>
                <h3
                  className={`mb-2 text-lg font-semibold transition-colors ${
                    category.accent === 'primary'
                      ? 'group-hover:text-accent-primary'
                      : 'group-hover:text-accent-secondary'
                  }`}
                >
                  {category.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-text-muted">
                  {category.description}
                </p>
                <ul className="mb-4 space-y-1.5">
                  {category.items.slice(0, 4).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-2 text-xs text-text-muted"
                    >
                      <span
                        className={`h-1 w-1 rounded-full ${
                          category.accent === 'primary'
                            ? 'bg-accent-primary'
                            : 'bg-accent-secondary'
                        }`}
                      />
                      {item.title}
                    </li>
                  ))}
                  {category.items.length > 4 && (
                    <li className="text-xs text-text-muted">
                      +{category.items.length - 4} more
                    </li>
                  )}
                </ul>
                <span
                  className={`inline-flex items-center text-sm font-medium opacity-0 transition-opacity group-hover:opacity-100 ${
                    category.accent === 'primary'
                      ? 'text-accent-primary'
                      : 'text-accent-secondary'
                  }`}
                >
                  Explore services <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-medium text-accent-primary transition-colors hover:text-accent-primary/80"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
