import Link from 'next/link'
import type { CSSProperties } from 'react'
import HeroModules from '../hero/HeroModules'

const d = (i: number) => ({ '--i': i }) as CSSProperties

function SeniorLine({ className = '' }: { className?: string }) {
  return (
    <p
      className={`hero-in mt-4 max-w-[34rem] border-t border-ink-line pt-5 text-[0.95rem] leading-[1.65] text-ink-muted lg:mt-10 ${className}`}
      style={d(3)}
    >
      Senior-led by MD Suweb Reza. One accountable engineer on every project, specialists brought
      in when the work needs them.
    </p>
  )
}

export default function Hero() {
  return (
    <section
      aria-labelledby='hero-title'
      className='world-ink relative isolate overflow-hidden'
    >
      {/* Quiet machined grid, fading out toward the text */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10 opacity-[0.55]'
        style={{
          backgroundImage:
            'linear-gradient(to right, oklch(0.32 0.02 170 / 0.45) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.32 0.02 170 / 0.45) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 60% 70% at 78% 45%, black 10%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 78% 45%, black 10%, transparent 75%)',
        }}
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10'
        style={{
          background:
            'radial-gradient(60% 55% at 76% 48%, oklch(0.27 0.03 160 / 0.9), transparent 70%)',
        }}
      />

      <div className='wrap grid-12 relative pt-[clamp(1.75rem,6vw,6rem)] pb-[clamp(2rem,5vw,4.5rem)]'>
        <div className='relative z-10 lg:col-span-7 lg:pt-[clamp(1rem,4vw,4rem)]'>
          <p className='hero-in text-[0.95rem] font-medium text-ink-muted' style={d(0)}>
            White-label software studio <span aria-hidden='true' className='px-1.5 text-ink-muted'>·</span> AI-native
          </p>
          <h1
            id='hero-title'
            className='display mt-5 text-[clamp(2.75rem,6.5vw,6rem)] text-ink-fg'
          >
            The software your clients ask for.{' '}
            <span className='text-ink-muted'>Built under your name.</span>
          </h1>
          <p
            className='hero-in measure mt-6 max-w-[40rem] lg:mt-7 text-[clamp(1.075rem,1rem+0.35vw,1.25rem)] leading-[1.6] text-ink-fg/85'
            style={d(1)}
          >
            Agencies keep the client, the brand and the margin. LENK builds, ships and supports the
            app, portal or AI feature behind it, with a fixed quote within 24 hours of your brief.
          </p>
          <div className='hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-3' style={d(2)}>
            <Link href='/#contact' className='btn btn-signal'>
              Send a brief
              <span className='btn-arrow' aria-hidden='true'>
                &rarr;
              </span>
            </Link>
            <Link href='/#work' className='link-arrow text-ink-fg'>
              See the work
            </Link>
          </div>
          <SeniorLine className='hidden lg:block' />
        </div>

        {/* Below 1024px the modules sit straight under the buttons, inside the first screen. */}
        <div className='relative -mx-[clamp(1.25rem,4vw,3.25rem)] mt-2 h-[min(74vw,290px)] sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:mt-0 lg:h-auto lg:w-[54%]'>
          <HeroModules />
        </div>
        <SeniorLine className='lg:hidden' />
      </div>
    </section>
  )
}
