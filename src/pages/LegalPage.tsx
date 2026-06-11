import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'

interface LegalPageProps {
  title: string
  path: string
  description: string
  sections: { heading: string; content: string }[]
}

export default function LegalPage({ title, path, description, sections }: LegalPageProps) {
  return (
    <>
      <SEO title={title} description={description} path={path} />

      <section className="pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-4 text-4xl font-bold">{title}</h1>
            <p className="mb-12 text-sm text-text-muted">
              Last updated: June 1, 2026
            </p>

            <div className="space-y-8">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="mb-3 text-xl font-semibold">{section.heading}</h2>
                  <p className="leading-relaxed text-text-muted">{section.content}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export const privacySections = [
  {
    heading: 'Information We Collect',
    content:
      'We collect information you provide directly, such as name, email, company name, and message content when you contact us. We also collect standard web analytics data including IP address, browser type, and pages visited.',
  },
  {
    heading: 'How We Use Your Information',
    content:
      'We use collected information to respond to inquiries, provide security services, improve our website, and communicate about our services. We do not sell your personal information to third parties.',
  },
  {
    heading: 'Data Security',
    content:
      'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.',
  },
  {
    heading: 'Contact Us',
    content:
      'For privacy-related inquiries, contact us at privacy@zerotracesec.com.',
  },
]

export const termsSections = [
  {
    heading: 'Acceptance of Terms',
    content:
      'By accessing and using the ZeroTraceSec website and services, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.',
  },
  {
    heading: 'Services',
    content:
      'ZeroTraceSec provides offensive security services including penetration testing, red teaming, and security consulting. All engagements are governed by separate statements of work and rules of engagement.',
  },
  {
    heading: 'Intellectual Property',
    content:
      'All content on this website, including text, graphics, logos, and software, is the property of ZeroTraceSec and protected by applicable intellectual property laws.',
  },
  {
    heading: 'Limitation of Liability',
    content:
      'ZeroTraceSec shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our website or services.',
  },
]

export const disclosureSections = [
  {
    heading: 'Reporting Vulnerabilities',
    content:
      'We appreciate responsible disclosure of security vulnerabilities. If you discover a security issue in our systems, please report it to security@zerotracesec.com with detailed reproduction steps.',
  },
  {
    heading: 'Scope',
    content:
      'This policy covers all ZeroTraceSec-owned web properties, APIs, and infrastructure. Please do not test systems belonging to our clients without explicit authorization.',
  },
  {
    heading: 'Guidelines',
    content:
      'Do not access, modify, or delete data belonging to others. Do not perform denial of service attacks. Provide reasonable time for us to remediate before public disclosure. We aim to acknowledge reports within 48 hours.',
  },
  {
    heading: 'Recognition',
    content:
      'We maintain a security hall of fame for researchers who responsibly disclose valid vulnerabilities. With your permission, we will acknowledge your contribution.',
  },
]
