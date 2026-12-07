import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Github, Linkedin, Mail, MessageCircle, Phone, Plus } from 'lucide-react'
import { Button, Mark, SectionHeading } from './ui'
import { contact, faqs, services, steps } from '../content'

const stepFills = ['bg-primary', 'bg-secondary', 'bg-accent']

export function Process() {
  return (
    <section id="process" className="gutter scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How it works"
          fill="mint"
          title={
            <>
              Three steps. <Mark color="blue">No guesswork.</Mark>
            </>
          }
        />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.n} className="brut lift relative rounded-[24px] bg-base-100 p-7">
              <span
                className={`grid h-[52px] w-[52px] place-items-center rounded-2xl border-2 border-line font-display text-[18px] font-extrabold text-ink ${stepFills[i % 3]}`}
                style={{ transform: `rotate(${i % 2 ? 4 : -4}deg)` }}
              >
                {s.n}
              </span>
              <h3 className="mt-6 font-display text-[20px] font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted">{s.body}</p>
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
          fill="pink"
          tilt={2}
          title={
            <>
              Clear prices. <Mark color="orange">No surprises.</Mark>
            </>
          }
          intro="Half up front and half when it goes live. Every build includes your first month of care."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.n}
              className={`brut lift relative flex flex-col rounded-[28px] p-8 ${s.featured ? 'bg-primary text-ink' : 'bg-base-100'}`}
            >
              {s.featured && (
                <span className="sticker absolute -top-4 right-6 rotate-6 bg-sun">Start here</span>
              )}
              <span className={`font-display text-[15px] font-bold ${s.featured ? '' : 'text-muted'}`}>{s.n}</span>
              <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.1em]">{s.tag}</p>
              <h3 className="mt-1 font-display text-[21px] font-bold tracking-tight">{s.title}</h3>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-[42px] font-extrabold leading-none tracking-[-0.04em]">{s.price}</span>
                {s.unit && <span className={`text-[15px] ${s.featured ? 'font-semibold' : 'text-muted'}`}>{s.unit}</span>}
              </p>
              <ul className="mb-8 mt-7 grid gap-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px]">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-line text-ink ${s.featured ? 'bg-sun' : 'bg-mint'}`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Button href="#contact" variant={s.featured ? 'dark' : 'ghost'} className="mt-auto w-full" arrow>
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
        <SectionHeading eyebrow="FAQ" fill="sun" title="Questions people ask" intro="Anything else, just text me." />
        <div className="grid gap-4">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`rounded-[20px] border-2 border-line transition-[box-shadow,background-color] ${isOpen ? 'bg-base-200 shadow-hard' : 'bg-base-100 shadow-hard-sm'}`}>
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 rounded-[18px] px-6 py-5 text-left font-display text-[16px] font-bold tracking-tight"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                  >
                    {f.q}
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-line text-ink transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-45 bg-secondary' : 'bg-sun'}`}>
                      <Plus className="h-4 w-4" strokeWidth={3} />
                    </span>
                  </button>
                </h3>
                <motion.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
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
      <div className="brut relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-secondary px-6 py-16 text-center text-ink sm:px-12 md:py-24">
        <div aria-hidden className="pointer-events-none absolute -left-14 -top-14 h-32 w-32 rounded-full sm:-left-16 sm:-top-16 sm:h-56 sm:w-56 border-2 border-ink bg-sun" />
        <div aria-hidden className="pointer-events-none absolute -bottom-16 -right-12 h-36 w-36 rounded-full sm:-bottom-20 sm:-right-10 sm:h-64 sm:w-64 border-2 border-ink bg-accent" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-[clamp(34px,5.4vw,68px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            Want to see <span className="inline-block -rotate-2 rounded-xl border-2 border-ink bg-white px-3">yours?</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-[18px] font-medium leading-relaxed">
            Text me your business name and I will send you a free preview of your homepage. No cost, no obligation.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`sms:${contact.phoneHref}`}
              className="inline-flex h-14 items-center gap-2.5 rounded-full border-2 border-ink bg-ink px-7 text-[16px] font-bold text-white shadow-[4px_4px_0_0_#fff] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <MessageCircle className="h-5 w-5" /> Text {contact.phoneDisplay}
            </a>
            <a
              href={`tel:${contact.phoneHref}`}
              className="inline-flex h-14 items-center gap-2.5 rounded-full border-2 border-ink bg-white px-7 text-[16px] font-bold text-ink shadow-[4px_4px_0_0_#15110E] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <Phone className="h-5 w-5" /> Call
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex h-14 items-center gap-2.5 rounded-full border-2 border-ink bg-white px-7 text-[16px] font-bold text-ink shadow-[4px_4px_0_0_#15110E] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <Mail className="h-5 w-5" /> Email
            </a>
          </div>
          <p className="mt-7 flex flex-col items-center gap-1 break-all text-[14.5px] font-semibold sm:flex-row sm:justify-center sm:gap-3">
            <span>{contact.phoneDisplay}</span>
            <span aria-hidden className="hidden sm:inline">|</span>
            <span>{contact.email}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="gutter border-t-2 border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 text-[14px] text-muted">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="grid h-8 w-8 -rotate-6 place-items-center rounded-lg border-2 border-line bg-primary font-display text-[13px] font-extrabold text-ink">O</span>
          <span className="font-display font-bold text-base-content">{contact.name}</span>
          <span>Web developer in {contact.city}</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
          <a href="#work" className="hover:text-base-content hover:underline">Work</a>
          <a href="#about" className="hover:text-base-content hover:underline">About</a>
          <a href="#services" className="hover:text-base-content hover:underline">Pricing</a>
          <a href="#contact" className="hover:text-base-content hover:underline">Contact</a>
          <a href={contact.github} className="inline-flex items-center gap-1.5 hover:text-base-content hover:underline">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={contact.linkedin} className="inline-flex items-center gap-1.5 hover:text-base-content hover:underline">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </nav>
        <p>© 2026 {contact.name}</p>
      </div>
    </footer>
  )
}
