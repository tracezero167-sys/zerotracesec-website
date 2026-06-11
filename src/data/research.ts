export interface ResearchArticle {
  id: string
  title: string
  category: string
  excerpt: string
  date: string
  readTime: string
}

export const researchArticles: ResearchArticle[] = [
  {
    id: 'jwt-attacks',
    title: 'Advanced JWT Attack Vectors in Modern APIs',
    category: 'Vulnerability Analysis',
    excerpt:
      'An in-depth analysis of JWT implementation flaws including algorithm confusion, key injection, and token replay attacks found in production APIs.',
    date: '2026-05-15',
    readTime: '12 min read',
  },
  {
    id: 'cloud-misconfig',
    title: 'Top 10 AWS Misconfigurations Leading to Data Breaches',
    category: 'Cloud Security',
    excerpt:
      'Our research team analyzed 200+ cloud security assessments to identify the most common and impactful AWS misconfigurations.',
    date: '2026-04-28',
    readTime: '15 min read',
  },
  {
    id: 'mobile-storage',
    title: 'Insecure Data Storage Patterns in Mobile Applications',
    category: 'Mobile Security',
    excerpt:
      'A comprehensive guide to identifying and exploiting insecure data storage in iOS and Android applications during penetration tests.',
    date: '2026-04-10',
    readTime: '10 min read',
  },
  {
    id: 'api-auth',
    title: 'API Authorization Testing Methodology',
    category: 'Security Guide',
    excerpt:
      'A systematic approach to testing authorization controls in REST and GraphQL APIs, with practical testing techniques and tools.',
    date: '2026-03-22',
    readTime: '18 min read',
  },
  {
    id: 'ssrf-chains',
    title: 'SSRF to RCE: Chaining Vulnerabilities in Cloud Environments',
    category: 'Vulnerability Analysis',
    excerpt:
      'How Server-Side Request Forgery vulnerabilities can be chained with cloud metadata services to achieve remote code execution.',
    date: '2026-03-05',
    readTime: '14 min read',
  },
  {
    id: 'zero-trust',
    title: 'Implementing Zero Trust Architecture: A Practical Guide',
    category: 'Security Guide',
    excerpt:
      'Step-by-step guidance for organizations transitioning to zero trust security models, based on real-world implementation experience.',
    date: '2026-02-18',
    readTime: '20 min read',
  },
]
