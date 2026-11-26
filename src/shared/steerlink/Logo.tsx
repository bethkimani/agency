import React from 'react'

/** Flat, scalable rendering of the Steerlink circular emblem. */
export function LogoMark({ className = 'h-10 w-10', title = 'Steerlink Global Agency Ltd' }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title}>
      <circle cx="50" cy="50" r="47.5" fill="#FFFFFF" stroke="#D6A64B" strokeWidth="2" />
      <circle cx="50" cy="50" r="43" fill="none" stroke="#071B33" strokeWidth="5" />
      <path d="M50 8.6 A41.4 41.4 0 0 1 91.4 50" fill="none" stroke="#D6A64B" strokeWidth="1.4" />
      <path d="M50 91.4 A41.4 41.4 0 0 1 8.6 50" fill="none" stroke="#D6A64B" strokeWidth="1.4" />
      <path d="M64 16 C38 13 17 31 17.5 54 C18 67 27 75 42 77 C29 70 24.5 60 25.5 50 C27 32 42 20 64 16 Z" fill="#11B8B0" />
      <circle cx="64" cy="29" r="8" fill="#123B63" />
      <path d="M28 66 C27 52 39 39 51 39.5 C59 40 63 46 71 46.5 C79 47 85 42 86 36 C88 47 80 55.5 69 55.5 C59 55.5 53 49 45 50 C37 51 31 57 32 68 Z" fill="#071B33" />
      <path d="M44 43.5 C64 43 81 53 81 66 C81 79 64 87 35 83 C58 80 71 74 71 64 C71 54 61 47 44 43.5 Z" fill="#D6A64B" />
      <circle cx="49" cy="67" r="8" fill="#C38E35" />
    </svg>
  )
}

export function Logo({ tone = 'light', compact = false }: { tone?: 'light' | 'dark'; compact?: boolean }) {
  const name = tone === 'dark' ? 'text-white' : 'text-navy'
  const sub = tone === 'dark' ? 'text-gold' : 'text-gold-ink'
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-10 shrink-0" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[17px] font-extrabold tracking-[0.08em] ${name}`}>STEERLINK</span>
          <span className={`mt-1 whitespace-nowrap text-[9.5px] font-semibold tracking-[0.22em] ${sub}`}>GLOBAL AGENCY LTD</span>
        </span>
      )}
    </span>
  )
}

export const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47.5" fill="#fff" stroke="#D6A64B" stroke-width="2"/><circle cx="50" cy="50" r="43" fill="none" stroke="#071B33" stroke-width="5"/><path d="M64 16 C38 13 17 31 17.5 54 C18 67 27 75 42 77 C29 70 24.5 60 25.5 50 C27 32 42 20 64 16 Z" fill="#11B8B0"/><circle cx="64" cy="29" r="8" fill="#123B63"/><path d="M28 66 C27 52 39 39 51 39.5 C59 40 63 46 71 46.5 C79 47 85 42 86 36 C88 47 80 55.5 69 55.5 C59 55.5 53 49 45 50 C37 51 31 57 32 68 Z" fill="#071B33"/><path d="M44 43.5 C64 43 81 53 81 66 C81 79 64 87 35 83 C58 80 71 74 71 64 C71 54 61 47 44 43.5 Z" fill="#D6A64B"/><circle cx="49" cy="67" r="8" fill="#C38E35"/></svg>`
