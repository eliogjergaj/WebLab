import { PageIntro, Section } from '../components/ui/Section'
import { siteConfig } from '../config/site'
import { useSeo } from '../hooks/useSeo'
import { useT } from '../i18n'

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const t = useT()
  const doc = t.legal[kind]
  const meta = t.meta[kind]
  useSeo({ title: meta.title, description: meta.description })

  return (
    <>
      <PageIntro label="WebLab" title={doc.title} text={`${t.legal.updated}: ${siteConfig.legal.lastUpdated}`} />
      <Section tone="white">
        <div className="max-w-3xl">
          {doc.sections.map((s, i) => (
            <div key={s.h} className="border-b border-line py-8 first:pt-0">
              <h2 className="text-xl">
                <span className="mr-3 text-sm font-semibold text-accent">{String(i + 1).padStart(2, '0')}</span>
                {s.h}
              </h2>
              {s.p.map((p, k) => (
                <p key={k} className="mt-3 text-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
