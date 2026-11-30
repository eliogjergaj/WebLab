import { ArrowUpRight } from 'lucide-react'
import { Link } from '../components/ui/LocaleLink'
import { ButtonLink, TextLink } from '../components/ui/Button'
import { Section, SectionHead } from '../components/ui/Section'
import { services } from '../data/services'
import { useSeo } from '../hooks/useSeo'
import { pick, useI18n } from '../i18n'
import { routes } from '../routes'

export default function Home() {
  const { t, locale } = useI18n()
  useSeo({ title: t.meta.home.title, description: t.meta.home.description, rawTitle: true })

  return (
    <>
      {/* Hero */}
      <section className="pb-20 pt-32 sm:pb-28 sm:pt-44">
        <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="label">{t.hero.eyebrow}</p>
            <h1 className="text-h1 mt-5">
              {t.hero.titleLead} <span className="text-accent">{t.hero.titleAccent}</span>
            </h1>
            <p className="mt-7 max-w-xl text-muted sm:text-[1.15rem]">{t.hero.text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ButtonLink to={routes.contact}>{t.hero.primary}</ButtonLink>
              <TextLink to={routes.services}>{t.hero.secondary}</TextLink>
            </div>
          </div>

          <div className="border-l-2 border-accent pl-6 sm:pl-8 lg:col-span-4 lg:col-start-9 lg:mt-3">
            <p className="font-display text-xl font-medium">{t.servicesSection.title}</p>
            <ul className="mt-5">
              {services.map((s) => (
                <li key={s.slug} className="border-t border-line first:border-t-0">
                  <Link to={routes.service(s.slug)} className="group flex items-center justify-between gap-4 py-3.5 text-[0.98rem] hover:text-accent">
                    {pick(s.content, locale).title}
                    <ArrowUpRight className="size-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">{t.hero.note}</p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label">{t.intro.label}</p>
            <h2 className="text-h2 mt-4">
              {t.intro.title} {t.intro.titleAccent}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-display text-xl font-medium leading-snug sm:text-2xl">{t.intro.lead}</p>
            <p className="mt-5 text-muted">{t.intro.body}</p>
          </div>
        </div>
        <ul className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {t.intro.pillars.map((p) => (
            <li key={p.k} className="border-t border-ink pt-5">
              <h3 className="text-h3">{p.k}</h3>
              <p className="mt-3 text-[0.98rem] text-muted">{p.v}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Services */}
      <Section>
        <SectionHead label={t.servicesSection.label} title={t.servicesSection.title} text={t.servicesSection.text} />
        <ul className="mt-14">
          {services.map((s) => {
            const c = pick(s.content, locale)
            return (
              <li key={s.slug} className="grid gap-4 border-t border-line py-9 last:border-b md:grid-cols-12 md:gap-8">
                <div className="md:col-span-7">
                  <p className="label">
                    <span className="text-accent">{s.index}</span> &nbsp;{c.title}
                  </p>
                  <h3 className="text-h3 mt-3 max-w-xl">{c.short}</h3>
                </div>
                <div className="md:col-span-4 md:col-start-9 md:pt-1">
                  <p className="text-[0.95rem] text-muted">{c.capabilities.join(' · ')}</p>
                  <TextLink to={routes.service(s.slug)} className="mt-4 text-[0.95rem]">
                    {t.common.learnMore}
                  </TextLink>
                </div>
              </li>
            )
          })}
        </ul>
      </Section>

      {/* Why WebLab */}
      <Section tone="white">
        <SectionHead label={t.whySection.label} title={t.whySection.title} text={t.whySection.text} />
        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.whySection.items.map((it, i) => (
            <li key={it.title} className="border-t border-line pt-5">
              <p className="text-sm font-semibold text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-xl">{it.title}</h3>
              <p className="mt-2.5 text-[0.98rem] text-muted">{it.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Process */}
      <Section tone="night">
        <SectionHead dark label={t.processSection.label} title={t.processSection.title} text={t.processSection.text} />
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.processSection.steps.map((st) => (
            <li key={st.n} className="border-t border-white/15 pt-5">
              <p className="text-sm font-semibold text-accent-2">{st.n}</p>
              <h3 className="mt-3 text-xl text-white">{st.title}</h3>
              <p className="mt-2.5 text-[0.98rem] text-white/65">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section tone="white">
        <div className="max-w-3xl">
          <p className="label">{t.faqSection.label}</p>
          <h2 className="text-h2 mt-4 border-b border-line pb-6">{t.faqSection.title}</h2>
          <dl>
            {t.faqSection.items.map((f) => (
              <div key={f.q} className="border-b border-line py-7">
                <dt className="font-display text-xl font-medium">{f.q}</dt>
                <dd className="mt-2.5 text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
          <TextLink to={routes.contact} className="mt-10 text-lg">
            {t.common.requestQuote}
          </TextLink>
        </div>
      </Section>
    </>
  )
}
