// Bento grid originally adapted from "bento grid 01" by avanishverma4 on 21st.dev
// (https://21st.dev/@avanishverma4/components/bento-grid-01): 6-column layout and looping
// micro-animations, restyled to the v3 editorial design.
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { sections, why } from '../content'
import { EASE, Reveal, SPRING, useTick } from '../motion'
import { SectionHeading } from './ui'

const card = 'flex flex-col rounded-3xl p-[clamp(24px,3vw,36px)]'

function Text({ title, body, bodyClass = 'text-muted' }: { title: string; body: string; bodyClass?: string }) {
  return (
    <>
      <h3 className="text-[22px] font-bold tracking-[-.025em]">{title}</h3>
      <p className={`mt-2 text-[15.5px] leading-[1.55] ${bodyClass}`}>{body}</p>
    </>
  )
}

/** A page assembling itself: 5 blocks, one step every 650ms over 9 steps. */
function PreviewBuild() {
  const step = useTick(650, 9)
  const blocks: [string, ReactNode?][] = [
    ['h-[30px] w-[55%] rounded-md bg-accent'],
    ['h-[9px] w-[80%] rounded bg-[#5E574C]'],
    ['h-[9px] w-[60%] rounded bg-panel-frame'],
    ['h-[30px] w-[116px] rounded-full bg-cream'],
    [
      'grid grid-cols-3 gap-2',
      ['bg-panel-frame', 'bg-[#4A443B]', 'bg-[#5E574C]'].map((c) => <div key={c} className={`h-[58px] rounded-md ${c}`} />),
    ],
  ]
  return (
    <div aria-hidden className="w-full max-w-[380px] rounded-2xl border border-panel-frame bg-panel-raised p-4">
      <div className="mb-3.5 flex gap-1.5">
        {[0, 1, 2].map((k) => (
          <span key={k} className="h-2 w-2 rounded-full bg-panel-frame" />
        ))}
      </div>
      <div className="flex min-h-[200px] flex-col gap-3">
        {blocks.map(([cls, kids], i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ opacity: step > i ? 1 : 0.15, y: step > i ? 0 : 6 }}
            transition={{ duration: 0.45, ease: EASE }}
            className={cls}
          >
            {kids}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/** Domain pill with a pulsing dot, and an ink stamp that pops in every 3.2s. */
function Ownership() {
  const reduce = useReducedMotion()
  const pop = useTick(3200, 1000, 0)
  return (
    <div className="flex min-h-[140px] flex-1 flex-col items-center justify-center gap-3 pb-5">
      <div className="flex items-center gap-2.5 rounded-xl border border-line bg-paper px-4 py-2.5 font-mono text-[14px] font-medium">
        <span className="h-[9px] w-[9px] rounded-full bg-ok animate-pulse-ring" />
        {why.own.domain}
      </div>
      <motion.span
        key={pop}
        initial={reduce ? false : { scale: 1.25, rotate: -6, opacity: 0 }}
        animate={{ scale: 1, rotate: -3, opacity: 1 }}
        transition={{ duration: 0.6, ease: SPRING }}
        className="rounded-full bg-fg px-3 py-[5px] text-[12px] font-semibold text-paper"
      >
        {why.own.stamp}
      </motion.span>
    </div>
  )
}

/** Orange call button with three ripples (1 to 2.4, 2.4s, staggered 800ms). */
function TapToCall() {
  const reduce = useReducedMotion()
  return (
    <div className="grid min-h-[140px] flex-1 place-items-center pb-5">
      <div className="relative h-[60px] w-[60px]">
        {!reduce &&
          [0, 1, 2].map((k) => (
            <motion.span
              key={k}
              className="absolute inset-0 rounded-full border-2 border-accent"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ duration: 2.4, delay: k * 0.8, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
        <span className="relative grid h-[60px] w-[60px] place-items-center rounded-full bg-accent text-ink">
          <Phone className="h-6 w-6" />
        </span>
      </div>
    </div>
  )
}

/** Chat bubbles appear one by one every 1.6s and loop. All stay in the layout so the card never changes height. */
function Assistant() {
  const step = useTick(1600, 4)
  const msgs = why.assistant.chat
  const shown = (i: number) => i < Math.max(1, step)
  return (
    <div className="flex min-h-[180px] flex-col justify-end gap-2 pb-6">
      {msgs.map((m, i) => (
        <motion.div
          key={i}
          initial={false}
          animate={{ opacity: shown(i) ? 1 : 0, y: shown(i) ? 0 : 10, scale: shown(i) ? 1 : 0.97 }}
          transition={{ duration: 0.35, ease: EASE }}
          aria-hidden={!shown(i)}
          className={`max-w-[80%] px-3.5 py-[9px] text-[14px] font-medium ${
            i % 2 ? 'self-end rounded-[16px_16px_4px_16px] bg-accent text-ink' : 'self-start rounded-[16px_16px_16px_4px] bg-paper'
          }`}
        >
          {m}
        </motion.div>
      ))}
      <motion.div
        initial={false}
        animate={{ opacity: step === 3 ? 1 : 0, y: step === 3 ? 0 : 10, scale: step === 3 ? 1 : 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        aria-hidden={step !== 3}
        className="self-center rounded-full bg-ok-bg px-3 py-[5px] text-[12px] font-bold text-ok-fg"
      >
        {why.assistant.done}
      </motion.div>
    </div>
  )
}

/** Mini map with an ink pin that bobs 7px every 2s. Fixed colours: it sits on the orange card. */
function LocalMap() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mb-6 min-h-[150px] flex-1 overflow-hidden rounded-[14px] bg-[#F7D9C8]">
      <svg viewBox="0 0 260 120" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full">
        <path d="M0 78 C60 62 90 90 140 74 S220 52 260 62" stroke="#17140F" strokeOpacity=".75" strokeWidth="5" fill="none" />
        <path d="M120 0 L128 120 M40 0 L70 120 M200 0 L180 120 M0 34 L260 26 M0 104 L260 110" stroke="#17140F" strokeOpacity=".15" strokeWidth="1.5" />
      </svg>
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[44%] -ml-[11px] -mt-[22px]"
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="h-[22px] w-[22px] -rotate-45 rounded-[50%_50%_50%_0] bg-ink shadow-[0_0_0_4px_rgba(23,20,15,.12)]" />
      </motion.div>
      <span className="absolute bottom-2.5 left-3 rounded-[5px] bg-white px-[7px] py-0.5 text-[11px] font-bold text-ink">{why.local.pin}</span>
    </div>
  )
}

export default function Why() {
  return (
    <section id="why" className="wrap section-gap">
      <SectionHeading s={sections.why} size="h2-68" />

      <div className="mt-14 grid grid-cols-1 gap-4 min-[900px]:grid-cols-6">
        <Reveal className={`${card} overflow-hidden bg-panel text-cream min-[900px]:col-span-3 min-[900px]:row-span-2`}>
          <div className="grid flex-1 place-items-center pb-7 pt-3">
            <PreviewBuild />
          </div>
          <Text title={why.preview.title} body={why.preview.body} bodyClass="text-panel-muted" />
        </Reveal>

        <Reveal delay={80} className={`${card} border border-line bg-surface min-[900px]:col-span-3`}>
          <Ownership />
          <Text title={why.own.title} body={why.own.body} />
        </Reveal>

        <Reveal delay={160} className={`${card} border border-line bg-surface min-[900px]:col-span-3`}>
          <TapToCall />
          <Text title={why.phones.title} body={why.phones.body} />
        </Reveal>

        <Reveal className={`${card} border border-line bg-surface min-[900px]:col-span-4`}>
          <Assistant />
          <Text title={why.assistant.title} body={why.assistant.body} />
        </Reveal>

        <Reveal delay={80} className={`${card} bg-accent text-ink min-[900px]:col-span-2`}>
          <LocalMap />
          <Text title={why.local.title} body={why.local.body} bodyClass="font-medium" />
        </Reveal>
      </div>
    </section>
  )
}
