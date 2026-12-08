import type { ReactNode } from 'react'
import { credentials, education, educationLabel, portraitAlt, sections } from '../content'
import { ClipReveal, CountUp, Reveal, useTilt } from '../motion'
import { Accent, Eyebrow } from './ui'

// Photo: drop a 4:5 portrait at src/assets/olamilekan.jpg and it appears in the left
// column under the education list. Until that file exists the glob below finds nothing
// and no photo (and no placeholder) is rendered.
const photo = Object.values(import.meta.glob<string>('../assets/olamilekan.jpg', { eager: true, import: 'default' }))[0]

/** Renders "{126}" in a credential body as a number that counts up. */
function withCounts(text: string, strong: string): ReactNode[] {
  return text.split(/\{(\d+)\}/).map((part, i) => (i % 2 ? <CountUp key={i} to={Number(part)} className={`font-bold ${strong}`} /> : part))
}

const looks = [
  { card: 'border border-line bg-surface transition-colors duration-300 hover:border-fg', n: 'text-muted-3', body: 'text-muted', strong: 'text-fg' },
  { card: 'bg-panel text-cream', n: 'text-panel-mono', body: 'text-panel-muted', strong: 'text-cream' },
  { card: 'bg-accent text-ink', n: '', body: 'font-medium', strong: '' },
  { card: 'border border-line bg-surface transition-colors duration-300 hover:border-fg', n: 'text-muted-3', body: 'text-muted', strong: 'text-fg' },
]

function Credential({ i, title, body, link }: { i: number; title: string; body: string; link?: { label: string; href: string } }) {
  const tilt = useTilt<HTMLDivElement>()
  const look = looks[i % looks.length]
  return (
    <Reveal as="li" delay={i * 80} className="flex">
      <div ref={tilt} className={`flex min-h-[260px] w-full flex-col rounded-[20px] p-7 ${look.card}`}>
        <span className={`font-mono text-[12px] ${look.n}`}>0{i + 1}</span>
        <h3 className="mt-auto pt-12 text-[21px] font-bold leading-[1.2] tracking-[-.025em]">{title}</h3>
        <p className={`mt-2.5 text-[15px] leading-[1.55] ${look.body}`}>{withCounts(body, look.strong)}</p>
        {link && (
          <a href={link.href} className="mt-4 self-start border-b-2 border-ink text-[13px] font-bold text-ink transition-colors hover:border-white hover:text-white">
            {link.label} <span aria-hidden>→</span>
          </a>
        )}
      </div>
    </Reveal>
  )
}

export default function About() {
  const s = sections.about
  return (
    <section id="about" className="wrap section-gap">
      <div className="grid items-start gap-x-[72px] gap-y-14 [grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr))]">
        <div>
          <Reveal>
            <Eyebrow n={s.n}>{s.eyebrow}</Eyebrow>
            <h2 className="h2-68 mt-[18px]">
              {s.title} <Accent>{s.accent}</Accent>
            </h2>
            <p className="mt-[22px] max-w-[32em] text-[18px] leading-[1.55] text-muted">{s.intro}</p>
          </Reveal>

          <Reveal as="ul" className="mt-9 grid">
            {education.map((e, i) => (
              <li key={e.title} className={`flex gap-4 border-t border-line py-[18px] ${i === education.length - 1 ? 'border-b' : ''}`}>
                <span className="pt-[3px] font-mono text-[12px] text-accent-text">{educationLabel}</span>
                <span>
                  <b className="block font-semibold">{e.title}</b>
                  <span className="text-[14px] text-muted-2">
                    {e.school}
                    {e.when && `, ${e.when}`}
                  </span>
                </span>
              </li>
            ))}
          </Reveal>

          {photo && (
            <ClipReveal className="mt-9 aspect-[4/5] max-w-[380px] overflow-hidden rounded-[18px]">
              <div className="h-full w-full">
                <img src={photo} alt={portraitAlt} className="h-full w-full object-cover" loading="lazy" />
              </div>
            </ClipReveal>
          )}
        </div>

        <ul className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))]">
          {credentials.map((c, i) => (
            <Credential key={c.title} i={i} title={c.title} body={c.body} link={c.link} />
          ))}
        </ul>
      </div>
    </section>
  )
}
