import { motion } from 'framer-motion'
import { BellRing, CheckCircle2, MapPin, Phone, Sparkles } from 'lucide-react'
import { Button, Mark } from './ui'
import { contact } from '../content'
import graceplace from '../assets/graceplace.jpg'

const ease = [0.16, 1, 0.3, 1] as const

// The device frames and the sample site inside the phone are illustrations of hardware
// and of a client's site, so they keep fixed colours in both themes on purpose.
function Laptop() {
  return (
    <div className="relative">
      <div className="rounded-[18px] border-2 border-line bg-ink p-2 shadow-hard-lg">
        <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
          <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
          <span className="h-2.5 w-2.5 rounded-full bg-sun" />
          <span className="h-2.5 w-2.5 rounded-full bg-mint" />
          {/* The URL is centred in its own slot and "Live" sits at the end of the same row,
              so the sticker can never cover the URL and the phone mockup stays clear of it. */}
          <span className="flex min-w-0 flex-1 justify-end px-2 sm:justify-center">
            <span className="whitespace-nowrap rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-white/75 sm:px-3">graceplacewpg.ca</span>
          </span>
          <span className="sticker hidden shrink-0 -rotate-6 gap-1 bg-secondary px-2 py-0 text-[11px] min-[400px]:inline-flex">
            <Sparkles className="h-3 w-3" /> Live
          </span>
        </div>
        <img
          src={graceplace}
          alt="The GracePlace Winnipeg homepage, built by Olamilekan"
          className="block w-full rounded-[10px]"
          width={1283}
          height={680}
        />
      </div>
    </div>
  )
}

function Phone_() {
  return (
    <div className="w-[128px] rounded-[28px] border-2 border-line bg-ink p-[6px] shadow-hard sm:w-[158px]">
      <div className="overflow-hidden rounded-[22px] bg-white text-[#111]">
        <div className="flex justify-between px-4 pb-1 pt-2 text-[9px] font-bold">
          <span>9:41</span>
          <span>5G</span>
        </div>
        <div className="bg-[#163a62] px-3 pb-4 pt-3 text-white">
          <p className="text-[14px] font-bold leading-tight">Sample Plumbing Co.</p>
          <p className="mt-1 text-[9px] text-white/85">Drains, water heaters and repairs</p>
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
        <div className="m-2.5 mt-1 rounded-md border border-[#e2e4ea] p-2 text-[8.5px] text-[#555]">
          Request a quote
          <div className="my-1 h-1.5 rounded bg-[#eef0f4]" />
          <div className="mb-1.5 h-1.5 rounded bg-[#eef0f4]" />
          <div className="rounded bg-[#163a62] py-1 text-center font-bold text-white">Send</div>
        </div>
      </div>
    </div>
  )
}

function Chip({ icon, iconBg, title, sub, className }: { icon: React.ReactNode; iconBg: string; title: string; sub: string; className: string }) {
  return (
    <div className={`brut-sm flex items-center gap-3 rounded-2xl bg-base-100 px-3.5 py-2.5 ${className}`}>
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border-2 border-line text-ink ${iconBg}`}>{icon}</span>
      <span className="leading-tight">
        <span className="block text-[12.5px] font-bold">{title}</span>
        <span className="block text-[11px] text-muted">{sub}</span>
      </span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip gutter pb-16 pt-12 md:pb-24 md:pt-16">
      {/* Colour blobs behind the hero. Decorative only. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden" style={{ opacity: 'var(--blob-o)' }}>
        <div className="absolute -left-24 top-10 h-[340px] w-[340px] rounded-full bg-sun/60 blur-[90px] sm:h-[460px] sm:w-[460px]" />
        <div className="absolute right-[-120px] top-[-60px] h-[380px] w-[380px] rounded-full bg-secondary/40 blur-[100px] sm:h-[520px] sm:w-[520px]" />
        <div className="absolute bottom-[-80px] left-1/3 h-[320px] w-[320px] rounded-full bg-accent/35 blur-[100px] sm:h-[440px] sm:w-[440px]" />
        <div className="absolute bottom-20 right-1/4 h-[260px] w-[260px] rounded-full bg-primary/35 blur-[90px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="sticker -rotate-3 bg-mint">
              <span className="h-2 w-2 rounded-full bg-ink motion-safe:animate-pulse" />
              Open for new projects
            </span>
            <span className="sticker rotate-2 bg-base-100 text-base-content">
              <MapPin className="h-3.5 w-3.5" /> Winnipeg, MB
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease }}
            className="font-display text-[clamp(36px,5vw,66px)] font-extrabold leading-[1.04] tracking-[-0.04em]"
          >
            Websites as good as <Mark color="orange">the work</Mark> <Mark color="sun">you do.</Mark>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease }}
            className="mt-7 max-w-[34rem] text-[clamp(17px,1.5vw,19.5px)] leading-relaxed text-muted"
          >
            I design and build fast, modern websites for Winnipeg trades, churches and small businesses. You see a free preview of your
            homepage before you spend a dollar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button href="#contact" arrow>
              Get your free preview
            </Button>
            <Button href="#work" variant="ghost">
              See my work
            </Button>
          </motion.div>

          <p className="mt-6 text-[15px] text-muted">
            Or text{' '}
            <a
              href={`sms:${contact.phoneHref}`}
              className="font-bold text-base-content underline decoration-secondary decoration-[3px] underline-offset-4"
            >
              {contact.phoneDisplay}
            </a>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-[620px] pb-12 pt-28 sm:pt-6"
        >
          <div className="relative ml-auto w-[88%]">
            <Laptop />
            {/* Narrow phones: the title bar is too short for both, so "Live" moves to the
                laptop's bottom corner, clear of the URL bar. */}
            <span className="sticker absolute -bottom-3 -right-1 z-10 -rotate-6 gap-1 bg-secondary px-2 py-0.5 text-[11px] min-[400px]:hidden">
              <Sparkles className="h-3 w-3" /> Live
            </span>
          </div>
          <div className="absolute -bottom-3 left-0 motion-safe:animate-float sm:-bottom-6">
            <Phone_ />
          </div>
          <Chip
            className="absolute -right-2 top-[-26px] hidden motion-safe:animate-float-slow sm:flex"
            iconBg="bg-primary"
            icon={<BellRing className="h-4 w-4" />}
            title="New quote request"
            sub="Sent from your website"
          />
          <Chip
            className="absolute -right-4 bottom-16 hidden motion-safe:animate-float sm:flex"
            iconBg="bg-accent"
            icon={<MapPin className="h-4 w-4" />}
            title="Google Business Profile"
            sub="Set up and on the map"
          />
          <Chip
            className="absolute bottom-[-30px] right-10 hidden motion-safe:animate-float-slow md:flex"
            iconBg="bg-mint"
            icon={<CheckCircle2 className="h-4 w-4" />}
            title="Domain in your name"
            sub="yourbusiness.ca"
          />
        </motion.div>
      </div>
      <p className="relative mx-auto mt-14 max-w-6xl text-[13px] text-muted">
        Laptop: graceplacewpg.ca, built by me. Phone and notifications: an example of what your site can do.
      </p>
    </section>
  )
}
