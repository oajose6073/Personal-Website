// Shared motion for the v3 design. Every helper here respects prefers-reduced-motion
// (showing the final state), and hover effects only run on fine pointers.
import { useEffect, useLayoutEffect, useRef, useState, type ElementType, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

export const EASE = [0.16, 1, 0.3, 1] as const
export const SPRING = [0.34, 1.56, 0.64, 1] as const
const E = 'cubic-bezier(.16,1,.3,1)'

export function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return fine
}

/** Steps through 0..n-1 every `ms`. With reduced motion it holds on `still` (default: the last step). */
export function useTick(ms: number, n: number, still = n - 1) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(still)
  useEffect(() => {
    if (reduce) {
      setI(still)
      return
    }
    const id = setInterval(() => setI((v) => (v + 1) % n), ms)
    return () => clearInterval(id)
  }, [ms, n, still, reduce])
  return i
}

/**
 * Arms an element for a scroll-triggered entrance. Elements already on screen at load
 * (top above 90% of the viewport) are never hidden, and nothing is hidden with reduced motion.
 * Returns true once the element has been hidden and is waiting to enter.
 */
function useArmed(ref: React.RefObject<HTMLElement>, hide: (el: HTMLElement) => void) {
  const reduce = useReducedMotion()
  const [armed, setArmed] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
      hide(el)
      setArmed(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])
  return armed
}

type RevealProps = HTMLAttributes<HTMLElement> & { as?: ElementType; delay?: number; children?: ReactNode }

/** Fades up 48px when 15% is visible: 1.1s, optional delay in ms. */
export function Reveal({ as: Tag = 'div', delay = 0, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const armed = useArmed(ref, (el) => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(48px)'
  })
  const inView = useInView(ref, { once: true, amount: 0.15 })
  useEffect(() => {
    const el = ref.current
    if (!armed || !inView || !el) return
    animate(el, { opacity: [0, 1], y: [48, 0] }, { duration: 1.1, ease: EASE, delay: delay / 1000 })
  }, [armed, inView, delay])
  return (
    <Tag ref={ref} data-reveal="" {...rest}>
      {children}
    </Tag>
  )
}

/** Image unmask: clip-path inset(100% 0 0 0) to inset(0), 1.4s, while the image scales 1.25 to 1. */
export function ClipReveal({ className = '', children }: { className?: string; children: ReactNode }) {
  // The observer watches the outer box and the clip goes on the inner one: Chrome's
  // IntersectionObserver applies a target's own clip-path, so a fully clipped target would
  // never count as visible and would never be revealed.
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const armed = useArmed(outer, () => {
    if (inner.current) inner.current.style.clipPath = 'inset(100% 0% 0% 0% round 14px)'
  })
  const inView = useInView(outer, { once: true, amount: 0.15 })
  useEffect(() => {
    const el = inner.current
    if (!armed || !inView || !el) return
    animate(el, { clipPath: ['inset(100% 0% 0% 0% round 14px)', 'inset(0% 0% 0% 0% round 14px)'] }, { duration: 1.4, ease: EASE })
    const child = el.firstElementChild as HTMLElement | null
    if (child) animate(child, { scale: [1.25, 1] }, { duration: 1.6, ease: EASE })
  }, [armed, inView])
  return (
    <div ref={outer} className={className}>
      <div ref={inner} data-clip="" className="h-full w-full">
        {children}
      </div>
    </div>
  )
}

/** Counts from 0 to `to` over 1.4s (easeOutQuart) the first time it scrolls into view. Shows the final value otherwise. */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.5 })
  useEffect(() => {
    const el = ref.current
    if (!inView || reduce || !el) return
    const controls = animate(0, to, {
      duration: 1.4,
      ease: (t) => 1 - Math.pow(1 - t, 4),
      onUpdate: (v) => {
        el.textContent = String(Math.round(v))
      },
    })
    return () => controls.stop()
  }, [inView, reduce, to])
  return (
    <span ref={ref} className={className}>
      {to}
    </span>
  )
}

/** Magnetic hover: follows the cursor at 30% on X and 40% on Y, springs back over 0.6s (via CSS transition). */
export function useMagnetic<T extends HTMLElement>(): Ref<T> {
  const ref = useRef<T>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || !fine || reduce) return
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`
    }
    const leave = () => {
      el.style.transform = ''
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
      el.style.transform = ''
    }
  }, [fine, reduce])
  return ref
}

/** 3D tilt on hover: up to 8 degrees with a 4px lift. */
export function useTilt<T extends HTMLElement>(): Ref<T> {
  const ref = useRef<T>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || !fine || reduce) return
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      el.style.transition = `transform .3s ${E}, border-color .3s`
      el.style.transform = `perspective(900px) rotateY(${nx * 8}deg) rotateX(${ny * -8}deg) translateY(-4px)`
    }
    const leave = () => {
      el.style.transition = `transform .8s ${E}, border-color .3s`
      el.style.transform = ''
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [fine, reduce])
  return ref
}
