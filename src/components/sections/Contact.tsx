import { zodResolver } from '@hookform/resolvers/zod'
import { type CSSProperties, useEffect, useId, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  audienceOptions,
  contactFormSchema,
  needOptions,
  timelineOptions,
  type ContactApiResponse,
  type ContactFormData,
  type ContactFormInput,
} from '../../types/contact'

const EMAIL = 'suweb@lenksolutions.com'

const PROMISES = [
  'Scope, timeline and a fixed price.',
  'Quoted to you, so you add your margin.',
  'NDA on request.',
]

const RECAP = [
  'You send the brief.',
  'A fixed quote within 24 hours.',
  'LENK builds, ships and supports it under your name.',
]

const v = (i: number) => ({ '--i': i }) as CSSProperties

const fieldBase =
  'block w-full rounded-lg border bg-ink px-4 text-ink-fg placeholder:text-ink-muted/70 transition-[border-color,box-shadow] duration-200 hover:border-ink-muted/60 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/35 disabled:opacity-60'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className='mt-2 flex items-start gap-2 text-[0.9rem] text-alert-ink'>
      <svg aria-hidden='true' viewBox='0 0 16 16' className='mt-[0.3em] h-3.5 w-3.5 shrink-0'>
        <circle cx='8' cy='8' r='7' fill='none' stroke='currentColor' strokeWidth='1.5' />
        <path d='M8 4.5v4.5M8 11v.5' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' />
      </svg>
      {message}
    </p>
  )
}

type Status = { kind: 'idle' } | { kind: 'success' } | { kind: 'error'; message: string }

