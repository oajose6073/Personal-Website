import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { settings } from '../content'
import { useFinePointer } from '../motion'

/**
 * Optional cursor from the v3 design: a 14px cream dot with mix-blend-mode: difference that
 * eases toward the pointer (lerp 0.2) and grows to 56px over links and buttons.
 * Turned on by settings.customCursor; never on touch/coarse pointers or with reduced motion.
 */
export default function CustomCursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const dot = useRef<HTMLDivElement>(null)
  const active = settings.customCursor && fine && !reduce

  useEffect(() => {
    const el = dot.current
    if (!active || !el) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let x = tx
    let y = ty
    let raf = 0
    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
      const big = (e.target as Element | null)?.closest?.('a,button')
      const s = big ? 56 : 14
      el.style.width = el.style.height = `${s}px`
      el.style.margin = `${-s / 2}px 0 0 ${-s / 2}px`
      el.style.opacity = '1'
    }
    const onLeave = () => (el.style.opacity = '0')
    const loop = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      el.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      root.classList.remove('has-cursor')
    }
  }, [active])

  if (!active) return null
  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[7px] -mt-[7px] h-3.5 w-3.5 rounded-full bg-cream opacity-0 mix-blend-difference"
      style={{ transition: 'width .35s cubic-bezier(.16,1,.3,1), height .35s cubic-bezier(.16,1,.3,1), margin .35s cubic-bezier(.16,1,.3,1), opacity .2s' }}
    />
  )
}
