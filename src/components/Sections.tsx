import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { Check, Plus } from 'lucide-react'
import { contact, contactPanel, faqs, footer, sections, services, startHere, steps } from '../content'
import { CountUp, Reveal, useFinePointer, useTilt } from '../motion'
import { Accent, Badge, Eyebrow, MagneticLink, SectionHeading } from './ui'

export function Process() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  // 0 when the section top reaches 75% of the viewport, 1 when 60% of it has passed that line.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', '0.6 0.75'] })
  const s = sections.process
  return (
    <section id="process" ref={ref} className="mt-[clamp(110px,13vw,170px)] bg-panel text-cream">
      <div className="wrap py-[clamp(90px,11vw,140px)]">
        <Reveal>
          <Eyebrow n={s.n} className="!text-accent">
            {s.eyebrow}
          </Eyebrow>
          <h2 className="h2 mt-[18px]">
            {s.title} <Accent className="text-accent">{s.accent}</Accent>
          </h2>
        </Reveal>
        <div className="relative mt-16 h-0.5 bg-panel-line">
          <motion.div className="absolute inset-0 origin-left bg-accent" style={{ scaleX: reduce ? 1 : scrollYProgress }} />
        </div>
        <ol className="mt-7 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
          {steps.map((st, i) => (
            <Reveal
              as="li"
              key={st.n}
              delay={i * 120}
              className="rounded-[20px] border border-panel-line p-8 transition-colors duration-300 hover:border-accent hover:bg-panel-hover"
            >
              <div className="text-[clamp(52px,5vw,72px)] font-bold leading-none tracking-[-.05em] text-accent">{st.n}</div>
              <h3 className="mt-7 text-[24px] font-semibold tracking-[-.025em]">{st.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-panel-muted">{st.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ServiceCard({ s, i }: { s: (typeof services)[number]; i: number }) {
  const tilt = useTilt<HTMLDivElement>()
  const f = s.featured
  return (
    <Reveal delay={i * 100} className="flex">
      <div ref={tilt} className={`relative flex w-full flex-col rounded-3xl p-[clamp(28px,3vw,36px)] ${f ? 'bg-accent text-ink' : 'border border-line bg-surface'}`}>
        {f && <Badge className="right-6 top-[-14px] px-[13px] py-1.5 text-[12.5px]">{startHere}</Badge>}
        <span className={`font-mono text-[12px] ${f ? '' : 'text-muted-3'}`}>{s.n}</span>
        <p className={`mt-3.5 text-[12.5px] font-bold uppercase tracking-[.1em] ${f ? '' : 'text-muted-3'}`}>{s.tag}</p>
        <h3 className="mt-1.5 text-[22px] font-bold tracking-[-.025em]">{s.title}</h3>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="text-[clamp(48px,5vw,64px)] font-bold leading-none tracking-[-.05em]">
            {s.price.prefix && <span className={`mr-[.25em] text-[.4em] font-semibold tracking-normal ${f ? '' : 'text-muted-2'}`}>{s.price.prefix}</span>}$
            {s.price.countUp ? <CountUp to={s.price.amount} /> : s.price.amount}
          </span>
          {s.unit && <span className={`text-[15px] ${f ? 'font-semibold' : 'text-muted-2'}`}>{s.unit}</span>}
        </p>
        <ul className={`mb-8 mt-7 grid gap-3 text-[15px] ${f ? 'font-medium' : 'text-muted'}`}>
          {s.points.map((p) => (
            <li key={p} className="flex gap-3">
              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${f ? 'text-ink' : 'text-accent'}`} strokeWidth={3} />
              {p}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className={`mt-auto block rounded-full p-4 text-center font-semibold transition-colors duration-300 ${
            f ? 'bg-ink text-cream hover:bg-white hover:text-ink' : 'border border-line-strong hover:border-fg hover:bg-fg hover:text-paper'
          }`}
        >
          {s.cta} <span aria-hidden>→</span>
        </a>
      </div>
    </Reveal>
  )
}

export function Services() {
  return (
    <section id="services" className="wrap section-gap">
      <SectionHeading s={sections.services} />
      {/* Four plans: one column on phones, two by two from tablets up. */}
      <div className="mt-14 grid items-stretch gap-4 md:grid-cols-2">
        {services.map((s, i) => (
          <ServiceCard key={s.n} s={s} i={i} />
        ))}
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()
  const s = sections.faq
  return (
    <section id="faq" className="wrap section-gap">
      <div className="grid items-start gap-x-20 gap-y-10 [grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))]">
        <Reveal className="md:sticky md:top-[110px]">
          <Eyebrow n={s.n}>{s.eyebrow}</Eyebrow>
          <h2 className="h2 mt-[18px]">
            {s.title} <Accent>{s.accent}</Accent>
          </h2>
          <p className="mt-5 text-[17px] text-muted">
            {s.intro.before}
            <a href={`sms:${contact.phoneHref}`} className="border-b-2 border-accent font-semibold text-fg hover:text-accent-text">
              {s.intro.link}
            </a>
            {s.intro.after}
          </p>
        </Reveal>
        <Reveal className="grid gap-2.5">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={f.q}
                className={`rounded-[18px] border transition-[background-color,border-color] duration-[400ms] ${isOpen ? 'border-fg bg-surface' : 'border-line bg-transparent'}`}
              >
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    className="flex w-full items-center justify-between gap-6 rounded-[18px] px-6 py-[22px] text-left text-[17.5px] font-semibold tracking-[-.015em] transition-colors hover:text-accent-text"
                  >
                    <span>{f.q}</span>
                    <span
                      className={`grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-[transform,background-color] duration-500 ease-out ${
                        isOpen ? 'rotate-45 bg-accent text-ink' : 'bg-transparent'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  aria-hidden={!isOpen}
                  className="grid"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    transition: reduce ? 'none' : 'grid-template-rows .55s cubic-bezier(.16,1,.3,1)',
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pl-6 pr-6 text-[16px] leading-[1.6] text-muted sm:pr-20">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const glow = useRef<HTMLDivElement>(null)
  const follow = fine && !reduce

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!follow || !glow.current) return
    const r = e.currentTarget.getBoundingClientRect()
    glow.current.style.opacity = '1'
    glow.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`
  }
  const onLeave = () => {
    if (glow.current) glow.current.style.opacity = '0'
  }

  return (
    <section id="contact" className="wrap section-gap pb-[clamp(110px,13vw,170px)]">
      <Reveal>
        <div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative overflow-hidden rounded-[28px] bg-accent px-[clamp(24px,6vw,88px)] py-[clamp(56px,9vw,120px)] text-center text-ink"
        >
          <div
            ref={glow}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 -ml-[260px] -mt-[260px] h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-[400ms]"
            style={{ background: 'radial-gradient(circle, rgba(255,214,170,.6), rgba(255,214,170,0) 65%)' }}
          />
          <div aria-hidden className="pointer-events-none absolute -left-[90px] -top-[90px] h-60 w-60 animate-orbit rounded-full border-[1.5px] border-dashed border-ink/35" />
          <div aria-hidden className="pointer-events-none absolute -bottom-[110px] -right-[110px] h-[300px] w-[300px] animate-orbit-rev rounded-full border-[1.5px] border-dashed border-ink/35" />

          <h2 className="relative text-[clamp(52px,9vw,136px)] font-bold leading-[.92] tracking-[-.055em]">
            {contactPanel.title} <Accent className="">{contactPanel.accent}</Accent>
          </h2>
          <p className="relative mx-auto mt-8 max-w-[30em] text-[clamp(17px,1.5vw,20px)] font-medium leading-[1.5]">{contactPanel.lead}</p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-3">
            <MagneticLink href={`sms:${contact.phoneHref}`} className="cta bg-ink text-cream hover:bg-white hover:text-ink">
              {contactPanel.text} {contact.phoneDisplay}
            </MagneticLink>
            <MagneticLink href={`tel:${contact.phoneHref}`} className="cta bg-white px-[26px] text-ink hover:bg-ink hover:text-cream">
              {contactPanel.call}
            </MagneticLink>
            <MagneticLink href={`mailto:${contact.email}`} className="cta bg-white px-[26px] text-ink hover:bg-ink hover:text-cream">
              {contactPanel.email}
            </MagneticLink>
          </div>
          <p className="relative mt-7 flex flex-wrap justify-center gap-x-3.5 gap-y-1.5 text-[14.5px] font-semibold">
            <span>{contact.phoneDisplay}</span>
            <span aria-hidden>|</span>
            <span className="break-all">{contact.email}</span>
          </p>
        </div>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-5 py-8 text-[14px] text-muted-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-accent text-[13px] font-extrabold text-ink">O</span>
          <b className="text-fg">{contact.name}</b>
          <span>{footer.tagline}</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-6 font-medium">
          {footer.links.map((l) => (
            <a key={l.label} href={l.href} className="transition-colors hover:text-accent-text">
              {l.label}
            </a>
          ))}
        </nav>
        <p>{footer.copyright}</p>
      </div>
    </footer>
  )
}
