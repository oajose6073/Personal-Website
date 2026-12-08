import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { eyebrowSeparator } from '../content'
import { Reveal, useMagnetic } from '../motion'

/** "01 · Selected work": mono, uppercase, accent colour. */
export function Eyebrow({ n, children, className = '' }: { n: string; children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      {n} {eyebrowSeparator} {children}
    </p>
  )
}

/** The serif italic phrase inside a heading. */
export function Accent({ children, className = 'text-accent-serif' }: { children: ReactNode; className?: string }) {
  return <span className={`serif-accent ${className}`}>{children}</span>
}

type Heading = { n: string; eyebrow: string; title: string; accent: string; intro?: string }

/** Eyebrow and H2 on the left, intro on the right (stacks on narrow screens). */
export function SectionHeading({ s, size = 'h2', tone = 'paper' }: { s: Heading; size?: 'h2' | 'h2-68'; tone?: 'paper' | 'panel' }) {
  return (
    <Reveal className={s.intro ? 'split' : ''}>
      <div>
        <Eyebrow n={s.n} className={tone === 'panel' ? '!text-accent' : ''}>
          {s.eyebrow}
        </Eyebrow>
        <h2 className={`${size} mt-[18px]`}>
          {s.title} <Accent className={tone === 'panel' ? 'text-accent' : 'text-accent-serif'}>{s.accent}</Accent>
        </h2>
      </div>
      {s.intro && <p className="max-w-[32em] text-[17px] leading-[1.55] text-muted">{s.intro}</p>}
    </Reveal>
  )
}

/** A link with the magnetic hover. */
export function MagneticLink({ className = '', children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  const ref = useMagnetic<HTMLAnchorElement>()
  return (
    <a ref={ref} className={className} {...rest}>
      {children}
    </a>
  )
}

/** The ink "My first client" / "Start here" badge, wobbling ±3° on a 3s loop. */
export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`absolute rounded-full bg-ink font-semibold text-cream ${className}`}
      animate={reduce ? undefined : { rotate: [-3, 3, -3] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.span>
  )
}
