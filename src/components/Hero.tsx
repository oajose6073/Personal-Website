import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Mail, MapPin, Phone } from 'lucide-react'
import { contact, hero } from '../content'
import { EASE, SPRING, useFinePointer } from '../motion'
import { MagneticLink } from './ui'
import rgprado from '../assets/rgprado.jpg'

const E = 'cubic-bezier(.16,1,.3,1)'

/** Lead, CTAs and badges: fade up 18px, 1s, staggered 110ms from 600ms. */
function Fade({ i, className = '', children }: { i: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6 + i * 0.11, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// The device frames and the example site inside the phone are illustrations, so their
// inner colours are fixed. The frames use the `device` token so they read in both themes.
function Laptop() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="rounded-2xl bg-device p-[9px] shadow-laptop"
      style={{ transformPerspective: 1400 }}
      initial={reduce ? false : { opacity: 0, y: 60, rotateX: 18 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
    >
      <div className="flex items-center gap-1.5 px-1.5 pb-[9px] pt-[3px]">
        <span className="h-[9px] w-[9px] shrink-0 rounded-full bg-panel-frame" />
        <span className="h-[9px] w-[9px] shrink-0 rounded-full bg-panel-frame" />
        <span className="h-[9px] w-[9px] shrink-0 rounded-full bg-panel-frame" />
        {/* Below 400px the URL sits right, next to "Live", so the phone mockup never covers it. */}
        <span className="flex min-w-0 flex-1 justify-end min-[400px]:justify-center">
          <span className="whitespace-nowrap rounded-md bg-[#2A251E] px-2.5 py-[3px] font-mono text-[11px] text-[#A39B8D]">{hero.laptopUrl}</span>
        </span>
        <span className="shrink-0 rounded-full bg-accent px-[9px] py-0.5 text-[11px] font-bold text-ink">{hero.liveLabel}</span>
      </div>
      <img src={rgprado} alt={hero.laptopAlt} className="block w-full rounded-lg" width={1283} height={680} />
    </motion.div>
  )
}

function PhoneMock() {
  const reduce = useReducedMotion()
  const p = hero.samplePhone
  return (
    <motion.div
      className="w-[clamp(118px,13vw,150px)] rounded-[26px] bg-device p-1.5 shadow-phone"
      animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-1.5, 0, -1.5] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="overflow-hidden rounded-[20px] bg-white text-[#111]">
        <div className="flex justify-between px-3.5 pb-[3px] pt-[7px] text-[9px] font-bold">
          <span>9:41</span>
          <span>5G</span>
        </div>
        <div className="bg-[#163A62] px-[11px] pb-[13px] pt-2.5 text-white">
          <div className="text-[13px] font-bold leading-[1.15]">{p.business}</div>
          <div className="mt-1 text-[8.5px] opacity-[.85]">{p.tagline}</div>
          <span className="mt-2 inline-flex items-center gap-1 rounded-[5px] bg-white px-[7px] py-[3px] text-[8.5px] font-bold text-[#163A62]">
            <Phone className="h-2 w-2" /> {p.call}
          </span>
        </div>
        <div className="grid gap-[5px] p-2">
          {p.services.map((s) => (
            <div key={s} className="border-l-2 border-[#163A62] bg-[#F1F3F7] px-[7px] py-[5px] text-[8.5px] font-semibold">
              {s}
            </div>
          ))}
        </div>
        <div className="mx-2 mb-2 rounded-[5px] border border-[#E2E4EA] p-1.5 text-[8px] text-[#555]">
          {p.form}
          <div className="my-1 h-[5px] rounded-[3px] bg-[#EEF0F4]" />
          <div className="rounded-[3px] bg-[#163A62] p-[3px] text-center font-bold text-white">{p.send}</div>
        </div>
      </div>
    </motion.div>
  )
}

function Chip({ i, icon, iconClass, title, sub, mono }: { i: number; icon: ReactNode; iconClass: string; title: string; sub: string; mono?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.1 + i * 0.22, ease: SPRING }}
    >
      <motion.div
        className="flex items-center gap-3 rounded-[14px] border border-line bg-surface py-2.5 pl-2.5 pr-4 shadow-chip"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 4.2 + i * 0.7, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-[9px] ${iconClass}`}>{icon}</span>
        <span className="leading-[1.25]">
          <b className="block text-[12.5px]">{title}</b>
          <span className={`text-[11px] text-muted-3 ${mono ? 'font-mono' : ''}`}>{sub}</span>
        </span>
      </motion.div>
    </motion.div>
  )
}

// Parallax depth per layer: laptop, phone, then the three chips.
const DEPTHS = [1, 2.2, 3, 2.6, 3.4]

export default function Hero() {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const layers = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const parallax = fine && !reduce

  const onMove = (e: React.MouseEvent) => {
    const r = sectionRef.current?.getBoundingClientRect()
    if (!parallax || !r) return
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    layers.current.forEach((el, i) => {
      if (!el) return
      const d = DEPTHS[i]
      el.style.transition = `transform .8s ${E}`
      el.style.transform = `translate(${nx * d * -14}px, ${ny * d * -10}px)` + (d === 1 ? ` rotateY(${nx * 8}deg) rotateX(${ny * -6}deg)` : '')
    })
  }
  const onLeave = () =>
    layers.current.forEach((el) => {
      if (el) el.style.transform = 'none'
    })
  const layer = (i: number) => (el: HTMLDivElement | null) => {
    layers.current[i] = el
  }

  const [c1, c2, c3] = hero.chips

  return (
    <section id="top" ref={sectionRef} onMouseMove={onMove} onMouseLeave={onLeave} className="wrap pt-[clamp(48px,7vw,96px)]">
      <div className="grid items-center gap-x-14 gap-y-16 [grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))]">
        <div>
          <Fade i={0} className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] uppercase tracking-[.08em]">
            <span className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-[7px]">
              <span className="h-2 w-2 rounded-full bg-ok animate-pulse-ring" />
              {hero.status}
            </span>
            <span className="rounded-full border border-line px-3 py-[7px] text-muted-2">{contact.city}</span>
          </Fade>

          <h1 className="mt-7 flex flex-wrap gap-x-[.24em] text-[clamp(44px,6.2vw,92px)] font-bold leading-[.98] tracking-[-.05em]">
            {hero.headline.map((w, i) => (
              <span key={i} className={`inline-block overflow-hidden pb-[.1em] ${w.accent ? 'pr-[.08em]' : ''}`}>
                <motion.span
                  className={`inline-block ${w.accent ? 'serif-accent' : ''} ${w.accent === 'orange' ? 'text-accent-serif' : ''}`}
                  initial={reduce ? false : { y: '110%', rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.08, ease: EASE }}
                >
                  {w.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <Fade i={1}>
            <p className="mt-7 max-w-[34em] text-[clamp(17px,1.5vw,20px)] leading-[1.55] text-muted [text-wrap:pretty]">{hero.lead}</p>
          </Fade>
          <Fade i={2} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticLink href="#contact" className="cta cta-primary">
              {hero.primaryCta} <span aria-hidden>→</span>
            </MagneticLink>
            <MagneticLink href="#work" className="cta cta-outline">
              {hero.secondaryCta}
            </MagneticLink>
          </Fade>
          <Fade i={3}>
            <p className="mt-[22px] text-[15px] text-muted-2">
              {hero.orText}{' '}
              <a href={`sms:${contact.phoneHref}`} className="border-b-2 border-accent pb-px font-bold text-fg hover:text-accent-text">
                {contact.phoneDisplay}
              </a>
            </p>
          </Fade>
        </div>

        {/* Stage: padding 40 / 56, perspective for the laptop's tilt. */}
        <div className="relative pb-14 pt-10 sm:pt-[76px] [perspective:1400px] max-[399px]:pb-24 max-[374px]:pb-[190px]">
          <div ref={layer(0)} className="relative ml-auto w-[90%] will-change-transform">
            <Laptop />
          </div>
          <div ref={layer(1)} className="absolute bottom-0 left-0 will-change-transform">
            <PhoneMock />
          </div>
          <div ref={layer(2)} className="absolute right-[-8px] top-0 hidden will-change-transform sm:block">
            <Chip i={0} iconClass="bg-accent text-ink" icon={<Mail className="h-4 w-4" />} title={c1.title} sub={c1.sub} />
          </div>
          <div ref={layer(3)} className="absolute bottom-[110px] right-[-20px] hidden will-change-transform sm:block">
            <Chip i={1} iconClass="bg-ink text-accent" icon={<MapPin className="h-4 w-4" />} title={c2.title} sub={c2.sub} />
          </div>
          <div ref={layer(4)} className="absolute bottom-1 right-14 hidden will-change-transform sm:block">
            <Chip i={2} iconClass="bg-ok-bg text-ok-fg" icon={<Check className="h-4 w-4" strokeWidth={3} />} title={c3.title} sub={c3.sub} mono />
          </div>
        </div>
      </div>
      <p className="mt-10 text-[13px] text-muted-3">{hero.caption}</p>
    </section>
  )
}
