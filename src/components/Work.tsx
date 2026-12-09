import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion'
import { Lock, Pause, Play, Search, Sparkle } from 'lucide-react'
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

/** A browser window with the site's address in its bar, framing a screenshot. */
function BrowserFrame({ url, action, children }: { url: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-device p-2 shadow-mock">
      <div className="flex items-center gap-1.5 px-1 pb-2 pt-0.5">
        <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-panel-frame" />
        <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-panel-frame" />
        <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-panel-frame" />
        <span className="ml-1 min-w-0 truncate rounded-md bg-[#2A251E] px-2.5 py-[3px] font-mono text-[11px] text-[#A39B8D]">{url}</span>
        {action && <span className="ml-auto shrink-0">{action}</span>}
      </div>
      <div className="overflow-hidden rounded-md">{children}</div>
    </div>
  )
}

/**
 * The featured site's scroll recording. Plays only while on screen and pauses when it leaves;
 * with reduced motion it never plays and shows only its poster. The button lets anyone pause it.
 */
function SiteVideo({ url }: { url: string }) {
  const v = work.featuredVideo
  const base = import.meta.env.BASE_URL
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const [stopped, setStopped] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (reduce || stopped) {
      video.pause()
      return
    }
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.25 },
    )
    io.observe(video)
    return () => {
      io.disconnect()
      video.pause()
    }
  }, [reduce, stopped])

  const toggle = (
    <button
      type="button"
      onClick={() => setStopped(playing)}
      aria-label={playing ? v.pause : v.play}
      className="grid h-7 w-7 place-items-center rounded-full bg-[#2A251E] text-[#D9D2C5] transition-colors hover:bg-accent hover:text-ink"
    >
      {playing ? <Pause className="h-3.5 w-3.5" fill="currentColor" /> : <Play className="h-3.5 w-3.5" fill="currentColor" />}
    </button>
  )

  return (
    <BrowserFrame url={url} action={reduce ? undefined : toggle}>
      <video
        ref={ref}
        className="block aspect-[8/5] w-full bg-[#F2F4F3] object-cover"
        src={base + v.src}
        poster={base + v.poster}
        aria-label={v.label}
        muted
        loop
        playsInline
        preload="none"
        width={960}
        height={600}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </BrowserFrame>
  )
}

const h3Small = 'mt-4 text-[clamp(22px,2vw,26px)] font-bold leading-[1.1] tracking-[-.03em]'

export default function Work() {
  const [prado, grace, words] = projects
  return (
    <section id="work" className="pt-[clamp(64px,8vw,100px)]">
      <Marquee />
      <div className="wrap pt-[clamp(80px,10vw,130px)]">
        <SectionHeading s={sections.work} />

        {/* 01 RG Prado: the featured case study, orange card with the live site in a browser window */}
        <Reveal as="article" className="relative mt-16 grid items-center gap-x-14 gap-y-10 rounded-3xl bg-accent p-[clamp(24px,4vw,52px)] text-ink lg:grid-cols-[1fr_1.2fr]">
          {prado.badge && <Badge className="right-7 top-[-14px] px-3.5 py-[7px] text-[13px]">{prado.badge}</Badge>}
          <div>
            <Meta n={1} kind={prado.kind} tone="accent" />
            <h3 className={h3}>{prado.name}</h3>
            <p className="mt-3.5 max-w-[34em] text-[16.5px] font-medium leading-[1.55]">{prado.summary}</p>
            <ul aria-label="Features" className="mt-6 flex flex-wrap gap-2">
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
          <ClipReveal className="w-full">
            <div>
              <SiteVideo url={prado.urlLabel ?? ''} />
            </div>
          </ClipReveal>
        </Reveal>

        {/* Also built: two smaller, equal cards */}
        <p className="mt-16 font-mono text-[12px] font-medium uppercase tracking-[.14em] text-muted-3">{work.alsoBuilt}</p>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {/* 02 GracePlace Winnipeg: white card */}
          <Reveal as="article" className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="bg-panel p-[clamp(18px,2.5vw,28px)]">
              <BrowserFrame url={grace.urlLabel ?? ''}>
                <img src={graceplace} alt={work.graceplaceAlt} className="block w-full" loading="lazy" width={1283} height={680} />
              </BrowserFrame>
            </div>
            <div className="flex flex-1 flex-col p-[clamp(24px,3vw,36px)]">
              <Meta n={2} kind={grace.kind} tone="surface" />
              <h3 className={h3Small}>{grace.name}</h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.55] text-muted">{grace.shortSummary ?? grace.summary}</p>
              <div className="mt-4">
                <BuiltWith items={grace.shortStack ?? grace.stack} label="text-fg" value="text-muted-3" />
              </div>
              <div className="mt-auto pt-6">
                <MagneticLink href={grace.url} className="pill-link bg-fg text-paper hover:bg-accent hover:text-ink">
                  {grace.urlLabel} <span aria-hidden>↗</span>
                </MagneticLink>
              </div>
            </div>
          </Reveal>

          {/* 03 GracePlace Words: ink card with the app illustration */}
          <Reveal as="article" className="flex flex-col overflow-hidden rounded-3xl bg-panel text-cream">
            <div className="p-[clamp(18px,2.5vw,28px)] pb-0">
              <AppMock />
            </div>
            <div className="flex flex-1 flex-col p-[clamp(24px,3vw,36px)]">
              <Meta n={3} kind={words.kind} tone="panel" />
              <h3 className={h3Small}>{words.name}</h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.55] text-panel-muted">{words.shortSummary ?? words.summary}</p>
              <div className="mt-4">
                <BuiltWith items={words.shortStack ?? words.stack} label="text-cream" value="text-panel-mono" />
              </div>
              <p className="mt-auto flex items-start gap-2 pt-6 text-[13px] text-panel-mono">
                <Lock aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {words.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
