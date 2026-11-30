import { Link } from '../ui/LocaleLink'
import { activeSocials, siteConfig } from '../../config/site'
import { services } from '../../data/services'
import { pick, useI18n } from '../../i18n'
import { routes } from '../../routes'
import { ButtonLink } from '../ui/Button'
import { SocialIcon } from '../ui/Icons'
import { Logo } from '../ui/Logo'
import { useNavItems } from './navItems'

const year = new Date().getFullYear()

/** Dark footer that opens with the final call to action. */
export function Footer({ cta = true }: { cta?: boolean }) {
  const { t, locale } = useI18n()
  const nav = useNavItems()
  const socials = activeSocials()
  const { email, phone, location } = siteConfig.contact

  const head = 'text-sm text-white/50'
  const link = 'text-[0.95rem] font-medium text-white hover:text-accent-2'

  return (
    <footer className="bg-night text-white">
      <div className="wrap">
        {cta && (
          <div className="grid gap-10 border-b border-white/12 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-h2 text-white">{t.cta.title}</h2>
              <p className="mt-5 max-w-xl text-white/70">{t.cta.text}</p>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <ButtonLink to={routes.contact} variant="light">
                {t.cta.button}
              </ButtonLink>
              <p className="mt-4 max-w-xs text-sm text-white/50">{t.cta.note}</p>
            </div>
          </div>
        )}

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to={routes.home} aria-label={t.common.homeAria} className="inline-block">
              <Logo variant="plate" className="h-14" />
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] text-white/60">{t.footer.description}</p>
          </div>

          <div className="lg:col-span-2">
            <p className={head}>{t.footer.navTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className={link}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className={head}>{t.footer.servicesTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={routes.service(s.slug)} className={link}>
                    {pick(s.content, locale).title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className={head}>{t.footer.contactTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className={link}>
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className={link}>
                    {phone}
                  </a>
                </li>
              )}
              {location && <li className="text-[0.95rem] text-white/70">{location}</li>}
              {!email && !phone && (
                <li>
                  <p className="text-[0.95rem] text-white/60">{t.footer.contactFallback}</p>
                  <Link to={routes.contact} className={`${link} mt-2 inline-block underline underline-offset-4`}>
                    {t.footer.contactLink}
                  </Link>
                </li>
              )}
            </ul>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-10 place-items-center border border-white/20 text-white/80 hover:border-white hover:text-white">
                      <SocialIcon id={s.id} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/12 py-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} WebLab. {t.footer.rights}
          </p>
          <div className="flex gap-6">
            <Link to={routes.privacy} className="hover:text-white">
              {t.footer.privacy}
            </Link>
            <Link to={routes.terms} className="hover:text-white">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
