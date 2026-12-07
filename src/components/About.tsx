import { BadgeCheck, GraduationCap, Rocket, Search, Wrench, Code2 } from 'lucide-react'
import { Mark, SectionHeading } from './ui'
import { contact, credentials, education } from '../content'

// Photo: drop a portrait at src/assets/olamilekan.jpg and it appears in the left
// column of this section, under the education list. Until that file exists the
// glob below finds nothing and no photo (and no placeholder) is rendered.
const photo = Object.values(
  import.meta.glob<string>('../assets/olamilekan.jpg', { eager: true, import: 'default' }),
)[0]

const looks = [
  { fill: 'bg-sun', tilt: '-rotate-1', icon: Wrench },
  { fill: 'bg-accent', tilt: 'rotate-1', icon: Code2 },
  { fill: 'bg-mint', tilt: 'rotate-1', icon: Rocket },
  { fill: 'bg-secondary', tilt: '-rotate-1', icon: Search },
]

export default function About() {
  return (
    <section id="about" className="gutter scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <div>
          <SectionHeading
            eyebrow="About me"
            fill="pink"
            tilt={-3}
            title={
              <>
                Trained in the trades. <Mark color="sun">Building for them now.</Mark>
              </>
            }
            intro={`I'm ${contact.name}, a web developer in ${contact.city}. I build websites for Winnipeg trades, churches and small businesses.`}
          />

          <ul className="mt-8 grid gap-3">
            {education.map((e) => (
              <li key={e.title} className="brut-sm flex items-start gap-3 rounded-2xl bg-base-100 p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 border-line bg-primary text-ink">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-bold leading-snug">{e.title}</span>
                  <span className="block text-[14px] text-muted">
                    {e.school}
                    {e.when && `, ${e.when}`}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          {photo && (
            <img
              src={photo}
              alt={`${contact.name}`}
              className="brut mt-8 w-full max-w-sm -rotate-2 rounded-[24px] object-cover"
              loading="lazy"
            />
          )}
        </div>

        <ul className="grid content-start gap-6 sm:grid-cols-2">
          {credentials.map((c, i) => {
            const look = looks[i % looks.length]
            const Icon = look.icon
            return (
              <li key={c.title} className={`brut lift flex flex-col rounded-[24px] p-6 text-ink ${look.fill} ${look.tilt}`}>
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-[18px] font-bold leading-snug tracking-tight">{c.title}</h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed">{c.body}</p>
                {i === 2 && (
                  <a href="#work" className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-ink bg-white px-2.5 py-0.5 text-[12px] font-bold hover:underline">
                    <BadgeCheck className="h-3.5 w-3.5" /> See the work
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
