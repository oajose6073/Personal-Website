// Bento grid adapted from "bento grid 01" by avanishverma4 on 21st.dev
// (https://21st.dev/@avanishverma4/components/bento-grid-01): same 6-column layout
// and looping micro-animations, rewritten for Olamilekan's offer and palette.
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Bot, KeyRound, MapPin, MessageSquareText, Phone, Smartphone } from 'lucide-react'
import { Mark, SectionHeading } from './ui'

/** Steps through 0..n-1. With reduced motion it holds on the last step, so everything is shown. */
function useTick(ms: number, n: number) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(n - 1)
  useEffect(() => {
    if (reduce) {
      setI(n - 1)
      return
    }
    const id = setInterval(() => setI((v) => (v + 1) % n), ms)
    return () => clearInterval(id)
  }, [ms, n, reduce])
  return i
}

function Card({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`brut lift relative flex flex-col overflow-hidden rounded-[24px] bg-base-100 p-6 sm:p-7 ${className}`}>{children}</div>
}

function Label({ icon, iconBg, title, body }: { icon: React.ReactNode; iconBg: string; title: string; body: string }) {
  return (
    <div className="relative mt-auto pt-5">
      <h3 className="flex items-center gap-2.5 font-display text-[18px] font-bold tracking-tight sm:text-[19px]">
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 border-line text-ink ${iconBg}`}>{icon}</span>
        {title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
    </div>
  )
}

/** A page assembling itself, block by block. */
function PreviewBuild() {
  const step = useTick(650, 9)
  const blocks = [
    'h-8 w-1/2 rounded-md bg-primary',
    'h-2.5 w-4/5 rounded bg-base-content/30',
    'h-2.5 w-3/5 rounded bg-base-content/20',
    'h-8 w-28 rounded-full border-2 border-line bg-sun',
    'grid grid-cols-3 gap-2',
  ]
  return (
    <div className="relative mx-auto w-full max-w-[360px] rounded-2xl border-2 border-line bg-base-200 p-4">
      <div className="mb-3 flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-secondary" />
        <span className="h-2 w-2 rounded-full bg-sun" />
        <span className="h-2 w-2 rounded-full bg-mint" />
      </div>
      <div className="flex min-h-[190px] flex-col gap-3">
        {blocks.map((b, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ opacity: step > i ? 1 : 0.2, y: step > i ? 0 : 6 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={b}
          >
            {i === 4 &&
              ['bg-secondary/70', 'bg-accent/70', 'bg-mint/80'].map((c) => <div key={c} className={`h-14 rounded-md border-2 border-line ${c}`} />)}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/** Chat bubbles for the optional AI assistant. */
function Assistant() {
  const step = useTick(1600, 4)
  const msgs = [
    { me: false, text: 'Do you move skid steers?' },
    { me: true, text: 'Yes. What is the pickup address?' },
    { me: false, text: '1200 Main St, today if possible' },
  ]
  return (
    // Every bubble stays in the layout and only fades, so the card never changes height
    // (a changing height shifted every section below it while the page scrolled).
    <div className="flex h-full min-h-[170px] flex-col justify-end gap-2">
      {msgs.map((m, i) => {
        const shown = i < Math.max(1, step)
        return (
          <motion.div
            key={i}
            initial={false}
            animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 10, scale: shown ? 1 : 0.97 }}
            transition={{ duration: 0.35 }}
            aria-hidden={!shown}
            className={`max-w-[80%] rounded-2xl border-2 border-line px-3.5 py-2 text-[13.5px] font-medium ${
              m.me ? 'self-end rounded-br-md bg-secondary text-ink' : 'self-start rounded-bl-md bg-base-200'
            }`}
          >
            {m.text}
          </motion.div>
        )
      })}
      <motion.div
        initial={false}
        animate={{ opacity: step === 3 ? 1 : 0 }}
        className="self-center rounded-full border-2 border-line bg-mint px-3 py-1 text-[12px] font-bold text-ink"
      >
        Job details texted to you
      </motion.div>
    </div>
  )
}

/** A phone with a pulsing tap to call button. */
function TapToCall() {
  const reduce = useReducedMotion()
  return (
    <div className="flex min-h-[130px] items-center justify-center">
      <div className="relative">
        {!reduce &&
          [0, 1, 2].map((k) => (
            <motion.span
              key={k}
              className="absolute inset-0 rounded-full border-2 border-primary"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.8, ease: 'easeOut' }}
            />
          ))}
        <span className="relative grid h-14 w-14 place-items-center rounded-full border-2 border-line bg-primary text-ink shadow-hard-sm">
          <Phone className="h-6 w-6" />
        </span>
      </div>
    </div>
  )
}

/** A domain that belongs to the client. */
function Ownership() {
  return (
    <div className="flex min-h-[130px] flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-2 rounded-xl border-2 border-line bg-base-200 px-4 py-2.5 font-mono text-[14px] font-semibold">
        <span className="h-2.5 w-2.5 rounded-full border border-line bg-mint" /> yourbusiness.ca
      </div>
      <span className="-rotate-2 rounded-full border-2 border-line bg-sun px-3 py-1 text-[12px] font-bold text-ink">Registered to: you</span>
    </div>
  )
}

/** Winnipeg pin. */
function Local() {
  const reduce = useReducedMotion()
  return (
    <div className="flex min-h-[130px] items-center justify-center">
      <div className="relative h-24 w-full max-w-[260px] overflow-hidden rounded-2xl border-2 border-line bg-base-200">
        <svg viewBox="0 0 260 96" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d="M0 62 C60 50 90 70 140 58 S220 40 260 48" className="stroke-accent" strokeWidth="6" fill="none" />
          <path d="M120 0 L128 96 M40 0 L70 96 M200 0 L180 96 M0 30 L260 22 M0 80 L260 86" className="stroke-base-content/15" strokeWidth="1.5" />
        </svg>
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MapPin className="h-8 w-8 fill-secondary text-base-content" />
        </motion.div>
        <span className="absolute bottom-2 left-3 rounded bg-base-100 px-1.5 text-[11px] font-bold">Winnipeg</span>
      </div>
    </div>
  )
}

export default function Why() {
  return (
    <section id="why" className="gutter py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why work with me"
          fill="blue"
          tilt={2}
          title={
            <>
              Built for people who would rather <Mark color="mint">be on the job.</Mark>
            </>
          }
          intro="You run the business. I handle the website, from the first preview to every change after, and you deal with me directly."
        />

        <div className="mt-14 grid auto-rows-auto grid-cols-1 gap-6 md:grid-cols-6">
          <Card className="md:col-span-3 md:row-span-2">
            <div className="flex flex-1 items-center justify-center py-4">
              <PreviewBuild />
            </div>
            <Label
              iconBg="bg-primary"
              icon={<Smartphone className="h-4 w-4" />}
              title="See it before you pay"
              body="I build a preview of your homepage for free, with your real services and phone number. If you do not like it, you have lost nothing."
            />
          </Card>
          <Card className="md:col-span-3">
            <Ownership />
            <Label iconBg="bg-mint" icon={<KeyRound className="h-4 w-4" />} title="You own it" body="The domain is registered in your name, so the site stays yours no matter what." />
          </Card>
          <Card className="md:col-span-3">
            <TapToCall />
            <Label iconBg="bg-secondary" icon={<Phone className="h-4 w-4" />} title="Built for phones" body="A tap to call button and a quote form that sends requests to your email." />
          </Card>
          <Card className="md:col-span-4">
            <Assistant />
            <Label
              iconBg="bg-accent"
              icon={<Bot className="h-4 w-4" />}
              title="An assistant that answers at 2 a.m."
              body="Optional. It answers common questions, collects the customer's details and texts you the job. You decide what it says."
            />
          </Card>
          <Card className="md:col-span-2">
            <Local />
            <Label iconBg="bg-sun" icon={<MessageSquareText className="h-4 w-4" />} title="Local and direct" body="Based in Winnipeg. You text me, not a ticket system." />
          </Card>
        </div>
      </div>
    </section>
  )
}
