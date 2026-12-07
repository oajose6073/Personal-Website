import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'dark'
  className?: string
  arrow?: boolean
}

export function Button({ href, children, variant = 'primary', className = '', arrow = false }: ButtonProps) {
  const base =
    'btn group h-12 min-h-12 whitespace-nowrap rounded-full px-6 text-[15px] font-bold brut lift hover:border-line'
  const styles = {
    primary: 'btn-primary hover:bg-primary',
    ghost: 'bg-base-100 text-base-content hover:bg-base-200',
    dark: 'bg-neutral text-neutral-content hover:bg-neutral',
  }[variant]
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />}
    </a>
  )
}

const stickerFills = {
  sun: 'bg-sun',
  pink: 'bg-secondary',
  orange: 'bg-primary',
  blue: 'bg-accent',
  mint: 'bg-mint',
} as const

export type Fill = keyof typeof stickerFills

export function Eyebrow({ children, fill = 'sun', tilt = -2 }: { children: ReactNode; fill?: Fill; tilt?: number }) {
  return (
    <p className={`sticker mb-6 ${stickerFills[fill]}`} style={{ transform: `rotate(${tilt}deg)` }}>
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  fill,
  tilt,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  fill?: Fill
  tilt?: number
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow fill={fill} tilt={tilt}>
        {eyebrow}
      </Eyebrow>
      <h2 className="font-display text-[clamp(30px,4.2vw,54px)] font-extrabold leading-[1.08] tracking-[-0.03em]">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{intro}</p>}
    </div>
  )
}

/** Word(s) on a highlighter block. */
export function Mark({ children, color = 'sun' }: { children: ReactNode; color?: Fill }) {
  const vars: Record<Fill, string> = {
    sun: 'rgb(var(--c-sun))',
    pink: 'oklch(var(--s))',
    orange: 'oklch(var(--p))',
    blue: 'oklch(var(--a))',
    mint: 'rgb(var(--c-mint))',
  }
  return (
    <span className="marker" style={{ ['--marker' as string]: vars[color] }}>
      {children}
    </span>
  )
}
