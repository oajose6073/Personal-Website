import { ArrowUpRight, Check, Lock, Search, Star } from 'lucide-react'
import { Mark, SectionHeading } from './ui'
import { projects, trades } from '../content'
import graceplace from '../assets/graceplace.jpg'

function Marquee() {
  const row = [...trades, ...trades]
  return (
    <div className="overflow-x-clip py-6">
      <div className="-mx-4 -rotate-[1.5deg] border-y-2 border-line bg-secondary py-4 text-ink">
        <div className="flex w-max animate-marquee gap-8 motion-reduce:animate-none">
          {row.map((t, i) => (
            <span key={i} aria-hidden={i >= trades.length} className="flex items-center gap-8 font-display text-[20px] font-bold tracking-tight sm:text-[24px]">
              {t}
              <Star className="h-5 w-5 fill-ink" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Tags that sit on a saturated card. Ink on a fixed fill, so AA in both themes. */
function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <div className="mt-5">
      {label && <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.12em]">{label}</p>}
      <ul className="flex flex-wrap gap-2">
        {items.map((f) => (
          <li key={f} className="rounded-full border-2 border-ink bg-white/40 px-3 py-0.5 text-[12.5px] font-semibold text-ink">
            {f}
          </li>
        ))}
      </ul>
    </div>
  )
}

function VisitLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      className="group mt-6 inline-flex items-center gap-1.5 self-start rounded-full border-2 border-ink bg-ink px-4 py-2 font-display text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      {label}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

// An illustration of the app, not a screenshot. Fixed colours: it depicts the app's own UI.
function AppPreview() {
  const rows = [
    { who: 'Sunday meeting', status: 'Pending review', tone: 'bg-amber-100 text-amber-900' },
    { who: 'Wednesday prayer', status: 'Approved', tone: 'bg-emerald-100 text-emerald-900' },
    { who: 'Sunday meeting', status: 'Approved', tone: 'bg-emerald-100 text-emerald-900' },
  ]
  return (
    <div className="rounded-2xl border-2 border-ink bg-[#f7f5f1] p-4 text-[#2a2520] shadow-[5px_5px_0_0_#15110E]">
      <div className="flex items-center justify-between border-b border-black/10 pb-3 text-[12px]">
        <span className="font-semibold">GracePlace</span>
        <span className="flex gap-3 text-black/60">
          <span>Feed</span>
          <span className="font-semibold text-black/85">Review queue</span>
          <span>Members</span>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-[12px] text-black/55">
        <Search className="h-3.5 w-3.5" /> Search by name or date
      </div>
      <div className="mt-3 grid gap-2">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center justify-between gap-2 rounded-lg border border-black/[0.07] bg-white px-3 py-2.5">
            <span>
              <span className="block text-[12.5px] font-semibold">Word from {r.who}</span>
              <span className="mt-1 block h-1.5 w-24 rounded bg-black/[0.07] sm:w-32" />
            </span>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${r.tone}`}>{r.status}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] text-black/60">
        <Lock className="h-3 w-3" /> Invite only. Sign in with Google or an email link.
      </div>
    </div>
  )
}

function Kind({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex w-fit self-start -rotate-2 rounded-full border-2 border-ink bg-white px-3 py-0.5 text-[12.5px] font-bold text-ink">{children}</p>
  )
}

export default function Work() {
  const [grace, words, prado] = projects
  return (
    <section id="work" className="relative scroll-mt-24 pb-20 md:pb-24">
      <Marquee />
      <div className="gutter pt-16 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Selected work"
            fill="orange"
            title={
              <>
                Real sites, <Mark color="pink">live right now.</Mark>
              </>
            }
            intro="A church website, a private app for the same church, and a site for a local trade. Every one of them is real, and built by me."
          />

          {/* GracePlace: orange */}
          <article className="brut mt-14 overflow-hidden rounded-[28px] bg-primary text-ink">
            <div className="grid lg:grid-cols-[1.25fr_1fr]">
              <div className="border-b-2 border-ink p-5 sm:p-8 lg:border-b-0 lg:border-r-2">
                <img
                  src={graceplace}
                  alt="GracePlace Winnipeg homepage"
                  className="w-full rounded-xl border-2 border-ink shadow-[5px_5px_0_0_#15110E] transition-transform duration-500 hover:-rotate-1 motion-reduce:transition-none motion-reduce:hover:rotate-0"
                  loading="lazy"
                  width={1283}
                  height={680}
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <Kind>{grace.kind}</Kind>
                <h3 className="mt-4 font-display text-[clamp(24px,3vw,32px)] font-extrabold leading-tight tracking-tight">{grace.name}</h3>
                <p className="mt-4 leading-relaxed">{grace.summary}</p>
                <Tags items={grace.features} />
                <VisitLink url={grace.url!} label={grace.urlLabel!} />
              </div>
            </div>
          </article>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
            {/* GracePlace Words: blue */}
            <article className="brut rounded-[28px] bg-accent p-7 text-ink sm:p-10">
              <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center lg:grid-cols-1 xl:grid-cols-[1fr_1fr]">
                <div>
                  <Kind>{words.kind}</Kind>
                  <h3 className="mt-4 font-display text-[clamp(22px,2.6vw,28px)] font-extrabold leading-tight tracking-tight">{words.name}</h3>
                  <p className="mt-4 leading-relaxed">{words.summary}</p>
                  <ul className="mt-5 grid gap-2">
                    {words.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[14.5px] font-medium">
                        <Check className="h-4 w-4 shrink-0" strokeWidth={3} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <AppPreview />
                  <p className="mt-3 text-[12.5px] font-medium">{words.note}</p>
                </div>
              </div>
            </article>

            {/* RG Prado: yellow */}
            <article className="brut flex flex-col justify-between rounded-[28px] bg-sun p-7 text-ink sm:p-10">
              <div>
                <Kind>{prado.kind}</Kind>
                <h3 className="mt-4 font-display text-[clamp(22px,2.6vw,28px)] font-extrabold leading-tight tracking-tight">{prado.name}</h3>
                <p className="mt-4 leading-relaxed">{prado.summary}</p>
                <Tags items={prado.features} />
              </div>
              <VisitLink url={prado.url!} label={prado.urlLabel!} />
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
