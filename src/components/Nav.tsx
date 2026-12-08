import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { contact } from '../content'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#why', label: 'Why me' },
  { href: '#services', label: 'Services' },
  { href: '#faq', label: 'FAQ' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  // Publish the sticky nav's height (top padding + bar) for scroll-padding-top in index.css.
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const update = () => document.documentElement.style.setProperty('--nav-h', `${nav.offsetTop + nav.offsetHeight}px`)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(nav)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky z-50 gutter pt-4" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
      <nav
        ref={navRef}
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-2 px-3 py-2 pl-3 transition-[background-color,border-color,box-shadow] duration-300 sm:pl-4 ${
          scrolled ? 'border-line bg-base-100/90 shadow-hard-sm backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${contact.shortName}, home`}>
          <span className="grid h-9 w-9 -rotate-6 place-items-center rounded-xl border-2 border-line bg-primary font-display text-[15px] font-extrabold text-ink">
            O
          </span>
          <span className="font-display text-[16px] font-bold tracking-tight">{contact.shortName}</span>
        </a>

        <ul className="hidden items-center gap-5 whitespace-nowrap text-[14.5px] font-semibold md:flex lg:gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="underline-offset-[6px] decoration-2 decoration-secondary hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle className="hidden sm:block" />
          <a
            href={`sms:${contact.phoneHref}`}
            className="btn hidden h-10 min-h-10 rounded-full border-2 border-line bg-neutral px-5 text-[14px] font-bold text-neutral-content hover:border-line hover:bg-neutral sm:inline-flex"
          >
            Text me
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-line bg-base-100 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        // Absolutely positioned so opening it does not push the page down.
        <div className="gutter absolute inset-x-0 top-full md:hidden">
          <div className="brut mx-auto mt-2 max-w-6xl rounded-3xl bg-base-100 p-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-[16px] font-semibold hover:bg-base-200">
                {l.label}
              </a>
            ))}
            <div className="mt-1 flex items-center justify-between rounded-xl px-4 py-3">
              <span className="text-[16px] font-semibold">Dark mode</span>
              <ThemeToggle />
            </div>
            <a
              href={`sms:${contact.phoneHref}`}
              className="mt-2 block rounded-xl border-2 border-line bg-primary px-4 py-3 text-center font-bold text-ink"
            >
              Text {contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
