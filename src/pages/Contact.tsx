import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MessageCircle, MapPin, Send } from 'lucide-react'
import { LinkedInIcon, GitHubIcon } from '../components/ui/SocialIcons'
import SEO from '../components/seo/SEO'
import Button from '../components/ui/Button'
import ScrollReveal from '../components/ui/ScrollReveal'
import { serviceCategories, agentAI } from '../data/services'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'tracezero167@gmail.com',
    href: 'mailto:tracezero167@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 93031 06828',
    href: 'tel:+919303106828',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 93031 06828',
    href: 'https://wa.me/919303106828',
  },
  {
    icon: GitHubIcon,
    label: 'GitHub',
    value: 'tracezero167-sys',
    href: 'https://github.com/tracezero167-sys',
  },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    value: 'ZeroTraceSec',
    href: 'https://www.linkedin.com/in/zero-trace-a31a50415',
  },
]

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const subject = encodeURIComponent('ZeroTraceSec Contact Form Submission')
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nCompany: ${formState.company}\nService: ${formState.service}\nMessage: ${formState.message}`
    )

    window.location.href = `mailto:tracezero167@gmail.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with ZeroTraceSec for penetration testing, red teaming, and security consulting services."
        path="/contact"
      />

      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-primary/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="mb-4 inline-block font-mono text-sm tracking-wider text-accent-primary uppercase">
              Contact
            </span>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Let&apos;s Secure Your{' '}
              <span className="gradient-text">Infrastructure</span>
            </h1>
            <p className="text-lg leading-relaxed text-text-muted md:text-xl">
              Ready to strengthen your security posture? Reach out for a free consultation
              and scoping discussion.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="mb-6 text-2xl font-bold">Get In Touch</h2>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="glass-card glass-card-hover flex items-center gap-4 rounded-xl p-4"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-primary/10">
                        <item.icon className="h-5 w-5 text-accent-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">{item.label}</p>
                        <p className="text-sm font-medium">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-8 flex items-start gap-3 text-sm text-text-muted">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                  <div>
                    <p className="font-medium text-text-primary">Headquarters</p>
                    <p>123 Security Boulevard, Suite 400</p>
                    <p>San Francisco, CA 94105</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-3">
              <ScrollReveal delay={0.1}>
                <div className="glass-card rounded-2xl p-8">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 text-center"
                    >
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent-secondary/10">
                        <Send className="h-8 w-8 text-accent-secondary" />
                      </div>
                      <h3 className="mb-2 text-xl font-bold">Message Sent!</h3>
                      <p className="text-text-muted">
                        Thank you for reaching out. Our team will get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="mb-2 block text-sm font-medium">
                            Full Name *
                          </label>
                          <input
                            id="name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            className="w-full rounded-lg border border-white/10 bg-background/50 px-4 py-3 text-sm transition-colors focus:border-accent-primary/50 focus:outline-none"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="mb-2 block text-sm font-medium">
                            Email Address *
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            className="w-full rounded-lg border border-white/10 bg-background/50 px-4 py-3 text-sm transition-colors focus:border-accent-primary/50 focus:outline-none"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="company" className="mb-2 block text-sm font-medium">
                          Company
                        </label>
                        <input
                          id="company"
                          type="text"
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          className="w-full rounded-lg border border-white/10 bg-background/50 px-4 py-3 text-sm transition-colors focus:border-accent-primary/50 focus:outline-none"
                          placeholder="Your Company"
                        />
                      </div>

                      <div>
                        <label htmlFor="service" className="mb-2 block text-sm font-medium">
                          Service Interested In
                        </label>
                        <select
                          id="service"
                          value={formState.service}
                          onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                          className="w-full rounded-lg border border-white/10 bg-background/50 px-4 py-3 text-sm transition-colors focus:border-accent-primary/50 focus:outline-none"
                        >
                          <option value="">Select a service</option>
                          {serviceCategories.map((cat) => (
                            <optgroup key={cat.id} label={`${cat.emoji} ${cat.title}`}>
                              {cat.items.map((item) => (
                                <option key={item.id} value={item.id}>
                                  {item.title}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                          <optgroup label="🤖 AI Solutions">
                            <option value="agent-ai">{agentAI.title}</option>
                          </optgroup>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-medium">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={5}
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          className="w-full resize-none rounded-lg border border-white/10 bg-background/50 px-4 py-3 text-sm transition-colors focus:border-accent-primary/50 focus:outline-none"
                          placeholder="Tell us about your security needs..."
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>

          <ScrollReveal delay={0.2}>
            <div className="mt-12 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="ZeroTraceSec Office Location"
                src="https://maps.google.com/maps?q=San+Francisco,+CA&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-80 w-full grayscale invert"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
