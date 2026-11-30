import { ArrowUpRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from './LocaleLink'
import { cn } from '../../lib'

type Variant = 'solid' | 'outline' | 'light'

const base =
  'inline-flex items-center justify-center gap-2.5 px-5 py-3 font-sans text-[0.95rem] font-semibold leading-none transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60'

const variants: Record<Variant, string> = {
  solid: 'bg-ink text-white hover:bg-accent',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-ink hover:bg-accent hover:text-white',
}

const Arrow = ({ variant }: { variant: Variant }) => (
  <ArrowUpRight aria-hidden className={cn('size-4', variant === 'outline' ? 'text-accent group-hover:text-white' : '')} strokeWidth={2.25} />
)

interface LinkBtnProps {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
  onClick?: () => void
}

/** Square button that navigates */
export function ButtonLink({ to, children, variant = 'solid', className, onClick }: LinkBtnProps) {
  return (
    <Link to={to} onClick={onClick} className={cn('group', base, variants[variant], className)}>
      {children}
      <Arrow variant={variant} />
    </Link>
  )
}

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  icon?: boolean
}

export function Button({ children, variant = 'solid', className, icon = true, ...rest }: BtnProps) {
  return (
    <button {...rest} className={cn('group', base, variants[variant], className)}>
      {children}
      {icon && <Arrow variant={variant} />}
    </button>
  )
}

/** Underlined text link with a small accent arrow */
export function TextLink({ to, children, className, dark }: { to: string; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-1.5 font-semibold underline decoration-1 underline-offset-[5px] transition-colors',
        dark ? 'text-white decoration-white/40 hover:decoration-white' : 'text-ink decoration-ink/30 hover:decoration-accent',
        className,
      )}
    >
      {children}
      <ArrowUpRight aria-hidden className="size-3.5 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} />
    </Link>
  )
}
