import type { ReactNode } from 'react'
import { cn } from '../../lib'

/** Full-width band. Alternates between paper grey, white and night. */
export function Section({
  children,
  tone = 'paper',
  className,
  id,
}: {
  children: ReactNode
  tone?: 'paper' | 'white' | 'night'
  className?: string
  id?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-20 py-20 sm:py-28',
        tone === 'white' && 'bg-white',
        tone === 'night' && 'bg-night text-white',
        className,
      )}
    >
      <div className="wrap">{children}</div>
    </section>
  )
}

/** Small uppercase label + heading (+ optional intro text) */
export function SectionHead({
  label,
  title,
  text,
  dark,
  as: H = 'h2',
  className,
}: {
  label?: string
  title: string
  text?: string
  dark?: boolean
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <div className={cn('max-w-3xl', className)}>
      {label && <p className={cn('label', dark && 'text-white/55')}>{label}</p>}
      <H className={cn(H === 'h1' ? 'text-h1' : 'text-h2', label && 'mt-4', dark && 'text-white')}>{title}</H>
      {text && <p className={cn('mt-5 max-w-2xl', dark ? 'text-white/70' : 'text-muted')}>{text}</p>}
    </div>
  )
}

/** Page intro used at the top of inner pages */
export function PageIntro({ label, title, text, children }: { label: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div className="wrap">
        <SectionHead as="h1" label={label} title={title} text={text} className="max-w-4xl" />
        {children}
      </div>
    </section>
  )
}
