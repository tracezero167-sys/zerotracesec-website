import { FileText, AlertTriangle, BarChart3, Shield, Wrench } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'

const reportSections = [
  {
    icon: FileText,
    title: 'Executive Summary',
    description: 'High-level overview for leadership with risk posture and key findings.',
    preview: 'Overall Risk: MEDIUM | Critical: 2 | High: 5 | Medium: 12',
  },
  {
    icon: BarChart3,
    title: 'Risk Matrix',
    description: 'Visual risk prioritization matrix mapping likelihood vs. impact.',
    preview: 'Critical findings mapped to business impact zones',
  },
  {
    icon: AlertTriangle,
    title: 'CVSS Scores',
    description: 'Industry-standard scoring for every vulnerability identified.',
    preview: 'CVE-2024-XXXX | CVSS 9.8 | Critical',
  },
  {
    icon: Shield,
    title: 'Vulnerability Details',
    description: 'Technical deep-dive with reproduction steps and proof of concept.',
    preview: 'Step-by-step exploitation with screenshots',
  },
  {
    icon: Wrench,
    title: 'Remediation Recommendations',
    description: 'Prioritized fix guidance with code examples and best practices.',
    preview: 'Immediate, short-term, and long-term remediation plan',
  },
]

export default function ReportsShowcase() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Sample Reports"
          title="Actionable Intelligence, Not Just Findings"
          description="Our reports are designed for both technical teams and executive stakeholders, providing clear paths to remediation."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {reportSections.map((section, i) => (
            <ScrollReveal key={section.title} delay={i * 0.08}>
              <div className="glass-card glass-card-hover h-full rounded-2xl p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-primary/10">
                  <section.icon className="h-5 w-5 text-accent-primary" />
                </div>
                <h3 className="mb-2 text-sm font-semibold">{section.title}</h3>
                <p className="mb-4 text-xs leading-relaxed text-text-muted">
                  {section.description}
                </p>
                <div className="rounded-lg border border-white/5 bg-background/50 p-3">
                  <p className="font-mono text-[10px] text-accent-secondary">
                    {section.preview}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-background-secondary">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-500/60" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <div className="h-3 w-3 rounded-full bg-green-500/60" />
              <span className="ml-2 font-mono text-xs text-text-muted">
                security-assessment-report.pdf
              </span>
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-3">
              <div className="space-y-3">
                <div className="h-3 w-3/4 rounded bg-white/10" />
                <div className="h-3 w-full rounded bg-white/5" />
                <div className="h-3 w-5/6 rounded bg-white/5" />
                <div className="h-3 w-2/3 rounded bg-white/5" />
              </div>
              <div className="flex items-center justify-center">
                <div className="relative h-32 w-32">
                  <div className="absolute inset-0 rounded-full border-8 border-red-500/30" />
                  <div
                    className="absolute inset-0 rounded-full border-8 border-yellow-500/30"
                    style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%)' }}
                  />
                  <div
                    className="absolute inset-0 rounded-full border-8 border-green-500/30"
                    style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-semibold text-text-muted">Risk</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Critical', count: 2, color: 'bg-red-500' },
                  { label: 'High', count: 5, color: 'bg-orange-500' },
                  { label: 'Medium', count: 12, color: 'bg-yellow-500' },
                  { label: 'Low', count: 8, color: 'bg-green-500' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${item.color}`} />
                    <span className="flex-1 text-xs text-text-muted">{item.label}</span>
                    <span className="font-mono text-xs text-text-primary">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
