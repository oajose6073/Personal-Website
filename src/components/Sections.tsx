import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Mail, MessageCircle, Phone, Plus } from 'lucide-react'
import { Button, SectionHeading } from './ui'
import { contact, faqs, services, steps } from '../content'

export function Process() {
  return (
    <section id="process" className="gutter scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Three steps. <span className="text-grad">No guesswork.</span>
            </>
          }
        />
        <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-ember/60 via-rose/40 to-violet/20 md:block" />
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-[24px] border border-white/10 bg-ink/60 p-7 backdrop-blur">
              <span className="relative z-10 grid h-[52px] w-[52px] place-items-center rounded-2xl bg-grad font-display text-[18px] font-extrabold shadow-[0_10px_30px_-10px_rgba(255,46,126,.8)]">
                {s.n}
              </span>
              <h3 className="mt-6 font-display text-[22px] font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-mist">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="services" className="gutter scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services and pricing"
          title={
            <>
              Clear prices. <span className="text-grad">No surprises.</span>
            </>
          }
          intro="Half up front and half when it goes live. Every build includes your first month of care."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.n}
              className={`relative flex flex-col rounded-[28px] p-8 ${
                s.featured ? 'ring-grad bg-gradient-to-b from-white/[0.08] to-white/[0.02]' : 'border border-white/10 bg-white/[0.03]'
              }`}
            >
              {s.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-grad px-3 py-1 text-[11.5px] font-bold">Start here</span>
              )}
              <span className="font-display text-[15px] font-bold text-white/40">{s.n}</span>
              <p className="mt-3 text-[13px] font-semibold text-ember">{s.tag}</p>
              <h3 className="mt-1 font-display text-[23px] font-bold tracking-tight">{s.title}</h3>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-[46px] font-extrabold leading-none tracking-[-0.03em]">{s.price}</span>
                {s.unit && <span className="text-[15px] text-mist">{s.unit}</span>}
              </p>
              <ul className="mb-8 mt-7 grid gap-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] text-white/80">
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-rose" />
                    {p}
                  </li>
                ))}
              </ul>
              <Button href="#contact" variant={s.featured ? 'primary' : 'ghost'} className="mt-auto w-full" arrow>
                {s.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="gutter scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="FAQ" title="Questions people ask" intro="Anything else, just text me." />
        <div className="grid gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`rounded-[20px] border transition-colors ${isOpen ? 'border-white/20 bg-white/[0.05]' : 'border-white/10 bg-white/[0.02]'}`}>
                <button
                  id={`faq-q-${i}`}
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-[17.5px] font-semibold tracking-tight"
                  aria-expanded={isOpen}
                >
                  {f.q}
                  <Plus className={`h-5 w-5 shrink-0 text-white/60 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                </button>
                <motion.div initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                  <p className="px-6 pb-6 leading-relaxed text-mist">{f.a}</p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="gutter scroll-mt-24 py-20 md:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-white/10 px-6 py-16 text-center sm:px-12 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(255,46,126,.35),transparent_60%),radial-gradient(60%_80%_at_0%_100%,rgba(255,107,44,.28),transparent_60%),radial-gradient(60%_80%_at_100%_100%,rgba(124,92,255,.3),transparent_60%)]" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-[clamp(38px,5.6vw,72px)] font-extrabold leading-[1] tracking-[-0.035em]">
            Want to see <span className="text-grad">yours?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[18px] leading-relaxed text-white/75">
            Text me your business name and I will send you a free preview of your homepage. No cost, no obligation.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`sms:${contact.phoneHref}`} className="inline-flex h-14 items-center gap-2.5 rounded-full bg-white px-7 text-[16px] font-semibold text-ink transition hover:-translate-y-0.5">
              <MessageCircle className="h-5 w-5" /> Text {contact.phoneDisplay}
            </a>
            <a href={`tel:${contact.phoneHref}`} className="glass inline-flex h-14 items-center gap-2.5 rounded-full px-7 text-[16px] font-semibold">
              <Phone className="h-5 w-5" /> Call
            </a>
            <a href={`mailto:${contact.email}`} className="glass inline-flex h-14 items-center gap-2.5 rounded-full px-7 text-[16px] font-semibold">
              <Mail className="h-5 w-5" /> Email
            </a>
          </div>
          <p className="mt-6 text-[14px] text-white/55">
            {contact.phoneDisplay} &nbsp;|&nbsp; {contact.email}
          </p>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="gutter border-t border-white/[0.07] py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 text-[14px] text-mist">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-grad font-display text-[13px] font-extrabold text-white">O</span>
          <span className="font-display font-semibold text-white">Olamilekan</span>
          <span>Web developer in {contact.city}</span>
        </div>
        <nav className="flex flex-wrap gap-6">
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#services" className="hover:text-white">Pricing</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <p>© 2026 Olamilekan</p>
      </div>
    </footer>
  )
}
