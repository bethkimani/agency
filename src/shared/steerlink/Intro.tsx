import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { LogoMark } from './Logo'

let shownThisSession = false

/** Branded introduction: plays once per session, ~1.6s, skipped for reduced motion. */
export function Intro({ enabled }: { enabled: boolean }) {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(() => enabled && !shownThisSession)

  useEffect(() => {
    if (!visible) return
    shownThisSession = true
    const t = window.setTimeout(() => setVisible(false), reduce ? 250 : 1700)
    return () => window.clearTimeout(t)
  }, [visible, reduce])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="status"
          aria-label="Loading Steerlink Global Agency"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy px-6 text-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="relative"
          >
            <motion.span
              aria-hidden
              className="absolute -inset-5 rounded-full"
              animate={reduce ? undefined : {
                boxShadow: [
                  '0 0 0px 0px rgba(214,166,75,0)',
                  '0 0 60px 6px rgba(214,166,75,0.35)',
                  '0 0 60px 6px rgba(17,184,176,0.35)',
                ],
              }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
            <LogoMark className="relative h-24 w-24 sm:h-28 sm:w-28" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="mt-8 font-display text-sm font-bold tracking-[0.28em] text-white sm:text-base"
          >
            STEERLINK GLOBAL AGENCY LTD
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="mt-3 text-sm text-on-navy"
          >
            Connecting Global Businesses to Exceptional Talent.
          </motion.p>

          <div className="mt-10 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0 : 1.5, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
