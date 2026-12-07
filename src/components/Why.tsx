// Bento grid adapted from "bento grid 01" by avanishverma4 on 21st.dev
// (https://21st.dev/@avanishverma4/components/bento-grid-01): same 6-column layout
// and looping micro-animations, rewritten for Olamilekan's offer and palette.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, KeyRound, MapPin, MessageSquareText, Phone, Smartphone } from 'lucide-react'
import { SectionHeading } from './ui'

function useTick(ms: number, n: number) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % n), ms)
    return () => clearInterval(id)
  }, [ms, n])
  return i
}

function Card({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.05] sm:p-7 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_0%_0%,rgba(255,255,255,.05),transparent)]" />
      {children}
    </div>
  )
}

function Label({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="relative mt-auto pt-5">
      <h3 className="flex items-center gap-2 font-display text-[20px] font-bold tracking-tight">
        {icon}
        {title}
      </h3>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-mist">{body}</p>
    </div>
  )
}

/** A page assembling itself, block by block. */
function PreviewBuild() {
  const step = useTick(650, 9)
  const blocks = [
    'h-8 w-1/2 rounded-md bg-grad',
    'h-2.5 w-4/5 rounded bg-white/25',
    'h-2.5 w-3/5 rounded bg-white/15',
    'h-8 w-28 rounded-full bg-white',
    'grid grid-cols-3 gap-2',
  ]
  return (
    <div className="relative mx-auto w-full max-w-[360px] rounded-2xl border border-white/10 bg-[#0d1030] p-4 shadow-[0_20px_60px_-25px_rgba(255,46,126,.5)]">
      <div className="mb-3 flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <div className="flex min-h-[190px] flex-col gap-3">
        {blocks.map((b, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ opacity: step > i ? 1 : 0.18, y: step > i ? 0 : 6 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={b}
          >
            {i === 4 && [0, 1, 2].map((k) => <div key={k} className="h-14 rounded-md bg-white/10" />)}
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
    <div className="flex h-full min-h-[150px] flex-col justify-end gap-2">
      <AnimatePresence initial={false}>
        {msgs.slice(0, Math.max(1, step)).map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-[13px] ${
              m.me ? 'self-end rounded-br-md bg-grad text-white' : 'self-start rounded-bl-md bg-white/10 text-white/90'
            }`}
          >
            {m.text}
          </motion.div>
        ))}
      </AnimatePresence>
      <motion.div
        animate={{ opacity: step === 3 ? 1 : 0 }}
        className="self-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11.5px] font-medium text-emerald-200"
      >
        Job details texted to you
      </motion.div>
    </div>
  )
}

/** A phone with a pulsing tap to call button. */
function TapToCall() {
  return (
    <div className="flex min-h-[130px] items-center justify-center">
      <div className="relative">
        {[0, 1, 2].map((k) => (
          <motion.span
            key={k}
            className="absolute inset-0 rounded-full border border-ember/50"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 2.4, opacity: 0 }}
            transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.8, ease: 'easeOut' }}
          />
        ))}
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-grad shadow-[0_10px_30px_-8px_rgba(255,46,126,.8)]">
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
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1030] px-4 py-2.5 font-mono text-[14px] text-white/85">
        <span className="text-emerald-300">●</span> yourbusiness.ca
      </div>
      <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[12px] text-mist">Registered to: you</span>
    </div>
  )
}

/** Winnipeg pin. */
function Local() {
  return (
    <div className="flex min-h-[130px] items-center justify-center">
      <div className="relative h-24 w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d1030]">
        <svg viewBox="0 0 260 96" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d="M0 62 C60 50 90 70 140 58 S220 40 260 48" stroke="rgba(63,213,255,.35)" strokeWidth="6" fill="none" />
          <path d="M120 0 L128 96 M40 0 L70 96 M200 0 L180 96 M0 30 L260 22 M0 80 L260 86" stroke="rgba(255,255,255,.07)" strokeWidth="1.5" />
        </svg>
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MapPin className="h-8 w-8 fill-rose/30 text-rose" />
        </motion.div>
        <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-white/60">Winnipeg</span>
      </div>
    </div>
  )
}

export default function Why() {
  return (
    <section id="why" className="gutter scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why work with me"
          title={
            <>
              Built for people who would rather <span className="text-grad">be on the job.</span>
            </>
          }
          intro="You run the business. I handle the website, from the first preview to every change after, and you deal with me directly."
        />

        <div className="mt-14 grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-6">
          <Card className="md:col-span-3 md:row-span-2">
            <div className="flex flex-1 items-center justify-center py-4">
              <PreviewBuild />
            </div>
            <Label
              icon={<Smartphone className="h-5 w-5 text-ember" />}
              title="See it before you pay"
              body="I build a preview of your homepage for free, with your real services and phone number. If you do not like it, you have lost nothing."
            />
          </Card>
          <Card className="md:col-span-3">
            <Ownership />
            <Label icon={<KeyRound className="h-5 w-5 text-emerald-300" />} title="You own it" body="The domain is registered in your name, so the site stays yours no matter what." />
          </Card>
          <Card className="md:col-span-3">
            <TapToCall />
            <Label icon={<Phone className="h-5 w-5 text-rose" />} title="Built for phones" body="A tap to call button and a quote form that sends requests to your email." />
          </Card>
          <Card className="md:col-span-4">
            <Assistant />
            <Label
              icon={<Bot className="h-5 w-5 text-violet" />}
              title="An assistant that answers at 2 a.m."
              body="Optional. It answers common questions, collects the customer's details and texts you the job. You decide what it says."
            />
          </Card>
          <Card className="md:col-span-2">
            <Local />
            <Label icon={<MessageSquareText className="h-5 w-5 text-sky" />} title="Local and direct" body="Based in Winnipeg. You text me, not a ticket system." />
          </Card>
        </div>
      </div>
    </section>
  )
}
