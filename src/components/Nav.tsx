import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { contact, nav } from '../content'
import ThemeToggle from './ThemeToggle'
import { MagneticLink } from './ui'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  // Publish the nav's height for scroll-padding-top in index.css.
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const update = () => document.documentElement.style.setProperty('--nav-h', `${el.offsetHeight}px`)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Hide on scroll down after 300px, come back on scroll up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 300 && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHidden = hidden && !open

  return (
    <header
      ref={headerRef}
      className="sticky z-50 border-b border-line bg-paper/[.82] backdrop-blur-md"
      style={{
        top: 'env(safe-area-inset-top, 0px)',
        transform: isHidden ? 'translateY(-100%)' : 'none',
        transition: reduce ? 'none' : 'transform .5s cubic-bezier(.16,1,.3,1)',
      }}
    >
      <nav className="wrap flex items-center justify-between gap-6 py-3.5">
        <a href="#top" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[17px] font-bold tracking-[-.02em] hover:text-fg" aria-label={`${contact.shortName}, home`}>
          <span className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-accent text-[14px] font-extrabold text-ink">O</span>
          {contact.shortName}
        </a>

        <div className="flex min-w-0 items-center gap-[clamp(14px,2.2vw,30px)] whitespace-nowrap text-[14.5px] font-medium">
          <ul className="hidden items-center gap-[clamp(14px,2.2vw,30px)] md:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-accent-text">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle className="hidden sm:block" />
          <MagneticLink
            href={`sms:${contact.phoneHref}`}
            className="hidden shrink-0 rounded-full bg-fg px-[18px] py-2.5 font-semibold text-paper transition-[transform,background-color,color] duration-[600ms,300ms,300ms] ease-out hover:bg-accent hover:text-ink sm:inline-block"
          >
            {nav.cta}
          </MagneticLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line-strong md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        // Absolutely positioned so opening it does not push the page down.
        <div className="absolute inset-x-0 top-full border-b border-line bg-paper md:hidden">
          <div className="wrap py-3">
            {nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 text-[17px] font-semibold tracking-[-.01em] hover:text-accent-text"
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center justify-between border-b border-line py-4">
              <span className="text-[17px] font-semibold tracking-[-.01em]">{nav.darkModeLabel}</span>
              <ThemeToggle />
            </div>
            <a
              href={`sms:${contact.phoneHref}`}
              className="mb-2 mt-4 block rounded-full bg-accent px-6 py-4 text-center font-semibold text-ink transition-colors hover:bg-fg hover:text-paper"
            >
              {nav.cta} {contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
