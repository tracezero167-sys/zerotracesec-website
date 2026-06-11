import {
  Shield,
  Globe,
  Wrench,
  Briefcase,
  Bot,
  type LucideIcon,
} from 'lucide-react'

export interface ServiceItem {
  id: string
  title: string
  description: string
}

export interface ServiceCategory {
  id: string
  title: string
  emoji: string
  description: string
  icon: LucideIcon
  accent: 'primary' | 'secondary'
  items: ServiceItem[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Services',
    emoji: '🔐',
    description:
      'Protect your digital assets with professional vulnerability assessments, penetration testing, audits, and security consulting.',
    icon: Shield,
    accent: 'primary',
    items: [
      {
        id: 'vulnerability-assessment',
        title: 'Vulnerability Assessment',
        description:
          'Systematic identification and prioritization of security weaknesses across your infrastructure and applications.',
      },
      {
        id: 'web-app-security',
        title: 'Web Application Security Testing',
        description:
          'In-depth testing of web apps for OWASP Top 10 vulnerabilities, authentication flaws, and business logic issues.',
      },
      {
        id: 'network-security',
        title: 'Network Security Assessment',
        description:
          'External and internal network evaluations to uncover misconfigurations, weak credentials, and exposure risks.',
      },
      {
        id: 'security-audit',
        title: 'Security Audit',
        description:
          'Comprehensive review of security controls, policies, and configurations against industry standards.',
      },
      {
        id: 'security-consulting',
        title: 'Security Consulting',
        description:
          'Strategic advisory on security architecture, compliance, risk management, and program development.',
      },
      {
        id: 'security-awareness',
        title: 'Security Awareness Guidance',
        description:
          'Employee training and guidance programs to build a security-conscious culture within your organization.',
      },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    emoji: '🌐',
    description:
      'Modern, responsive websites built for businesses, institutions, and professionals — from landing pages to full redesigns.',
    icon: Globe,
    accent: 'secondary',
    items: [
      {
        id: 'business-websites',
        title: 'Business Websites',
        description:
          'Professional corporate websites that establish credibility and convert visitors into customers.',
      },
      {
        id: 'school-college-websites',
        title: 'School & College Websites',
        description:
          'Educational institution websites with admissions info, portals, events, and parent communication features.',
      },
      {
        id: 'portfolio-websites',
        title: 'Portfolio Websites',
        description:
          'Stunning personal and professional portfolios to showcase your work, skills, and achievements.',
      },
      {
        id: 'landing-pages',
        title: 'Landing Pages',
        description:
          'High-converting landing pages optimized for campaigns, product launches, and lead generation.',
      },
      {
        id: 'website-redesign',
        title: 'Website Redesign',
        description:
          'Transform outdated websites into modern, fast, and mobile-friendly digital experiences.',
      },
      {
        id: 'website-maintenance',
        title: 'Website Maintenance & Support',
        description:
          'Ongoing updates, security patches, performance monitoring, and technical support for your website.',
      },
    ],
  },
  {
    id: 'it-technical',
    title: 'IT & Technical Solutions',
    emoji: '🛠️',
    description:
      'Hands-on technical support, research, documentation, and deployment services to keep your systems running smoothly.',
    icon: Wrench,
    accent: 'primary',
    items: [
      {
        id: 'technical-research',
        title: 'Technical Research',
        description:
          'In-depth research on technologies, tools, and solutions tailored to your business requirements.',
      },
      {
        id: 'digital-documentation',
        title: 'Digital Documentation',
        description:
          'Clear, structured technical documentation for systems, processes, APIs, and internal knowledge bases.',
      },
      {
        id: 'system-troubleshooting',
        title: 'System Troubleshooting',
        description:
          'Diagnosis and resolution of technical issues across servers, networks, applications, and integrations.',
      },
      {
        id: 'website-deployment',
        title: 'Website Deployment & Configuration',
        description:
          'End-to-end website hosting setup, DNS configuration, SSL, CI/CD pipelines, and production deployment.',
      },
    ],
  },
  {
    id: 'consulting',
    title: 'Consulting',
    emoji: '📋',
    description:
      'Expert guidance on cybersecurity strategy, technology decisions, and building a strong digital presence.',
    icon: Briefcase,
    accent: 'secondary',
    items: [
      {
        id: 'cybersecurity-consulting',
        title: 'Cybersecurity Consulting',
        description:
          'Advisory on security posture, threat modeling, compliance frameworks, and incident response planning.',
      },
      {
        id: 'technology-consulting',
        title: 'Technology Consulting',
        description:
          'Guidance on technology stack selection, architecture decisions, and digital transformation initiatives.',
      },
      {
        id: 'digital-presence-consulting',
        title: 'Digital Presence Consulting',
        description:
          'Strategy for online branding, SEO, social presence, and maximizing your digital footprint.',
      },
    ],
  },
]

export const agentAI = {
  id: 'agent-ai',
  title: 'Agnt AI',
  tagline: 'Intelligent Automation for Modern Businesses',
  description:
    'Agnt AI is our proprietary AI agent platform that automates workflows, enhances customer support, and delivers intelligent insights — tailored for security-conscious organizations.',
  icon: Bot,
  features: [
    {
      title: 'AI-Powered Automation',
      description: 'Automate repetitive tasks, data processing, and workflow orchestration with intelligent agents.',
    },
    {
      title: 'Smart Customer Support',
      description: 'Deploy AI chatbots and support agents that understand context and resolve queries 24/7.',
    },
    {
      title: 'Security-First Design',
      description: 'Built with enterprise-grade security, data privacy controls, and audit logging from day one.',
    },
    {
      title: 'Custom Agent Development',
      description: 'We build custom AI agents tailored to your business processes, APIs, and data sources.',
    },
    {
      title: 'Integration Ready',
      description: 'Seamlessly connects with your existing tools — CRM, helpdesk, databases, and cloud services.',
    },
    {
      title: 'Analytics & Insights',
      description: 'Real-time dashboards and AI-driven insights to optimize operations and decision-making.',
    },
  ],
}

export const allServices = serviceCategories.flatMap((cat) =>
  cat.items.map((item) => ({
    ...item,
    categoryId: cat.id,
    categoryTitle: cat.title,
    href: `/services#${item.id}`,
  }))
)
