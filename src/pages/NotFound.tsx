import { ButtonLink, TextLink } from '../components/ui/Button'
import { useT } from '../i18n'
import { routes } from '../routes'

export default function NotFound() {
  const t = useT()
  const n = t.notFound

  return (
    <section className="pb-28 pt-36 sm:pt-48">
      <div className="wrap max-w-3xl">
        <p className="label">
          <span className="text-accent">{n.code}</span>
        </p>
        <h1 className="text-h1 mt-5">{n.title}</h1>
        <p className="mt-6 max-w-xl text-muted">{n.text}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <ButtonLink to={routes.home}>{n.home}</ButtonLink>
          <TextLink to={routes.contact}>{n.contact}</TextLink>
        </div>
      </div>
    </section>
  )
}
