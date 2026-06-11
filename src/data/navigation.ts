import { serviceCategories, agentAI } from './services'

export const servicesDropdown = serviceCategories.map((cat) => ({
  category: cat.title,
  emoji: cat.emoji,
  href: `/services#${cat.id}`,
  items: cat.items.map((item) => ({
    label: item.title,
    href: `/services#${item.id}`,
  })),
}))

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Industries', href: '/industries' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Research', href: '/research' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Research', href: '/research' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    ...serviceCategories.map((cat) => ({
      label: cat.title,
      href: `/services#${cat.id}`,
    })),
    { label: agentAI.title, href: '/services#agent-ai' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Responsible Disclosure', href: '/responsible-disclosure' },
  ],
}

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zero-trace-a31a50415' },
  { label: 'Twitter', href: 'https://twitter.com/zerotracesec' },
  { label: 'GitHub', href: 'https://github.com/zerotracesec' },
]
