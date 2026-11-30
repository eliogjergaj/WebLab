import { ButtonLink, TextLink } from '../components/ui/Button'
import { PageIntro, Section } from '../components/ui/Section'
import { services } from '../data/services'
import { useSeo } from '../hooks/useSeo'
import { pick, useI18n } from '../i18n'
import { routes } from '../routes'

export default function Services() {
  const { t, locale } = useI18n()
  const s = t.servicesPage
  useSeo({ title: t.meta.services.title, description: t.meta.services.description })

  return (
    <>
      <PageIntro label={s.label} title={`${s.title} ${s.titleAccent}`} text={s.text}>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {services.map((svc) => (
            <li key={svc.slug}>
              <a href={`#${svc.slug}`} className="text-[0.98rem] font-medium underline decoration-ink/25 underline-offset-[5px] hover:decoration-accent">
                <span className="text-accent">{svc.index}</span> {pick(svc.content, locale).title}
              </a>
            </li>
          ))}
        </ul>
      </PageIntro>

      {services.map((svc, i) => {
        const c = pick(svc.content, locale)
        return (
          <Section key={svc.slug} id={svc.slug} tone={i % 2 === 0 ? 'white' : 'paper'}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="label">
                  <span className="text-accent">{svc.index}</span> &nbsp;{c.title}
                </p>
                <h2 className="text-h2 mt-4">{c.headline}</h2>
                {c.description.map((p, k) => (
                  <p key={k} className="mt-5 text-muted">
                    {p}
                  </p>
                ))}
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <ButtonLink to={routes.contactFor(svc.slug)}>{s.quote}</ButtonLink>
                  <TextLink to={routes.service(svc.slug)}>{s.explore}</TextLink>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <h3 className="label">{s.included}</h3>
                <ul className="mt-4">
                  {c.included.map((it) => (
                    <li key={it} className="border-t border-line py-3 text-[0.98rem] last:border-b">
                      {it}
                    </li>
                  ))}
                </ul>
                <h3 className="label mt-10">{s.suitable}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.suitable.map((it) => (
                    <li key={it} className="border border-line px-3 py-1.5 text-sm">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>
        )
      })}

      <Section tone="white" className="border-t border-line">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-h2">{s.combineTitle}</h2>
            <p className="mt-4 text-muted">{s.combineText}</p>
          </div>
          <ButtonLink to={routes.contact} variant="outline">
            {t.common.letsTalk}
          </ButtonLink>
        </div>
      </Section>
    </>
  )
}
