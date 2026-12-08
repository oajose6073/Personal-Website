import { useEffect, useRef } from 'react'
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion'
import { Check, Lock, Search, Sparkle } from 'lucide-react'
import { projects, sections, trades, work } from '../content'
import { ClipReveal, EASE, Reveal, useTick } from '../motion'
import { Badge, MagneticLink, SectionHeading } from './ui'
import graceplace from '../assets/graceplace.jpg'

/** 45s per loop; scroll velocity speeds it up to about 11x, easing back 140ms after scrolling stops. */
function Marquee() {
  const track = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useRef(0)
  const boost = useRef(1)

  useEffect(() => {
    if (reduce) return
    let lastY = window.scrollY
    let timer = 0
    const onScroll = () => {
      const v = Math.abs(window.scrollY - lastY)
      lastY = window.scrollY
      boost.current = 1 + Math.min(v, 60) / 6
      window.clearTimeout(timer)
      timer = window.setTimeout(() => (boost.current = 1), 140)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }, [reduce])

  useAnimationFrame((_, delta) => {
    const el = track.current
    if (!el || reduce) return
    const half = el.scrollWidth / 2
    x.current -= (half / 45000) * delta * boost.current
    if (x.current <= -half) x.current += half
    el.style.transform = `translateX(${x.current}px)`
  })

  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex items-center gap-[clamp(24px,3vw,44px)] pr-[clamp(24px,3vw,44px)]">
      {trades.map((t, i) => (
        <span key={t} className="flex items-center gap-[clamp(24px,3vw,44px)]">
          <span className={i % 2 ? 'serif-accent' : ''}>{t}</span>
          <Sparkle aria-hidden className="h-[.4em] w-[.4em] fill-accent text-accent" />
        </span>
      ))}
    </div>
  )

  return (
    <div role="group" aria-label={work.marqueeLabel} className="overflow-hidden border-y border-line py-[clamp(24px,3.5vw,40px)]">
      <div ref={track} className="flex w-max whitespace-nowrap text-[clamp(40px,6vw,84px)] font-bold leading-none tracking-[-.04em]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

function Meta({ n, kind, tone }: { n: number; kind: string; tone: 'surface' | 'panel' | 'accent' }) {
  const mono = { surface: 'text-muted-3', panel: 'text-panel-mono', accent: '' }[tone]
  const pill = { surface: 'border-line-strong text-muted', panel: 'border-panel-frame text-[#D9D2C5]', accent: 'border-ink' }[tone]
  return (
    <div className="flex items-center gap-2.5 text-[13px] font-semibold">
      <span className={`font-mono font-medium ${mono}`}>
        0{n} / 0{projects.length}
      </span>
      <span className={`rounded-full border px-3 py-[5px] ${pill}`}>{kind}</span>
    </div>
  )
}

function BuiltWith({ items, label, value }: { items: string[]; label: string; value: string }) {
  return (
    <p className={`font-mono text-[12px] leading-[1.7] ${value}`}>
      <span className={`uppercase tracking-[.1em] ${label}`}>{work.builtWith}</span>
      {items.map((t) => ` · ${t}`).join('')}
    </p>
  )
}

const h3 = 'mt-5 text-[clamp(28px,3vw,40px)] font-bold leading-[1.05] tracking-[-.035em]'

// Illustration of the GracePlace Words app, not a screenshot. Its colours are its own UI, so fixed.
function AppMock() {
  const reduce = useReducedMotion()
  const m = work.appMock
  const pending = useTick(2600, 2, 0) === 0
  return (
    <motion.div
      className="rounded-[14px] bg-[#F7F5F1] p-4 text-[#2A2520] shadow-mock"
      animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-1.5, 0, -1.5] }}
      transition={{ duration: 6.3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="flex justify-between gap-3 border-b border-black/[.08] pb-2.5 text-[12px]">
        <b>{m.brand}</b>
        <span className="whitespace-nowrap text-black/60">
          {m.tabs[0]} · <b className="text-[#2A2520]">{m.tabs[1]}</b> · {m.tabs[2]}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-black/[.08] bg-white px-3 py-2 text-[12px] text-black/60">
        <Search className="h-3.5 w-3.5" /> {m.search}
      </div>
      <div className="mt-2.5 grid gap-2">
        {m.rows.map((r, i) => {
          const isPending = i === 0 && pending
          return (
            <div key={i} className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2.5 text-[12.5px] font-semibold">
              {r}
              <motion.span
                key={i === 0 ? String(pending) : 'fixed'}
                initial={i === 0 && !reduce ? { scale: 0.85, opacity: 0.4 } : false}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
                className={`whitespace-nowrap rounded-full px-2 py-[3px] text-[10.5px] ${isPending ? 'bg-pending-bg text-pending-fg' : 'bg-ok-bg text-ok-fg'}`}
              >
                {isPending ? m.pending : m.approved}
              </motion.span>
            </div>
          )
        })}
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-black/60">
        <Lock className="h-3 w-3" /> {m.lock}
      </div>
    </motion.div>
  )
}

export default function Work() {
  const [grace, words, prado] = projects
  return (
    <section id="work" className="pt-[clamp(64px,8vw,100px)]">
      <Marquee />
      <div className="wrap pt-[clamp(80px,10vw,130px)]">
        <SectionHeading s={sections.work} />

        {/* 01 GracePlace: white card, ink image half */}
        <Reveal as="article" className="mt-16 grid overflow-hidden rounded-3xl border border-line bg-surface [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
          <div className="grid place-items-center bg-panel p-[clamp(20px,3.5vw,40px)]">
            <ClipReveal className="w-full overflow-hidden rounded-[10px]">
              <div>
                <img
                  src={graceplace}
                  alt="GracePlace Winnipeg homepage"
                  className="block w-full transition-transform duration-[1200ms] ease-out [@media(hover:hover)]:hover:scale-[1.04]"
                  loading="lazy"
                  width={1283}
                  height={680}
                />
              </div>
            </ClipReveal>
          </div>
          <div className="flex flex-col justify-center p-[clamp(28px,4vw,52px)]">
            <Meta n={1} kind={grace.kind} tone="surface" />
            <h3 className={h3}>{grace.name}</h3>
            <p className="mt-3.5 text-[16.5px] leading-[1.55] text-muted">{grace.summary}</p>
            <ul aria-label="Features" className="mt-[22px] flex flex-wrap gap-2">
              {grace.features.map((f) => (
                <li key={f} className="rounded-full bg-paper px-3 py-[5px] text-[13px] font-medium">
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-[22px]">
              <BuiltWith items={grace.stack} label="text-fg" value="text-muted-3" />
            </div>
            <MagneticLink href={grace.url} className="pill-link mt-[26px] bg-fg text-paper hover:bg-accent hover:text-ink">
              {grace.urlLabel} <span aria-hidden>↗</span>
            </MagneticLink>
          </div>
        </Reveal>

        {/* 02 GracePlace Words: ink card */}
        <Reveal as="article" className="mt-6 grid items-center gap-x-16 gap-y-12 rounded-3xl bg-panel p-[clamp(28px,4vw,52px)] text-cream [grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr))]">
          <div>
            <Meta n={2} kind={words.kind} tone="panel" />
            <h3 className={h3}>{words.name}</h3>
            <p className="mt-3.5 max-w-[34em] text-[16.5px] leading-[1.55] text-panel-muted">{words.summary}</p>
            <ul className="mt-6 grid gap-x-5 gap-y-2.5 text-[15px] [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
              {words.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <BuiltWith items={words.stack} label="text-cream" value="text-panel-mono" />
            </div>
          </div>
          <div>
            <AppMock />
            <p className="mt-3.5 text-[13px] text-panel-mono">{words.note}</p>
          </div>
        </Reveal>

        {/* 03 RG Prado: orange card */}
        <Reveal as="article" className="relative mt-6 grid items-end gap-x-16 gap-y-8 rounded-3xl bg-accent p-[clamp(28px,4vw,52px)] text-ink [grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr))]">
          {prado.badge && <Badge className="right-7 top-[-14px] px-3.5 py-[7px] text-[13px]">{prado.badge}</Badge>}
          <div>
            <Meta n={3} kind={prado.kind} tone="accent" />
            <h3 className={h3}>{prado.name}</h3>
            <p className="mt-3.5 max-w-[34em] text-[16.5px] font-medium leading-[1.55]">{prado.summary}</p>
          </div>
          <div className="flex flex-col">
            <ul aria-label="Features" className="flex flex-wrap gap-2">
              {prado.features.map((f) => (
                <li key={f} className="rounded-full bg-white/40 px-3 py-[5px] text-[13px] font-semibold">
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <BuiltWith items={prado.stack} label="font-medium" value="" />
            </div>
            <MagneticLink href={prado.url} className="pill-link mt-6 bg-ink text-cream hover:bg-white hover:text-ink">
              {prado.urlLabel} <span aria-hidden>↗</span>
            </MagneticLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
