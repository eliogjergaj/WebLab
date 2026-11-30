import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Link } from '../components/ui/LocaleLink'
import { ButtonLink, TextLink } from '../components/ui/Button'
import { Section, SectionHead } from '../components/ui/Section'
import { getService, services } from '../data/services'
import { useSeo } from '../hooks/useSeo'
import { pick, useI18n } from '../i18n'
import { routes } from '../routes'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFound />
  return <ServiceView key={service.slug} slug={service.slug} />
}

function ServiceView({ slug }: { slug: string }) {
  const { t, locale } = useI18n()
  const d = t.serviceDetail
  const service = getService(slug)!
  const c = pick(service.content, locale)
  const others = services.filter((s) => s.slug !== service.slug)
  useSeo({ title: c.title, description: c.short })

  return (
    <>
      {/* Intro */}
      <section className="border-b border-line pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="wrap">
          <nav aria-label={t.common.breadcrumb} className="flex items-center gap-1.5 text-sm text-muted">
            <Link to={routes.services} className="hover:text-ink">
              {d.breadcrumb}
            </Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page" className="text-ink">
              {c.title}
            </span>
          </nav>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="label">
                <span className="text-accent">{service.index}</span> &nbsp;{c.title}
              </p>
              <h1 className="text-h1 mt-5">{c.headline}</h1>
              <p className="mt-7 max-w-2xl text-muted sm:text-[1.15rem]">{c.short}</p>
              <div className="mt-10">
                <ButtonLink to={routes.contactFor(service.slug)}>{t.common.requestQuote}</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + included */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label">{d.overview}</p>
            {c.description.map((p, i) => (
              <p key={i} className={i === 0 ? 'mt-5 font-display text-xl font-medium leading-snug sm:text-2xl' : 'mt-5 text-muted'}>
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label">{d.included}</p>
            <ol className="mt-4">
              {c.included.map((it, i) => (
                <li key={it} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-3.5 text-[0.98rem] last:border-b">
                  <span className="text-sm font-semibold text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {it}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section>
        <SectionHead title={d.benefits} />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {c.benefits.map((b) => (
            <li key={b.title} className="border-t border-ink pt-5">
              <h3 className="text-xl">{b.title}</h3>
              <p className="mt-2.5 text-[0.98rem] text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Suitable + process */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead title={d.suitable} />
            <ul className="mt-8 flex flex-wrap gap-2">
              {c.suitable.map((it) => (
                <li key={it} className="border border-line px-3 py-1.5 text-[0.95rem]">
                  {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHead title={d.process} />
            <ol className="mt-8">
              {c.process.map((p, i) => (
                <li key={p} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-3.5 last:border-b">
                  <span className="text-sm font-semibold text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* FAQ + other services */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-h2 border-b border-line pb-6">{d.faq}</h2>
            <dl>
              {c.faq.map((f) => (
                <div key={f.q} className="border-b border-line py-6">
                  <dt className="font-display text-xl font-medium">{f.q}</dt>
                  <dd className="mt-2.5 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="label">{d.other}</p>
            <ul className="mt-4">
              {others.map((o) => (
                <li key={o.slug} className="border-t border-line last:border-b">
                  <Link to={routes.service(o.slug)} className="group flex items-center justify-between gap-4 py-4 hover:text-accent">
                    {pick(o.content, locale).title}
                    <ArrowUpRight className="size-4 shrink-0 text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink to={routes.services} className="mt-6">
              {t.common.viewAllServices}
            </TextLink>
          </div>
        </div>
      </Section>
    </>
  )
}
