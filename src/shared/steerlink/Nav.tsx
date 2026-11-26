import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'

import { Logo } from './Logo'
import { SERVICES, type Navigate, type PageKey } from './site'

const LINKS: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About Us' },
  { key: 'services', label: 'Services' },
  { key: 'industries', label: 'Industries' },
  { key: 'recruitment', label: 'Recruitment' },
  { key: 'careers', label: 'Careers' },
  { key: 'contact', label: 'Contact' },
]

export function Nav({ current, onNavigate }: { current: PageKey; onNavigate: Navigate }) {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (page: PageKey, section?: string) => {
    setOpen(false)
    setMenu(false)
    onNavigate(page, section)
  }

  return (
    <header className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-[border-color,box-shadow] duration-200 ${scrolled ? 'border-line shadow-[0_6px_24px_-12px_rgba(7,27,51,0.25)]' : 'border-transparent'}`}>
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 lg:px-8">
        <button onClick={() => go('home')} className="shrink-0" aria-label="Steerlink home">
          <Logo />
        </button>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {LINKS.map((l) =>
            l.key === 'services' ? (
              <div
                key={l.key}
                className="relative"
                onMouseEnter={() => { window.clearTimeout(closeTimer.current); setOpen(true) }}
                onMouseLeave={() => { closeTimer.current = window.setTimeout(() => setOpen(false), 120) }}
              >
                <button
                  onClick={() => setOpen((o) => !o)}
                  aria-expanded={open}
                  className={`flex items-center gap-1 rounded-md px-3 py-2 text-[14.5px] font-medium transition-colors duration-150 hover:text-navy ${current === 'services' ? 'text-navy' : 'text-muted'}`}
                >
                  Services
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute left-1/2 top-full z-50 mt-2 w-[620px] -translate-x-1/2 origin-top rounded-2xl border border-line bg-white p-3 shadow-[0_24px_60px_-20px_rgba(7,27,51,0.35)]"
                    >
                      <div className="grid grid-cols-2 gap-1">
                        {SERVICES.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => go('services', s.id)}
                            className="flex items-start gap-3 rounded-xl p-3 text-left transition-colors duration-150 hover:bg-mist"
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-teal">
                              <s.icon className="h-[18px] w-[18px]" />
                            </span>
                            <span>
                              <span className="block text-[14px] font-semibold text-navy">{s.title}</span>
                              <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-muted">{s.short}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center justify-between rounded-xl bg-mist px-4 py-3">
                        <span className="text-[13px] text-muted">See how we design, staff and launch your team.</span>
                        <button onClick={() => go('how')} className="flex items-center gap-1 text-[13px] font-semibold text-teal-ink hover:text-navy">
                          How it works <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                key={l.key}
                onClick={() => go(l.key)}
                aria-current={current === l.key ? 'page' : undefined}
                className={`relative rounded-md px-3 py-2 text-[14.5px] font-medium transition-colors duration-150 hover:text-navy ${current === l.key ? 'text-navy' : 'text-muted'}`}
              >
                {l.label}
                {current === l.key && <span className="absolute inset-x-3 -bottom-[17px] h-[2px] bg-teal" />}
              </button>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <button onClick={() => go('recruitment', 'employers')} className="whitespace-nowrap rounded-full border border-navy/20 px-4 py-2.5 text-[14px] font-semibold text-navy transition-colors duration-150 hover:border-navy">
            Partner With Us
          </button>
          <button onClick={() => go('contact', 'proposal')} className="whitespace-nowrap rounded-full bg-navy px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-blue">
            Request a Proposal
          </button>
        </div>

        <button onClick={() => setMenu(true)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy xl:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-navy xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex h-[76px] items-center justify-between px-5">
              <Logo tone="dark" />
              <button onClick={() => setMenu(false)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 pb-8">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {LINKS.map((l) => (
                  <li key={l.key}>
                    <button onClick={() => go(l.key)} className={`flex w-full items-center justify-between py-4 font-display text-xl font-semibold ${current === l.key ? 'text-teal' : 'text-white'}`}>
                      {l.label}
                      <ArrowRight className="h-4 w-4 opacity-60" />
                    </button>
                    {l.key === 'services' && (
                      <div className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                        {SERVICES.map((s) => (
                          <button key={s.id} onClick={() => go('services', s.id)} className="flex items-center gap-2 py-1.5 text-left text-[14px] text-on-navy">
                            <s.icon className="h-4 w-4 text-teal" /> {s.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
                <li>
                  <button onClick={() => go('how')} className="flex w-full items-center justify-between py-4 font-display text-xl font-semibold text-white">
                    How It Works <ArrowRight className="h-4 w-4 opacity-60" />
                  </button>
                </li>
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <button onClick={() => go('contact', 'proposal')} className="rounded-full bg-gold py-3.5 font-semibold text-navy">Request a Proposal</button>
                <button onClick={() => go('recruitment', 'employers')} className="rounded-full border border-white/25 py-3.5 font-semibold text-white">Partner With Us</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
