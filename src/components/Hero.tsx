import { motion } from 'framer-motion'
import { BellRing, CheckCircle2, MapPin, Phone } from 'lucide-react'
import { Button } from './ui'
import { contact } from '../content'
import graceplace from '../assets/graceplace.jpg'

const ease = [0.16, 1, 0.3, 1] as const

function Laptop() {
  return (
    <div className="relative">
      <div className="rounded-[18px] border border-white/15 bg-[#0d1030] p-2 shadow-[0_40px_120px_-30px_rgba(124,92,255,.55)]">
        <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-[11px] text-white/55">graceplacewpg.ca</span>
        </div>
        <img
          src={graceplace}
          alt="The GracePlace Winnipeg homepage, built by Olamilekan"
          className="block w-full rounded-[10px]"
          width={1283}
          height={680}
        />
      </div>
      <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-2xl bg-gradient-to-b from-[#2a2d4d] to-[#14162e]" />
    </div>
  )
}

function Phone_() {
  return (
    <div className="w-[128px] rounded-[28px] border border-white/20 bg-[#0b0b12] p-[6px] shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] sm:w-[158px]">
      <div className="overflow-hidden rounded-[24px] bg-white text-[#111]">
        <div className="flex justify-between px-4 pb-1 pt-2 text-[9px] font-bold">
          <span>9:41</span>
          <span>5G</span>
        </div>
        <div className="bg-[#163a62] px-3 pb-4 pt-3 text-white">
          <p className="font-display text-[14px] font-bold leading-tight">Sample Plumbing Co.</p>
          <p className="mt-1 text-[9px] text-white/80">Drains, water heaters and repairs</p>
          <span className="mt-2.5 inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[9px] font-bold text-[#163a62]">
            <Phone className="h-2.5 w-2.5" /> Call now
          </span>
        </div>
        <div className="grid gap-1.5 p-2.5">
          {['Drain cleaning', 'Water heaters', 'Leak repair'].map((s) => (
            <div key={s} className="rounded border-l-2 border-[#163a62] bg-[#f1f3f7] px-2 py-1.5 text-[9px] font-semibold">
              {s}
            </div>
          ))}
        </div>
        <div className="m-2.5 mt-1 rounded-md border border-[#e2e4ea] p-2 text-[8.5px] text-[#666]">
          Request a quote
          <div className="my-1 h-1.5 rounded bg-[#eef0f4]" />
          <div className="mb-1.5 h-1.5 rounded bg-[#eef0f4]" />
          <div className="rounded bg-[#163a62] py-1 text-center font-bold text-white">Send</div>
        </div>
      </div>
    </div>
  )
}

function Chip({ icon, title, sub, className }: { icon: React.ReactNode; title: string; sub: string; className: string }) {
  return (
    <div className={`glass flex items-center gap-3 rounded-2xl px-3.5 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,.9)] ${className}`}>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10">{icon}</span>
      <span className="leading-tight">
        <span className="block text-[12.5px] font-semibold text-white">{title}</span>
        <span className="block text-[11px] text-mist">{sub}</span>
      </span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip gutter pb-20 pt-14 md:pb-28 md:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-[13px] font-medium text-white/80"
          >
            <span className="relative flex h-5 items-center rounded-full bg-emerald-400/15 px-2 text-[11px] font-semibold text-emerald-300">
              <span className="mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Open
            </span>
            Web developer in Winnipeg
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease }}
            className="font-display text-[clamp(44px,6.2vw,80px)] font-extrabold leading-[0.98] tracking-[-0.035em]"
          >
            Websites as good as <span className="text-grad">the work you do.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="mt-7 max-w-[34rem] text-[clamp(17px,1.5vw,19.5px)] leading-relaxed text-mist"
          >
            I design and build fast, modern websites for Winnipeg trades, churches and small businesses. You see a free preview of your
            homepage before you spend a dollar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button href="#contact" arrow>
              Get your free preview
            </Button>
            <Button href="#work" variant="ghost">
              See my work
            </Button>
          </motion.div>

          <p className="mt-6 text-[14px] text-mist">
            Or text <a href={`sms:${contact.phoneHref}`} className="font-semibold text-white underline decoration-white/25 underline-offset-4 hover:decoration-rose">{contact.phoneDisplay}</a>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[620px] pb-12 pt-24 sm:pt-0"
        >
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(255,46,126,.28),rgba(124,92,255,.14)_55%,transparent)] blur-2xl" />
          <div className="ml-auto w-[86%]">
            <Laptop />
          </div>
          <div className="absolute -bottom-3 left-0 animate-float sm:-bottom-6">
            <Phone_ />
          </div>
          <Chip
            className="absolute -right-2 top-[-18px] hidden animate-float-slow sm:flex"
            icon={<BellRing className="h-4 w-4 text-ember" />}
            title="New quote request"
            sub="Sent from your website"
          />
          <Chip
            className="absolute -right-4 bottom-16 hidden animate-float sm:flex"
            icon={<MapPin className="h-4 w-4 text-sky" />}
            title="Google Business Profile"
            sub="Set up and on the map"
          />
          <Chip
            className="absolute bottom-[-30px] right-10 hidden animate-float-slow md:flex"
            icon={<CheckCircle2 className="h-4 w-4 text-emerald-300" />}
            title="Domain in your name"
            sub="yourbusiness.ca"
          />
        </motion.div>
      </div>
      <p className="mx-auto mt-14 max-w-6xl text-[12.5px] text-white/40">
        Laptop: graceplacewpg.ca, built by me. Phone and notifications: an example of what your site can do.
      </p>
    </section>
  )
}
