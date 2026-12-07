import { AlertCircle, ChevronDown, Loader2, Mail } from 'lucide-react'
import { useId, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link } from './LocaleLink'
import { siteConfig } from '../../config/site'
import { services } from '../../data/services'
import { pick, useI18n } from '../../i18n'
import { cn } from '../../lib'
import { inquiryMailto, submitInquiry, validateInquiry, type Inquiry, type InquiryErrors, type InquiryField } from '../../lib/inquiry'
import { useHydrated } from '../../hooks/useHydrated'
import { routes } from '../../routes'
import { Button } from './Button'

type Status = 'idle' | 'submitting' | 'sent' | 'error' | 'unconfigured'

const OTHER = 'other'
const empty: Inquiry = { name: '', email: '', company: '', service: '', budget: '', message: '', website: '' }
const ERR = 'text-[#c2264b]'

const inputCls =
  'block w-full border bg-white px-4 py-3 text-[1rem] text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'

function Field({ id, label, hint, error, errorText, children }: { id: string; label: string; hint?: string; error?: boolean; errorText?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[0.92rem] font-semibold">
        {label}
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children}
      {error && errorText && (
        <p id={`${id}-error`} className={cn('mt-2 flex items-center gap-1.5 text-sm', ERR)}>
          <AlertCircle className="size-3.5 shrink-0" /> {errorText}
        </p>
      )}
    </div>
  )
}

