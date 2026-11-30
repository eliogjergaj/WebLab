import { PageIntro, Section, SectionHead } from '../components/ui/Section'
import { useSeo } from '../hooks/useSeo'
import { useT } from '../i18n'

export default function About() {
  const t = useT()
  const a = t.about
  useSeo({ title: t.meta.about.title, description: t.meta.about.description })

  return (
    <>
      <PageIntro label={a.label} title={`${a.title} ${a.titleAccent}`} text={a.text} />

      {/* Story */}
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead label={a.storyLabel} title={a.storyTitle} />
          </div>
          <div className="space-y-5 lg:col-span-7 lg:col-start-6">
            {a.story.map((p, i) => (
              <p key={i} className={i === 0 ? 'font-display text-xl font-medium leading-snug sm:text-2xl' : 'text-muted'}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* Mission & vision */}
      <Section>
        <div className="grid gap-12 md:grid-cols-2 md:gap-10">
          {[
            { label: a.missionLabel, text: a.mission },
            { label: a.visionLabel, text: a.vision },
          ].map((b) => (
            <div key={b.label} className="border-l-2 border-accent pl-6 sm:pl-8">
              <p className="label">{b.label}</p>
              <p className="mt-4 font-display text-2xl font-medium leading-snug">{b.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section tone="white">
        <SectionHead label={a.valuesLabel} title={a.valuesTitle} />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v) => (
            <li key={v.title} className="border-t border-ink pt-5">
              <h3 className="text-xl">{v.title}</h3>
              <p className="mt-2.5 text-[0.98rem] text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Approach */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead label={a.approachLabel} title={a.approachTitle} />
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {a.approach.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-6 last:border-b">
                <span className="pt-1 text-sm font-semibold text-accent">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-xl">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  )
}
