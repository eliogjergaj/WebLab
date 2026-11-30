import { InquiryForm } from '../components/ui/InquiryForm'
import { SocialIcon } from '../components/ui/Icons'
import { activeSocials, siteConfig } from '../config/site'
import { useSeo } from '../hooks/useSeo'
import { useT } from '../i18n'

export default function Contact() {
  const t = useT()
  const c = t.contact
  useSeo({ title: t.meta.contact.title, description: t.meta.contact.description })
  const { email, phone, whatsapp, location, hours } = siteConfig.contact
  const socials = activeSocials()

  const details = [
    email && { k: c.email, v: email, href: `mailto:${email}` },
    phone && { k: c.phone, v: phone, href: `tel:${phone.replace(/\s/g, '')}` },
    whatsapp && { k: c.whatsapp, v: `+${whatsapp}`, href: `https://wa.me/${whatsapp}` },
    location && { k: c.location, v: location },
    hours && { k: c.hours, v: hours },
  ].filter(Boolean) as { k: string; v: string; href?: string }[]

  return (
    <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="label">{c.label}</p>
          <h1 className="text-h1 mt-5">
            {c.title} {c.titleAccent}
          </h1>
          <p className="mt-6 max-w-md text-muted">{c.text}</p>

          <div className="mt-12">
            <p className="label">{c.detailsTitle}</p>
            {details.length > 0 ? (
              <dl className="mt-4">
                {details.map((d) => (
                  <div key={d.k} className="grid grid-cols-[7rem_1fr] border-t border-line py-3 last:border-b">
                    <dt className="text-sm text-muted">{d.k}</dt>
                    <dd className="font-medium">
                      {d.href ? (
                        <a href={d.href} target={d.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="underline decoration-ink/25 underline-offset-4 hover:decoration-accent">
                          {d.v}
                        </a>
                      ) : (
                        d.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-3 max-w-md text-[0.98rem] text-muted">{c.detailsFallback}</p>
            )}
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-10 place-items-center border border-line hover:border-ink">
                      <SocialIcon id={s.id} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-12">
            <p className="label">{c.nextTitle}</p>
            <ol className="mt-4">
              {c.next.map((n, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-3 text-[0.98rem] last:border-b">
                  <span className="text-sm font-semibold text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {n}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
          <InquiryForm />
        </div>
      </div>
    </section>
  )
}
