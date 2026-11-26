import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

import { Nav } from './Nav'
import { Footer } from './Footer'
import { Intro } from './Intro'
import { FAVICON_SVG } from './Logo'
import { CONTACT, type Navigate, type PageKey } from './site'

type Props = {
  current: PageKey
  title: string
  description: string
  section?: string
  intro?: boolean
  onNavigate?: Navigate
  children: React.ReactNode
}

export function SiteShell({ current, title, description, section, intro = false, onNavigate, children }: Props) {
  const navigate: Navigate = onNavigate ?? ((page, s) => {
    if (page === current && s) document.getElementById(s)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })

  // SEO metadata and favicon
  useEffect(() => {
    document.title = `${title} | Steerlink Global Agency Ltd`
    setMeta('description', description)
    let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (!icon) {
      icon = document.createElement('link')
      icon.rel = 'icon'
      document.head.appendChild(icon)
    }
    icon.type = 'image/svg+xml'
    icon.href = `data:image/svg+xml,${encodeURIComponent(FAVICON_SVG)}`
  }, [title, description])

  // Land on the requested section, or the top of the page
  useEffect(() => {
    if (section) {
      const t = window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ block: 'start' }), 30)
      return () => window.clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [current, section])

  return (
    <div className="min-h-full bg-white font-sans text-ink">
      <Intro enabled={intro} />
      <Nav current={current} onNavigate={navigate} />
      <motion.main
        key={current}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.main>
      <Footer onNavigate={navigate} />
      <a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#1F8F55] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(7,27,51,0.5)] transition-transform duration-150 hover:-translate-y-0.5"
        aria-label="Chat with Steerlink on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp us</span>
      </a>
    </div>
  )
}

function setMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.name = name
    document.head.appendChild(el)
  }
  el.content = content
}
