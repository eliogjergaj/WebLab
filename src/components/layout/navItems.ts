import { useT } from '../../i18n'
import { routes } from '../../routes'

export function useNavItems() {
  const t = useT()
  return [
    { to: routes.services, label: t.nav.services },
    { to: routes.about, label: t.nav.about },
    { to: routes.contact, label: t.nav.contact },
  ]
}
