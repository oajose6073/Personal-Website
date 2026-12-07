import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  arrow?: boolean
}

export function Button({ href, children, variant = 'primary', className = '', arrow = false }: ButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 h-12 text-[15px] font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky'
  const styles =
    variant === 'primary'
      ? 'bg-grad text-white shadow-[0_10px_40px_-10px_rgba(255,46,126,.7)] hover:shadow-[0_14px_50px_-8px_rgba(255,46,126,.85)] hover:-translate-y-0.5'
      : 'glass text-white/90 hover:bg-white/[0.08] hover:text-white'
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </a>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-white/80">
      <span className="h-1.5 w-1.5 rounded-full bg-grad" />
      {children}
    </p>
  )
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-[clamp(34px,4.4vw,56px)] font-bold leading-[1.04] tracking-[-0.03em]">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-mist">{intro}</p>}
    </div>
  )
}
