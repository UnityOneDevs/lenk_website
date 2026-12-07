import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

const STACK = [
  'Django',
  'Python',
  'Next.js',
  'React',
  'React Native',
  'PostgreSQL',
  'Google Cloud',
  'AWS',
  'OpenAI, Claude and Gemini models',
]

const v = (i: number) => ({ '--i': i }) as CSSProperties

const FACTS: { label: string; value: ReactNode }[] = [
  { label: 'Based', value: 'Bengaluru, India. Working Gulf hours, with overlap for the US and Europe.' },
  {
    label: 'Shipped with',
    value: 'Teams in the UAE, Saudi Arabia, the US, the Netherlands and India.',
  },
  {
    label: 'Stack',
    value: STACK.map((s, i) => (
      <span key={s}>
        <span className='whitespace-nowrap'>{s}</span>
        {i < STACK.length - 1 && (
          <span aria-hidden='true' className='px-1.5 opacity-50'>
            ·
          </span>
        )}{' '}
      </span>
    )),
  },
]

export default function About() {
  return (
    <section id='about' aria-labelledby='about-title' className='world-paper scroll-mt-20'>
      <div className='wrap pb-[clamp(4rem,8vw,7rem)]'>
        <div className='grid-12 items-center gap-y-12' data-reveal>
          {/* Portrait: a warm frame, the cutout standing on its lower edge */}
          <figure className='rv relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:mx-0'>
            <div
              className='relative aspect-[4/5] overflow-hidden rounded-[1.75rem]'
              style={{
                background:
                  'radial-gradient(80% 55% at 50% 38%, oklch(0.95 0.05 118) 0%, transparent 70%), linear-gradient(180deg, oklch(0.92 0.045 118) 0%, oklch(0.85 0.09 124) 100%)',
              }}
            >
              <Image
                src='/media/suweb-cutout-1120.webp'
                alt='MD Suweb Reza'
                width={1120}
                height={1400}
                sizes='(min-width: 1024px) 440px, 90vw'
                className='absolute bottom-0 left-1/2 block h-[94%] w-auto max-w-none -translate-x-1/2'
              />
            </div>
            <figcaption className='absolute left-4 top-4 rounded-full bg-paper/95 px-4 py-2 text-[0.9rem] shadow-[0_1px_0_oklch(0.85_0.012_95)]'>
              <span className='font-semibold text-paper-fg'>MD Suweb Reza</span>
              <span className='text-paper-muted'> · Founder, LENK</span>
            </figcaption>
          </figure>

          <div className='lg:col-span-6 lg:col-start-7'>
            <h2 id='about-title' className='rv h2'>
              Who you work with.
            </h2>
            <p
              className='rv measure mt-6 text-[clamp(1.1rem,1rem+0.35vw,1.3rem)] leading-[1.65]'
              style={v(1)}
            >
              I&apos;m MD Suweb Reza, a product engineer and the founder of LENK. You deal with the
              person who builds your project, from the first call to the handover. When a project
              needs more hands or a specialist skill, I bring in people I&apos;ve vetted, and I stay
              accountable for the result.
            </p>

            <dl className='rv mt-9 border-t border-paper-line' style={v(2)}>
              {FACTS.map((f) => (
                <div
                  key={f.label}
                  className='grid gap-x-6 gap-y-1 border-b border-paper-line py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)]'
                >
                  <dt className='text-[0.95rem] font-medium text-paper-fg'>{f.label}</dt>
                  <dd className='text-[0.98rem] leading-[1.65] text-paper-muted'>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className='rv mt-8 flex flex-wrap items-center gap-x-7 gap-y-3' style={v(3)}>
              <Link href='/#contact' className='btn btn-ink'>
                Send a brief
                <span className='btn-arrow' aria-hidden='true'>
                  →
                </span>
              </Link>
              <a
                href='https://www.linkedin.com/company/lenksolutions'
                target='_blank'
                rel='noopener noreferrer'
                className='link-arrow text-moss-deep'
              >
                LinkedIn
                <span className='sr-only'>(opens in a new tab)</span>
              </a>
              <a
                href='https://suweb-mu.vercel.app'
                target='_blank'
                rel='noopener noreferrer'
                className='link-arrow text-moss-deep'
              >
                Portfolio
                <span className='sr-only'>(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
