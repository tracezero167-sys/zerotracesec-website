import { Link } from 'react-router-dom'
import { footerLinks } from '../../data/navigation'
import { LinkedInIcon, TwitterIcon, GitHubIcon } from '../ui/SocialIcons'
import Logo from '../ui/Logo'

const socialIcons = [
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/zero-trace-a31a50415', label: 'LinkedIn' },
  { icon: TwitterIcon, href: 'https://twitter.com/zerotracesec', label: 'Twitter' },
  { icon: GitHubIcon, href: 'https://github.com/tracezero167-sys', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Logo height={56} />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              Attack. Assess. Secure. We help organizations identify vulnerabilities,
              build secure digital products, and strengthen their entire security posture.
            </p>
            <div className="mt-6 flex gap-3">
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-text-muted transition-all hover:border-accent-primary/30 hover:text-accent-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-text-primary uppercase">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-accent-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-text-primary uppercase">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-accent-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-text-primary uppercase">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-accent-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className="text-sm text-text-muted">tracezero167@gmail.com</p>
              <p className="mt-1 text-sm text-text-muted">+91 93031 06828</p>
              <p className="mt-1">
                <a
                  href="https://github.com/tracezero167-sys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent-primary hover:underline"
                >
                  github.com/tracezero167-sys
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} ZeroTraceSec. All rights reserved.
          </p>
          <p className="font-mono text-xs text-text-muted">
            Attack. Assess. Secure.
          </p>
        </div>
      </div>
    </footer>
  )
}
