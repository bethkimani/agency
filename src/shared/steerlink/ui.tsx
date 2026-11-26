import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

type BtnProps = {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'gold' | 'outline' | 'outline-dark' | 'ghost'
  arrow?: boolean
  type?: 'button' | 'submit'
  className?: string
}

export function Button({ children, onClick, variant = 'primary', arrow, type = 'button', className = '' }: BtnProps) {
  const styles = {
    primary: 'bg-navy text-white hover:bg-blue',
    gold: 'bg-gold text-navy hover:bg-[#E2B864]',
    outline: 'border border-navy/25 text-navy hover:border-navy',
    'outline-dark': 'border border-white/30 text-white hover:border-white hover:bg-white/5',
    ghost: 'text-teal-ink hover:text-navy px-0',
  }[variant]
  return (
    <button
      type={type}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-[15px] font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] ${styles} ${className}`}
    >
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />}
    </button>
  )
}

export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.3, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  kicker, title, body, tone = 'light', align = 'left',
}: { kicker?: string; title: React.ReactNode; body?: React.ReactNode; tone?: 'light' | 'dark'; align?: 'left' | 'center' }) {
  const dark = tone === 'dark'
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {kicker && (
        <p className={`text-sm font-semibold ${dark ? 'text-teal' : 'text-teal-ink'}`}>{kicker}</p>
      )}
      <h2 className={`mt-3 text-[32px] font-extrabold leading-[1.1] sm:text-[42px] ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {body && <p className={`mt-5 text-[17px] leading-relaxed ${dark ? 'text-on-navy' : 'text-muted'}`}>{body}</p>}
    </div>
  )
}

export function PageHero({
  title, body, image, children, crumb,
}: { title: React.ReactNode; body: React.ReactNode; image?: string; children?: React.ReactNode; crumb: string }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover object-right opacity-60" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#071B33_0%,rgba(7,27,51,0.94)_40%,rgba(7,27,51,0.55)_100%)]" />
        </>
      )}
      <div className="relative mx-auto max-w-[1320px] px-5 py-20 sm:py-24 lg:px-8 lg:py-28">
        <p className="text-sm font-medium text-on-navy">
          Steerlink <span className="mx-2 text-gold">/</span> <span className="text-white">{crumb}</span>
        </p>
        <h1 className="mt-5 max-w-4xl text-[38px] font-extrabold leading-[1.05] text-white sm:text-[54px] lg:text-[64px]">{title}</h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-on-navy sm:text-lg">{body}</p>
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}

export function CtaBand({
  title = 'Ready to build a better customer experience?',
  body = "Let's discuss how Steerlink can help your business reduce operational costs, improve customer satisfaction and access exceptional global talent.",
  primary = 'Request a Proposal', secondary = 'Talk to Our Team', onPrimary, onSecondary,
}: { title?: string; body?: string; primary?: string; secondary?: string; onPrimary?: () => void; onSecondary?: () => void }) {
  return (
    <section className="bg-white px-5 py-20 lg:px-8">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[28px] bg-navy px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="relative grid items-end gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="text-[32px] font-extrabold leading-[1.08] text-white sm:text-[46px]">{title}</h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-on-navy">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Button variant="gold" arrow onClick={onPrimary}>{primary}</Button>
            <Button variant="outline-dark" onClick={onSecondary}>{secondary}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