export default function Contact() {
  const uid = useId()
  const honeypot = useRef<HTMLInputElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      audience: 'agency',
      needs: [],
      brief: '',
      timeline: undefined,
    },
  })

  useEffect(() => {
    if (status.kind === 'success') successRef.current?.focus()
  }, [status])

  const onSubmit = async (data: ContactFormData) => {
    setStatus({ kind: 'idle' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, website: honeypot.current?.value ?? '' }),
      })
      const json = (await res.json().catch(() => null)) as ContactApiResponse | null
      if (res.ok && json?.success) {
        setStatus({ kind: 'success' })
        reset()
        return
      }
      if (res.status === 400 && json && !json.success && json.fieldErrors) {
        for (const [field, msgs] of Object.entries(json.fieldErrors)) {
          if (msgs?.[0]) setError(field as keyof ContactFormInput, { message: msgs[0] })
        }
      }
      setStatus({
        kind: 'error',
        message: json?.message ?? 'The brief could not be sent just now.',
      })
    } catch {
      setStatus({ kind: 'error', message: 'The brief could not be sent. Check your connection.' })
    }
  }

  const id = (name: string) => `${uid}-${name}`
  const describedBy = (name: keyof ContactFormInput, hint?: boolean) =>
    [errors[name] ? id(`${name}-error`) : null, hint ? id(`${name}-hint`) : null]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <section id='contact' aria-labelledby='contact-title' className='world-ink'>
      <div className='wrap pt-[clamp(5rem,10vw,9rem)] pb-[clamp(4rem,8vw,7rem)]'>
        <div className='grid-12 gap-y-12' data-reveal>
          <div className='lg:col-span-5'>
            <div className='lg:sticky lg:top-28'>
            <h2 id='contact-title' className='h2 rv'>
              Send a brief. Get a fixed quote within{' '}
              <span className='num text-signal'>24</span> hours.
            </h2>
            <ul className='rv mt-9 space-y-3' style={v(1)}>
              {PROMISES.map((p) => (
                <li key={p} className='flex items-start gap-3 text-lg'>
                  <svg aria-hidden='true' viewBox='0 0 16 16' className='mt-[0.45em] h-3.5 w-3.5 shrink-0 text-signal'>
                    <path d='M2.5 8.5l3.5 3.5 7.5-8' fill='none' stroke='currentColor' strokeWidth='2' />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
            <div className='rv mt-10 border-t border-ink-line pt-6' style={v(2)}>
              <p className='text-ink-muted'>Prefer email?</p>
              <a
                href={`mailto:${EMAIL}`}
                className='link-arrow mt-1 text-[clamp(1.1rem,1rem+0.4vw,1.3rem)] text-ink-fg'
              >
                {EMAIL}
              </a>
            </div>
            <ol className='rv mt-10 hidden border-t border-ink-line lg:block' style={v(3)}>
              {RECAP.map((r, i) => (
                <li key={r} className='flex gap-4 border-b border-ink-line py-3.5 text-ink-fg/90'>
                  <span className='num w-5 shrink-0 text-ink-muted'>{i + 1}</span>
                  {r}
                </li>
              ))}
            </ol>
            </div>
          </div>

          <div className='rv lg:col-span-6 lg:col-start-7' style={v(1)}>
            <div className='rounded-2xl border border-ink-line bg-ink-2 p-[clamp(1.25rem,3vw,2.5rem)]'>
              {status.kind === 'success' ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role='status'
                  className='flex min-h-[22rem] flex-col justify-center'
                >
                  <span aria-hidden='true' className='grid h-12 w-12 place-items-center rounded-full bg-signal text-ink'>
                    <svg viewBox='0 0 16 16' className='h-5 w-5'>
                      <path d='M3 8.5l3 3 7-7' fill='none' stroke='currentColor' strokeWidth='2' />
                    </svg>
                  </span>
                  <p className='h3 mt-6 text-[clamp(1.5rem,1.2rem+1vw,2rem)]'>Brief received.</p>
                  <p className='mt-3 max-w-[30rem] text-lg text-ink-fg/90'>
                    Thanks. You&apos;ll get a reply within 24 hours, usually sooner.
                  </p>
                  <button
                    type='button'
                    className='link-arrow mt-6 self-start text-ink-muted'
                    onClick={() => setStatus({ kind: 'idle' })}
                  >
                    Send another brief
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit(onSubmit)} aria-describedby={id('req')}>
                  <p id={id('req')} className='mb-6 text-[0.9rem] text-ink-muted'>
                    Fields marked <span aria-hidden='true'>*</span>
                    <span className='sr-only'>with an asterisk</span> are required.
                  </p>

                  <div className='grid gap-5 sm:grid-cols-2'>
                    <div>
                      <label htmlFor={id('name')} className='mb-2 block text-[0.95rem] font-medium'>
                        Name <span aria-hidden='true' className='text-signal'>*</span>
                      </label>
                      <input
                        id={id('name')}
                        type='text'
                        autoComplete='name'
                        className={`${fieldBase} h-12 ${errors.name ? 'border-alert-ink' : 'border-ink-line'}`}
                        aria-invalid={errors.name ? true : undefined}
                        aria-required='true'
                        aria-describedby={describedBy('name')}
                        {...register('name')}
                      />
                      <FieldError id={id('name-error')} message={errors.name?.message} />
                    </div>
                    <div>
                      <label htmlFor={id('email')} className='mb-2 block text-[0.95rem] font-medium'>
                        Work email <span aria-hidden='true' className='text-signal'>*</span>
                      </label>
                      <input
                        id={id('email')}
                        type='email'
                        inputMode='email'
                        autoComplete='email'
                        className={`${fieldBase} h-12 ${errors.email ? 'border-alert-ink' : 'border-ink-line'}`}
                        aria-invalid={errors.email ? true : undefined}
                        aria-required='true'
                        aria-describedby={describedBy('email')}
                        {...register('email')}
                      />
                      <FieldError id={id('email-error')} message={errors.email?.message} />
                    </div>
                  </div>

                  <div className='mt-5'>
                    <label htmlFor={id('company')} className='mb-2 block text-[0.95rem] font-medium'>
                      Company / agency
                    </label>
                    <input
                      id={id('company')}
                      type='text'
                      autoComplete='organization'
                      className={`${fieldBase} h-12 ${errors.company ? 'border-alert-ink' : 'border-ink-line'}`}
                      aria-invalid={errors.company ? true : undefined}
                      aria-describedby={describedBy('company')}
                      {...register('company')}
                    />
                    <FieldError id={id('company-error')} message={errors.company?.message} />
                  </div>

                  <fieldset className='mt-6'>
                    <legend className='mb-2 text-[0.95rem] font-medium'>I&apos;m</legend>
                    <div className='grid grid-cols-2 gap-1 rounded-lg border border-ink-line bg-ink p-1'>
                      {audienceOptions.map((o) => (
                        <label key={o.value} className='relative'>
                          <input
                            type='radio'
                            value={o.value}
                            className='peer sr-only'
                            {...register('audience')}
                          />
                          <span className='flex min-h-11 cursor-pointer items-center justify-center rounded-md px-3 text-center text-[0.95rem] font-medium leading-tight text-ink-muted transition-colors duration-200 peer-checked:bg-signal peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal hover:text-ink-fg peer-checked:hover:text-ink'>
                            {o.label}
                          </span>
                        </label>
                      ))}
                    </div>
                    <FieldError id={id('audience-error')} message={errors.audience?.message} />
                  </fieldset>

                  <fieldset className='mt-6'>
                    <legend className='mb-2 text-[0.95rem] font-medium'>
                      I need <span className='font-normal text-ink-muted'>(choose any)</span>
                    </legend>
                    <div className='flex flex-wrap gap-2'>
                      {needOptions.map((o) => (
                        <label key={o.value} className='relative'>
                          <input
                            type='checkbox'
                            value={o.value}
                            className='peer sr-only'
                            {...register('needs')}
                          />
                          <span className='inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-ink-line px-3.5 text-[0.92rem] font-medium text-ink-muted transition-colors duration-200 hover:border-ink-muted/60 hover:text-ink-fg peer-checked:border-signal peer-checked:bg-signal/12 peer-checked:text-ink-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal'>
                            <span
                              aria-hidden='true'
                              className='grid h-4 w-4 place-items-center rounded-[4px] border border-current'
                            >
                              <svg viewBox='0 0 16 16' className='chip-tick h-3 w-3'>
                                <path d='M3 8.5l3 3 7-7' fill='none' stroke='currentColor' strokeWidth='2.4' />
                              </svg>
                            </span>
                            {o.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className='mt-6'>
                    <label htmlFor={id('brief')} className='mb-2 block text-[0.95rem] font-medium'>
                      Brief <span aria-hidden='true' className='text-signal'>*</span>
                    </label>
                    <textarea
                      id={id('brief')}
                      rows={5}
                      placeholder="What did your client ask for? Links welcome."
                      className={`${fieldBase} min-h-36 resize-y py-3 leading-relaxed ${errors.brief ? 'border-alert-ink' : 'border-ink-line'}`}
                      aria-invalid={errors.brief ? true : undefined}
                      aria-required='true'
                      aria-describedby={describedBy('brief')}
                      {...register('brief')}
                    />
                    <FieldError id={id('brief-error')} message={errors.brief?.message} />
                  </div>

                  <div className='mt-5'>
                    <label htmlFor={id('timeline')} className='mb-2 block text-[0.95rem] font-medium'>
                      Timeline
                    </label>
                    <div className='relative'>
                      <select
                        id={id('timeline')}
                        className={`${fieldBase} h-12 appearance-none border-ink-line pr-10`}
                        defaultValue=''
                        {...register('timeline', {
                          setValueAs: (val: string) => (val === '' ? undefined : val),
                        })}
                      >
                        <option value=''>Choose one (optional)</option>
                        {timelineOptions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      <svg
                        aria-hidden='true'
                        viewBox='0 0 12 12'
                        className='pointer-events-none absolute top-1/2 right-4 h-3 w-3 -translate-y-1/2 text-ink-muted'
                      >
                        <path d='M2 4.5l4 3.5 4-3.5' fill='none' stroke='currentColor' strokeWidth='1.5' />
                      </svg>
                    </div>
                  </div>

                  {/* Honeypot: hidden from people and assistive tech */}
                  <div aria-hidden='true' className='absolute -left-[9999px] h-px w-px overflow-hidden'>
                    <label htmlFor={id('website')}>Leave this field empty</label>
                    <input
                      ref={honeypot}
                      id={id('website')}
                      name='website'
                      type='text'
                      tabIndex={-1}
                      autoComplete='off'
                      defaultValue=''
                    />
                  </div>

                  {status.kind === 'error' && (
                    <div
                      role='alert'
                      className='mt-6 rounded-lg border border-alert-ink/60 bg-ink px-4 py-3.5 text-[0.95rem]'
                    >
                      <p className='font-semibold text-alert-ink'>{status.message}</p>
                      <p className='mt-1 text-ink-fg/90'>
                        Please try again, or email the brief to{' '}
                        <a href={`mailto:${EMAIL}`} className='font-semibold text-ink-fg underline underline-offset-4'>
                          {EMAIL}
                        </a>
                        .
                      </p>
                    </div>
                  )}

                  <div className='mt-7 flex flex-wrap items-center gap-x-5 gap-y-3'>
                    <button
                      type='submit'
                      className='btn btn-signal w-full sm:w-auto'
                      disabled={isSubmitting}
                      aria-disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span
                            aria-hidden='true'
                            className='h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink motion-reduce:animate-none'
                          />
                          Sending
                        </>
                      ) : (
                        <>
                          Send the brief
                          <span className='btn-arrow' aria-hidden='true'>
                            &rarr;
                          </span>
                        </>
                      )}
                    </button>
                    <p className='text-[0.9rem] text-ink-muted' aria-live='polite'>
                      {isSubmitting ? 'Sending your brief.' : 'Reply within 24 hours.'}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
