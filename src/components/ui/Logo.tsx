import logoUrl from '../../assets/brand/weblab-logo.webp'
import logoTransparentUrl from '../../assets/brand/weblab-logo-transparent.webp'
import { cn } from '../../lib'

interface LogoProps {
  className?: string
  /**
   * `light` – transparent version of the official logo, for light surfaces
   * `plate` – on dark surfaces the official logo sits on its own white plate,
   *           so its colours are never altered.
   */
  variant?: 'light' | 'plate'
  priority?: boolean
}

export function Logo({ className, variant = 'light', priority }: LogoProps) {
  const img = (
    <img
      src={variant === 'light' ? logoTransparentUrl : logoUrl}
      alt="WebLab"
      width={720}
      height={272}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className="block h-full w-auto select-none"
      draggable={false}
    />
  )
  if (variant === 'plate') {
    return <span className={cn('inline-flex items-center bg-white px-4 py-3', className)}>{img}</span>
  }
  return <span className={cn('inline-flex items-center', className)}>{img}</span>
}
