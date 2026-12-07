import { ArrowUpRight, Check, Lock, Search } from 'lucide-react'
import { SectionHeading } from './ui'
import { projects, trades } from '../content'
import graceplace from '../assets/graceplace.jpg'

function Marquee() {
  const row = [...trades, ...trades]
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-[22px] font-semibold tracking-tight text-white/35">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((f) => (
        <li key={f} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12.5px] font-medium text-white/75">
          {f}
        </li>
      ))}
    </ul>
  )
}

function VisitLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      className="group mt-6 inline-flex items-center gap-1.5 font-display text-[17px] font-semibold text-white underline decoration-white/20 underline-offset-[6px] transition hover:decoration-rose"
    >
      {label}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

function AppPreview() {
  const rows = [
    { who: 'Sunday meeting', status: 'Pending review', tone: 'bg-amber-100 text-amber-800' },
    { who: 'Wednesday prayer', status: 'Approved', tone: 'bg-emerald-100 text-emerald-800' },
    { who: 'Sunday meeting', status: 'Approved', tone: 'bg-emerald-100 text-emerald-800' },
  ]
  return (
    <div className="rounded-2xl border border-white/10 bg-[#f7f5f1] p-4 text-[#2a2520] shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)]">
      <div className="flex items-center justify-between border-b border-black/10 pb-3 text-[12px]">
        <span className="font-semibold">GracePlace</span>
        <span className="flex gap-3 text-black/50">
          <span>Feed</span>
          <span className="font-semibold text-black/80">Review queue</span>
          <span>Members</span>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-[12px] text-black/40">
        <Search className="h-3.5 w-3.5" /> Search by name or date
      </div>
      <div className="mt-3 grid gap-2">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-black/[0.07] bg-white px-3 py-2.5">
            <span>
              <span className="block text-[12.5px] font-semibold">Word from {r.who}</span>
              <span className="mt-1 block h-1.5 w-32 rounded bg-black/[0.07]" />
            </span>
            <span className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${r.tone}`}>
              {r.status}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] text-black/45">
        <Lock className="h-3 w-3" /> Invite only. Sign in with Google or an email link.
      </div>
    </div>
  )
}

export default function Work() {
  const [grace, words, prado] = projects
  return (
    <section id="work" className="relative scroll-mt-24 pb-20 md:pb-24">
      <Marquee />
      <div className="gutter pt-20 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Real sites, <span className="text-grad">live right now.</span>
              </>
            }
            intro="A church website, a private app for the same church, and a site for a local trade. Every one of them is real, and built by me."
          />

          <article className="ring-grad mt-14 overflow-hidden rounded-[28px] bg-white/[0.03]">
            <div className="grid lg:grid-cols-[1.25fr_1fr]">
              <div className="relative overflow-hidden bg-[#0d1030] p-5 sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,rgba(255,107,44,.25),transparent)]" />
                <img
                  src={graceplace}
                  alt="GracePlace Winnipeg homepage"
                  className="relative w-full rounded-xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] transition-transform duration-700 hover:scale-[1.015]"
                  loading="lazy"
                  width={1283}
                  height={680}
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-[13px] font-semibold text-ember">{grace.kind}</p>
                <h3 className="mt-2 font-display text-[32px] font-bold tracking-tight">{grace.name}</h3>
                <p className="mt-4 leading-relaxed text-mist">{grace.summary}</p>
                <Tags items={grace.features} />
                <VisitLink url={grace.url!} label={grace.urlLabel!} />
              </div>
            </div>
          </article>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <article className="rounded-[28px] border border-white/10 bg-white/[0.03] p-7 sm:p-10">
              <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
                <div>
                  <p className="text-[13px] font-semibold text-violet">{words.kind}</p>
                  <h3 className="mt-2 font-display text-[28px] font-bold tracking-tight">{words.name}</h3>
                  <p className="mt-4 leading-relaxed text-mist">{words.summary}</p>
                  <ul className="mt-5 grid gap-2">
                    {words.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[14.5px] text-white/80">
                        <Check className="h-4 w-4 text-violet" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <AppPreview />
                  <p className="mt-3 text-[12px] text-white/40">{words.note}</p>
                </div>
              </div>
            </article>

            <article className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-7 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky/20 blur-3xl" />
              <div className="relative">
                <p className="text-[13px] font-semibold text-sky">{prado.kind}</p>
                <h3 className="mt-2 font-display text-[28px] font-bold tracking-tight">{prado.name}</h3>
                <p className="mt-4 leading-relaxed text-mist">{prado.summary}</p>
                <Tags items={prado.features} />
              </div>
              <div className="relative">
                <VisitLink url={prado.url!} label={prado.urlLabel!} />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
