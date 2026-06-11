import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  path?: string
  type?: string
}

const SITE_URL = 'https://zerotracesec.com'
const DEFAULT_TITLE = 'ZeroTraceSec | Attack. Assess. Secure.'
const DEFAULT_DESCRIPTION =
  'ZeroTraceSec offers cybersecurity, web development, IT solutions, consulting, and Agnt AI automation for modern businesses. Secure before attackers strike.'

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '',
  type = 'website',
}: SEOProps) {
  const fullTitle = title ? `${title} | ZeroTraceSec` : DEFAULT_TITLE
  const url = `${SITE_URL}${path}`

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ZeroTraceSec',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: DEFAULT_DESCRIPTION,
    slogan: 'Attack. Assess. Secure.',
    sameAs: [
      'https://www.linkedin.com/in/zero-trace-a31a50415',
      'https://twitter.com/zerotracesec',
      'https://github.com/zerotracesec',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'tracezero167@gmail.com',
    },
    areaServed: 'Worldwide',
    serviceType: [
      'Cybersecurity Services',
      'Web Development',
      'IT & Technical Solutions',
      'Consulting',
      'Agnt AI',
    ],
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="ZeroTraceSec" />
      <meta property="og:image" content={`${SITE_URL}/favicon.svg`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      <meta name="robots" content="index, follow" />
      <meta name="author" content="ZeroTraceSec" />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  )
}
