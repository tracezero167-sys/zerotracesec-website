import {
  Landmark,
  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Layers,
  Building2,
  type LucideIcon,
} from 'lucide-react'

export interface Industry {
  id: string
  title: string
  description: string
  icon: LucideIcon
  challenges: string[]
}

export const industries: Industry[] = [
  {
    id: 'banking',
    title: 'Banking & Finance',
    description:
      'Protect sensitive financial data and meet regulatory requirements with rigorous security assessments tailored for the financial sector.',
    icon: Landmark,
    challenges: [
      'PCI DSS Compliance',
      'Fraud Prevention',
      'Transaction Security',
      'Regulatory Requirements',
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Safeguard patient data and medical systems with HIPAA-aligned security testing for healthcare applications and infrastructure.',
    icon: HeartPulse,
    challenges: [
      'HIPAA Compliance',
      'Patient Data Protection',
      'Medical Device Security',
      'EHR System Security',
    ],
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Secure student information systems, learning platforms, and campus networks against evolving cyber threats.',
    icon: GraduationCap,
    challenges: [
      'FERPA Compliance',
      'Student Data Privacy',
      'Campus Network Security',
      'LMS Platform Security',
    ],
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    description:
      'Protect customer payment data and prevent fraud with comprehensive security testing for online retail platforms.',
    icon: ShoppingCart,
    challenges: [
      'Payment Gateway Security',
      'Customer Data Protection',
      'Fraud Detection',
      'Platform Scalability',
    ],
  },
  {
    id: 'saas',
    title: 'SaaS',
    description:
      'Ensure your SaaS platform meets enterprise security standards with multi-tenant security assessments and API testing.',
    icon: Layers,
    challenges: [
      'Multi-Tenant Security',
      'API Security',
      'SOC 2 Readiness',
      'Data Isolation',
    ],
  },
  {
    id: 'government',
    title: 'Government',
    description:
      'Meet stringent government security requirements with assessments aligned to NIST, FedRAMP, and other federal standards.',
    icon: Building2,
    challenges: [
      'NIST Framework Alignment',
      'FedRAMP Requirements',
      'Citizen Data Protection',
      'Critical Infrastructure',
    ],
  },
]
