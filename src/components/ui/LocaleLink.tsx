import { Link as RRLink, NavLink as RRNavLink, type LinkProps, type NavLinkProps } from 'react-router-dom'
import { useI18n } from '../../i18n'

/**
 * Drop-in replacements for react-router's Link/NavLink that keep the visitor
 * in their language: '/services' becomes '/en/services' on the English site.
 */
export function Link({ to, ...rest }: Omit<LinkProps, 'to'> & { to: string }) {
  const { path } = useI18n()
  return <RRLink to={path(to)} {...rest} />
}

export function NavLink({ to, ...rest }: Omit<NavLinkProps, 'to'> & { to: string }) {
  const { path } = useI18n()
  return <RRNavLink to={path(to)} {...rest} />
}
