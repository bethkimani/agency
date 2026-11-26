import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Languages, Headphones, Users } from 'lucide-react'

import { SiteShell } from '../shared/steerlink/SiteShell'
import { Button, Reveal, SectionHeading, CtaBand } from '../shared/steerlink/ui'
import { WorldMap, MARKETS } from '../shared/steerlink/WorldMap'
import { IMAGES, SERVICES, WHY, HOME_INDUSTRIES, PROCESS, type Navigate } from '../shared/steerlink/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate; section?: string }

export default function Home(props: Props) {
  const { intro, headline, section, onNavigate } = { ...args, ...props }
  const go: Navigate = (p, s) => onNavigate?.(p, s)

  return (
    <SiteShell
      current="home"
      title="Global Customer Experience, BPO & Recruitment"
      description="Steerlink Global Agency Ltd is a Kenya-based outsourcing partner for customer experience, multilingual support, BPO and recruitment."
      intro={intro}
      section={section}
      onNavigate={onNavigate}
    >
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-0 h-[720px] w-[900px] bg-[radial-gradient(closest-side,rgba(17,184,176,0.14),transparent)]"
          animate={{ x: [0, -40, 0], y: [0, 24, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-16">
          <div>
            <p className="text-sm font-semibold text-teal-ink">Global Customer Experience · BPO Outsourcing · Recruitment & Workforce Solutions</p>
            <h1 className="mt-5 text-[42px] font-extrabold leading-[1.02] text-navy sm:text-[58px] xl:text-[68px]">
              {headline === 'tagline' ? (
                <>Connecting Global Businesses to <span className="text-teal-ink">Exceptional Talent.</span></>
              ) : (
                <>Your Global Workforce. Our Expertise. <span className="relative whitespace-nowrap text-teal-ink">Your Success.<span aria-hidden className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-gold" /></span></>
              )}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              Steerlink Global Agency Ltd helps businesses worldwide operate smarter, serve customers better and grow faster through reliable outsourcing, multilingual customer experience solutions and strategic workforce recruitment.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              Headquartered in Kenya, we connect international businesses with skilled, professional and cost-effective talent.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button arrow onClick={() => go('services')}>Explore Our Services</Button>
              <Button variant="outline" onClick={() => go('contact', 'proposal')}>Request a Consultation</Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-mist sm:aspect-[5/5] lg:aspect-[4/5]">
              <img src={IMAGES.hero} alt="Steerlink customer experience professionals with headsets supporting customers in a modern contact centre" className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgba(7,27,51,0.55),transparent)]" />
            </div>
            <FloatingLabel className="left-3 top-8 sm:-left-6" delay={0.2} icon={<Headphones className="h-4 w-4" />} text="Customer Experience" />
            <FloatingLabel className="right-3 top-1/3 sm:-right-5" delay={0.3} icon={<Languages className="h-4 w-4" />} text="English & French Support" />
            <FloatingLabel className="bottom-8 left-3 sm:-left-8" delay={0.4} icon={<Users className="h-4 w-4" />} text="Recruitment & Workforce" />
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="border-y border-line bg-mist">
        <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <SectionHeading kicker="Why businesses choose Steerlink" title="A partner built for international service." body="We combine Kenyan talent, careful recruitment and flexible delivery models so you can grow your customer operations without growing your overheads." />
            <div className="grid gap-x-10 sm:grid-cols-2">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.05} className="border-t border-navy/15 py-7">
                  <w.icon className="h-6 w-6 text-teal-ink" />
                  <h3 className="mt-4 text-xl font-bold text-navy">{w.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading kicker="Our core services" title="Everything your customer operation needs, under one partner." />
          <Button variant="outline" arrow onClick={() => go('services')}>All services</Button>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.04} className="h-full">
              <button
                onClick={() => go('services', s.id)}
                className="group flex h-full w-full flex-col rounded-3xl border border-line bg-white p-7 text-left transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-1 hover:border-teal-ink/40 hover:shadow-[0_24px_50px_-28px_rgba(7,27,51,0.45)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-teal transition-colors duration-200 group-hover:bg-teal group-hover:text-navy">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-[21px] font-bold leading-snug text-navy">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.short}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-7 text-sm font-semibold text-teal-ink">
                  Learn more <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GLOBAL ADVANTAGE */}
      <section className="bg-navy">
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-24 lg:grid-cols-[1fr_1.35fr] lg:px-8">
          <div>
            <SectionHeading
              tone="dark"
              kicker="Our global advantage"
              title="African talent. Global service standards."
              body="Kenya has a large, well-educated workforce with strong spoken and written English and a growing professional services sector. From Nairobi, Steerlink recruits and trains people to the standards international customers expect."
            />
            <p className="mt-5 text-[17px] leading-relaxed text-on-navy">
              We are developing English and French support capabilities, so businesses serving customers in both languages can work with one outsourcing partner.
            </p>
            <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-7">
              {MARKETS.map((m) => (
                <li key={m.name} className="flex items-center gap-2.5 text-[15px] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" /> {m.name}
                </li>
              ))}
              <li className="flex items-center gap-2.5 text-[15px] font-semibold text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Kenya (HQ)
              </li>
            </ul>
          </div>
          <div className="rounded-3xl bg-navy-800 p-4 ring-1 ring-white/5 sm:p-8">
            <WorldMap />
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading kicker="Industries we serve" title="Specialist support for the sectors that rely on service." />
          <Button variant="outline" arrow onClick={() => go('industries')}>Explore industries</Button>
        </div>
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-line sm:grid-cols-2 lg:grid-cols-4">
          {HOME_INDUSTRIES.map((ind) => (
            <button
              key={ind.title}
              onClick={() => go('industries')}
              className="group flex items-center justify-between gap-4 border-b border-r border-line p-6 text-left transition-colors duration-150 hover:bg-mist"
            >
              <span className="flex items-center gap-4">
                <ind.icon className="h-6 w-6 shrink-0 text-teal-ink" />
                <span className="font-display text-[16px] font-bold text-navy">{ind.title}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-mist">
        <div className="mx-auto max-w-[1320px] px-5 py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading kicker="How it works" title="From first conversation to a fully running team." />
            <Button variant="outline" arrow onClick={() => go('how')}>See the full process</Button>
          </div>
          <div className="relative mt-14 grid gap-10 lg:grid-cols-5 lg:gap-6">
            <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-navy/15 lg:block" />
            {PROCESS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="relative flex gap-5 lg:block">
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-gold ring-8 ring-mist">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy lg:mt-6">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.short}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand onPrimary={() => go('contact', 'proposal')} onSecondary={() => go('contact')} />
    </SiteShell>
  )
}

export const args = {
  intro: false,
  headline: 'workforce',
}

export const argTypes = {
  intro: { control: 'boolean' },
  headline: { control: 'radio', options: ['workforce', 'tagline'] },
}

function FloatingLabel({ className, icon, text, delay }: { className: string; icon: React.ReactNode; text: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: [0.23, 1, 0.32, 1] }}
      className={`absolute flex items-center gap-2.5 rounded-full bg-white/95 py-2 pl-2 pr-4 text-[13.5px] font-semibold text-navy shadow-[0_16px_40px_-16px_rgba(7,27,51,0.45)] backdrop-blur ${className}`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-teal">{icon}</span>
      <span className="whitespace-nowrap">{text}</span>
    </motion.div>
  )
}
