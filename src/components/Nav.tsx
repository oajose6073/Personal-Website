import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { contact } from '../content'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#why', label: 'Why me' },
  { href: '#services', label: 'Services' },
  { href: '#faq', label: 'FAQ' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky z-50 gutter pt-4" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-3 py-2.5 pl-5 transition-all duration-500 ${
          scrolled ? 'border-white/10 bg-ink/75 shadow-[0_10px_40px_-15px_rgba(0,0,0,.8)] backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Olamilekan, home">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-grad font-display text-[15px] font-extrabold">O</span>
          <span className="font-display text-[17px] font-bold tracking-tight">Olamilekan</span>
        </a>

        <ul className="hidden items-center gap-8 text-[14.5px] font-medium text-white/75 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={`sms:${contact.phoneHref}`}
            className="hidden h-10 items-center rounded-full bg-white px-5 text-[14px] font-semibold text-ink transition hover:bg-white/90 sm:inline-flex"
          >
            Text me
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-ink/95 p-4 backdrop-blur-xl md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-[16px] font-medium text-white/85 hover:bg-white/5">
              {l.label}
            </a>
          ))}
          <a href={`sms:${contact.phoneHref}`} className="mt-2 block rounded-xl bg-grad px-4 py-3 text-center font-semibold">
            Text {contact.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  )
}
