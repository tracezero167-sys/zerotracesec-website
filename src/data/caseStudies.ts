export interface CaseStudy {
  id: string
  title: string
  industry: string
  service: string
  summary: string
  results: string[]
  image: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'fintech-api',
    title: 'Critical API Vulnerabilities in FinTech Platform',
    industry: 'Banking & Finance',
    service: 'API Security Testing',
    summary:
      'A leading fintech startup engaged ZeroTraceSec to assess their payment processing APIs before a major product launch.',
    results: [
      '23 critical vulnerabilities identified',
      'Broken object-level authorization fixed',
      'Payment flow secured before launch',
      'SOC 2 Type II readiness achieved',
    ],
    image: 'fintech',
  },
  {
    id: 'healthcare-portal',
    title: 'Healthcare Patient Portal Security Overhaul',
    industry: 'Healthcare',
    service: 'Web Application Security',
    summary:
      'A regional healthcare provider needed comprehensive security testing of their patient portal handling sensitive PHI data.',
    results: [
      'HIPAA compliance gaps remediated',
      'Authentication system hardened',
      'Session management vulnerabilities fixed',
      'Zero critical findings post-retest',
    ],
    image: 'healthcare',
  },
  {
    id: 'saas-red-team',
    title: 'Enterprise SaaS Red Team Engagement',
    industry: 'SaaS',
    service: 'Red Teaming',
    summary:
      'A B2B SaaS company with 500+ enterprise clients required a full-scope red team exercise to validate their security posture.',
    results: [
      'Full attack chain demonstrated',
      'Detection gaps identified',
      'Incident response improved',
      'Security awareness training delivered',
    ],
    image: 'saas',
  },
  {
    id: 'ecommerce-pentest',
    title: 'E-Commerce Platform Penetration Test',
    industry: 'E-Commerce',
    service: 'Web Application Security',
    summary:
      'A high-traffic e-commerce platform processing millions in transactions required pre-holiday season security validation.',
    results: [
      'Payment bypass vulnerability found',
      'SQL injection in search fixed',
      'WAF rules optimized',
      'PCI DSS compliance maintained',
    ],
    image: 'ecommerce',
  },
]