export function InquiryForm() {
  const { t, locale } = useI18n()
  const f = t.contact.form
  const uid = useId()
  const [params] = useSearchParams()
  const preset = params.get('service')
  // A service chosen via ?service=… is only known in the browser, not in the
  // prerendered HTML, so it is applied after hydration.
  const presetService = useHydrated() && services.some((s) => s.slug === preset) ? (preset as string) : ''
  const [state, setValues] = useState<Inquiry>(empty)
  const values: Inquiry = { ...state, service: state.service || presetService }
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  // the error summary is shown only after a submit attempt, never while typing
  const [attempted, setAttempted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const serviceLabel = (slug: string) => {
    const s = services.find((x) => x.slug === slug)
    return s ? pick(s.content, locale).title : f.serviceOther
  }

  const set = (k: keyof Inquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k as InquiryField]) setErrors(validateInquiry(next))
  }
  const blur = (k: InquiryField) => () => {
    setTouched((s) => ({ ...s, [k]: true }))
    setErrors(validateInquiry(values))
  }
  const show = (k: InquiryField) => Boolean(touched[k] && errors[k])
  const a11y = (k: InquiryField) => ({
    id: `${uid}-${k}`,
    'aria-invalid': show(k) || undefined,
    'aria-describedby': show(k) ? `${uid}-${k}-error` : undefined,
    'aria-required': true,
  })
  const border = (k: InquiryField) => (show(k) ? 'border-[#c2264b]' : 'border-line hover:border-ink/40')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateInquiry(values)
    setErrors(errs)
    setTouched({ name: true, email: true, service: true, message: true })
    setAttempted(true)
    const first = (['name', 'email', 'service', 'message'] as InquiryField[]).find((k) => errs[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${uid}-${first}`)}`)?.focus()
      return
    }
    setStatus('submitting')
    try {
      setStatus(await submitInquiry(values, { service: serviceLabel(values.service), language: locale }))
    } catch {
      setStatus('error')
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setTouched({})
    setAttempted(false)
    setStatus('idle')
  }

  const email = siteConfig.contact.email
  const hasErrors = attempted && Object.keys(errors).length > 0

  if (status === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-2 border-accent py-2 pl-6 outline-none sm:pl-8">
        <h2 className="text-h3">{f.successTitle}</h2>
        <p className="mt-3 max-w-md text-muted">{f.successText}</p>
        <button type="button" onClick={reset} className="mt-6 font-semibold underline underline-offset-[5px] hover:decoration-accent">
          {f.successAgain}
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="border-l-2 border-accent pl-6 sm:pl-8">
      <h2 className="text-h3">{f.title}</h2>

      {hasErrors && status === 'idle' && (
        <p role="alert" className={cn('mt-5 flex items-center gap-2 text-sm font-medium', ERR)}>
          <AlertCircle className="size-4" /> {f.errors.summary}
        </p>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-name`} label={f.name} error={show('name')} errorText={f.errors.name}>
          <input name="name" autoComplete="name" placeholder={f.namePh} value={values.name} onChange={set('name')} onBlur={blur('name')} className={cn(inputCls, border('name'))} {...a11y('name')} />
        </Field>
        <Field id={`${uid}-email`} label={f.email} error={show('email')} errorText={f.errors.email}>
          <input name="email" type="email" inputMode="email" autoComplete="email" placeholder={f.emailPh} value={values.email} onChange={set('email')} onBlur={blur('email')} className={cn(inputCls, border('email'))} {...a11y('email')} />
        </Field>
        <Field id={`${uid}-company`} label={f.company} hint={f.optional}>
          <input id={`${uid}-company`} name="company" autoComplete="organization" placeholder={f.companyPh} value={values.company} onChange={set('company')} className={cn(inputCls, 'border-line hover:border-ink/40')} />
        </Field>
        <Field id={`${uid}-service`} label={f.service} error={show('service')} errorText={f.errors.service}>
          <div className="relative">
            <select name="service" value={values.service} onChange={set('service')} onBlur={blur('service')} className={cn(inputCls, border('service'), 'appearance-none pr-10', !values.service && 'text-muted/70')} {...a11y('service')}>
              <option value="" disabled>
                {f.servicePh}
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug} className="text-ink">
                  {pick(s.content, locale).title}
                </option>
              ))}
              <option value={OTHER} className="text-ink">
                {f.serviceOther}
              </option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 flex w-full items-baseline justify-between text-[0.92rem] font-semibold">
            {f.budget}
            <span className="text-xs font-normal text-muted">{f.optional}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {f.budgets.map((b) => {
              const on = values.budget === b
              return (
                <label
                  key={b}
                  className={cn(
                    'cursor-pointer border px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent/40',
                    on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink/40',
                  )}
                >
                  <input type="radio" name="budget" value={b} checked={on} onChange={set('budget')} onClick={() => on && setValues((v) => ({ ...v, budget: '' }))} className="sr-only" />
                  {b}
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <Field id={`${uid}-message`} label={f.message} error={show('message')} errorText={f.errors.message}>
            <textarea name="message" rows={6} placeholder={f.messagePh} value={values.message} onChange={set('message')} onBlur={blur('message')} className={cn(inputCls, border('message'), 'min-h-[150px] resize-y')} {...a11y('message')} />
          </Field>
        </div>

        {/* honeypot */}
        <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={set('website')} />
          </label>
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {status === 'error' && (
          <div role="alert" className="mt-7 border border-[#c2264b]/30 bg-white p-4">
            <p className="font-semibold">{f.errorTitle}</p>
            <p className="mt-1 text-sm text-muted">{f.errorText}</p>
          </div>
        )}
        {status === 'unconfigured' && (
          <div role="alert" className="mt-7 border border-line bg-white p-4">
            <p className="font-semibold">{f.unconfiguredTitle}</p>
            <p className="mt-1 text-sm text-muted">{f.unconfiguredText}</p>
            {email && (
              <a href={inquiryMailto(email, values, serviceLabel(values.service))} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">
                <Mail className="size-4" /> {f.unconfiguredEmail}
              </a>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-col items-start gap-5">
        <Button type="submit" disabled={status === 'submitting'} aria-busy={status === 'submitting'} icon={status !== 'submitting'}>
          {status === 'submitting' ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" /> {f.sending}
            </span>
          ) : status === 'error' ? (
            f.retry
          ) : (
            f.submit
          )}
        </Button>
        <p className="max-w-md text-xs text-muted">
          {f.consent}{' '}
          <Link to={routes.privacy} className="underline underline-offset-2 hover:text-ink">
            {f.consentLink}
          </Link>
          .
        </p>
      </div>
    </form>
  )
}
