import React, { useState } from 'react'
import { Linkedin, Facebook, Instagram, ArrowRight, Info } from 'lucide-react'

import { Logo } from './Logo'
import { CONTACT, type Navigate, type PageKey } from './site'

type Link = { label: string; page: PageKey; section?: string }

const COLUMNS: { title: string; links: Link[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', page: 'about' },
      { label: 'Our Mission', page: 'about', section: 'mission' },
      { label: 'Our Vision', page: 'about', section: 'mission' },
      { label: 'How It Works', page: 'how' },
      { label: 'Contact', page: 'contact' },
    ],
  },
  {
    title: 'Outsourcing',
    links: [
      { label: 'Customer Experience', page: 'services', section: 'cx' },
      { label: 'Contact Centre', page: 'services', section: 'cx' },
      { label: 'BPO Services', page: 'services', section: 'bpo' },
      { label: 'Multilingual Support', page: 'services', section: 'multilingual' },
      { label: 'Virtual Assistance', page: 'services', section: 'va' },
    ],
  },
  {
    title: 'Recruitment',
    links: [
      { label: 'Employer Services', page: 'recruitment', section: 'employers' },
      { label: 'Local Recruitment', page: 'services', section: 'recruitment' },
      { label: 'International Recruitment', page: 'services', section: 'recruitment' },
      { label: 'Careers', page: 'careers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', page: 'trust', section: 'privacy' },
      { label: 'Cookie Policy', page: 'trust', section: 'cookies' },
      { label: 'Terms and Conditions', page: 'trust', section: 'terms' },
      { label: 'Data Protection', page: 'trust' },
    ],
  },
]

export function Footer({ onNavigate }: { onNavigate: Navigate }) {
  const [email, setEmail] = useState('')
  const [noted, setNoted] = useState(false)

  return (
    <footer className="bg-navy text-on-navy">
      <div className="mx-auto max-w-[1320px] px-5 pt-16 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.1fr_2fr]">
          <div className="max-w-sm">
            <Logo tone="dark" />
            <p className="mt-5 font-display text-lg font-semibold leading-snug text-white">
              Connecting Global Businesses to Exceptional Talent.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Outsourcing, multilingual customer experience and workforce solutions, headquartered in {CONTACT.city}.
            </p>

            <form
              className="mt-8"
              onSubmit={(e) => { e.preventDefault(); if (email) setNoted(true) }}
            >
              <label htmlFor="newsletter" className="text-sm font-semibold text-white">Insights newsletter</label>
              <div className="mt-2 flex rounded-full bg-white/5 p-1 ring-1 ring-white/15 focus-within:ring-teal">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setNoted(false) }}
                  placeholder="you@company.com"
                  className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-on-navy/60 focus:outline-none"
                />
                <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal text-navy transition-colors duration-150 hover:bg-white" aria-label="Subscribe">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {noted && (
                <p className="mt-3 flex gap-2 text-xs leading-relaxed text-on-navy">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  Newsletter sign-up isn't connected to a mailing service yet, so your address has not been stored.
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[13px] font-semibold tracking-wide text-gold">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <button onClick={() => onNavigate(l.page, l.section)} className="text-left text-sm transition-colors duration-150 hover:text-white">
                        {l.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 py-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} STEERLINK GLOBAL AGENCY LTD. Registered in Kenya. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {[
              { href: CONTACT.linkedin, icon: Linkedin, label: 'LinkedIn' },
              { href: CONTACT.facebook, icon: Facebook, label: 'Facebook' },
              { href: CONTACT.instagram, icon: Instagram, label: 'Instagram' },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-white/15 transition-colors duration-150 hover:bg-white hover:text-navy">
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
