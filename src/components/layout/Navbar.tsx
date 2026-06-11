import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { navLinks, servicesDropdown } from '../../data/navigation'
import { agentAI } from '../../data/services'
import Button from '../ui/Button'
import Logo from '../ui/Logo'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/5 bg-background/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Logo height={52} className="transition-opacity hover:opacity-90" />

        <div className="hidden items-center gap-1 lg:flex">
          <Link
            to="/"
            className="rounded-lg px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:text-text-primary"
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services"
              className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:text-text-primary"
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </Link>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 mt-1 w-[680px] -translate-x-1/2 overflow-hidden rounded-xl border border-white/10 bg-background-secondary/95 shadow-2xl backdrop-blur-xl"
                >
                  <div className="grid grid-cols-2 gap-0 p-2">
                    {servicesDropdown.map((group) => (
                      <div key={group.category} className="p-3">
                        <Link
                          to={group.href}
                          className="mb-2 flex items-center gap-2 px-2 py-1 text-xs font-semibold tracking-wider text-accent-primary uppercase hover:text-accent-primary/80"
                        >
                          <span>{group.emoji}</span>
                          {group.category}
                        </Link>
                        <div className="space-y-0.5">
                          {group.items.map((item) => (
                            <Link
                              key={item.href}
                              to={item.href}
                              className="block rounded-lg px-2 py-1.5 text-sm text-text-muted transition-colors hover:bg-white/5 hover:text-text-primary"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/5 bg-accent-primary/5 px-4 py-3">
                    <Link
                      to="/services#agent-ai"
                      className="flex items-center gap-2 text-sm font-medium text-accent-primary hover:text-accent-primary/80"
                    >
                      <span>🤖</span>
                      {agentAI.title} — {agentAI.tagline}
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:text-text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button to="/contact" size="sm">
            Get Assessment
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-text-primary lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[80vh] overflow-y-auto border-t border-white/5 bg-background-secondary/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-6 py-4">
              <Link
                to="/"
                className="block rounded-lg px-4 py-3 text-sm font-medium text-text-muted hover:bg-white/5"
              >
                Home
              </Link>

              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-text-muted hover:bg-white/5"
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-2 space-y-3 overflow-hidden border-l border-white/10 pl-4"
                    >
                      {servicesDropdown.map((group) => (
                        <div key={group.category}>
                          <Link
                            to={group.href}
                            className="mb-1 flex items-center gap-2 px-2 py-1 text-xs font-semibold text-accent-primary"
                          >
                            {group.emoji} {group.category}
                          </Link>
                          {group.items.map((item) => (
                            <Link
                              key={item.href}
                              to={item.href}
                              className="block rounded-lg px-2 py-1.5 text-sm text-text-muted hover:text-accent-primary"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                      <Link
                        to="/services#agent-ai"
                        className="flex items-center gap-2 px-2 py-2 text-sm font-medium text-accent-primary"
                      >
                        🤖 {agentAI.title}
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-text-muted hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4">
                <Button to="/contact" className="w-full">
                  Get Assessment
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
