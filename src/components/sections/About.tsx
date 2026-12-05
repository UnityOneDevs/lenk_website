import Image from 'next/image'
import type { CSSProperties } from 'react'
import { IsoBox, iso } from '../iso/IsoBox'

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

const PS = 100
const PLINTH = [
  { x: -1.6, y: 0, z: -1.3, w: 3.2, h: 0.24, d: 2.6, tone: 'porcelain-paper' as const },
  { x: -1.1, y: 0.28, z: -0.85, w: 2.2, h: 2.7, d: 1.6, tone: 'signal-soft' as const },
]

function plinthViewBox() {
  const xs: number[] = []
  const ys: number[] = []
  for (const b of PLINTH)
    for (const dx of [0, b.w])
      for (const dy of [0, b.h])
        for (const dz of [0, b.d]) {
          const [px, py] = iso(b.x + dx, b.y + dy, b.z + dz, PS)
          xs.push(px)
          ys.push(py)
        }
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  return `${minX - 2} ${minY - 2} ${Math.max(...xs) - minX + 4} ${Math.max(...ys) - minY + 4}`
}

function Plinth() {
  return (
    <svg
      aria-hidden='true'
      viewBox={plinthViewBox()}
      className='absolute -inset-x-[6%] bottom-0 h-auto w-[112%]'
      xmlns='http://www.w3.org/2000/svg'
    >
      {PLINTH.map((b, i) => (
        <IsoBox key={i} {...b} scale={PS} strokeWidth={1.5} />
      ))}
    </svg>
  )
}

export default function About() {
  return (
    <section id='about' aria-labelledby='about-title' className='world-paper'>
      <div className='wrap pb-[clamp(3rem,6vw,5.5rem)]'>
        <div className='grid-12 items-end gap-y-10 rounded-2xl bg-paper-2 px-[clamp(1.25rem,4vw,3.5rem)] pt-[clamp(2rem,4vw,3.5rem)] lg:pb-0' data-reveal>
          <div className='rv relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0 lg:self-end'>
            {/* the portrait stands in front of a module on its base slab, echoing the hero */}
            <Plinth />
            <Image
              src='/media/suweb-cutout-1120.webp'
              alt='MD Suweb Reza'
              width={1120}
              height={1400}
              sizes='(min-width: 1024px) 420px, 80vw'
              className='relative block h-auto w-full'
            />
          </div>

          <div className='pb-[clamp(2rem,4vw,3.5rem)] lg:col-span-6 lg:col-start-7 lg:self-center'>
            <h2 id='about-title' className='rv h3 text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)]'>
              Who you work with.
            </h2>
            <p className='rv measure mt-5 text-[clamp(1.1rem,1rem+0.35vw,1.3rem)] leading-[1.6]' style={v(1)}>
              I&apos;m MD Suweb Reza, a product engineer in Bengaluru working Gulf hours. LENK is my
              studio. You deal with the person who builds your project, from the first call to the
              handover. When a project needs more hands or a specialist skill, I bring in people
              I&apos;ve vetted, and I stay accountable for the result.
            </p>
            <p
              className='rv mt-8 grid gap-x-5 gap-y-1 border-y border-paper-line py-4 text-[0.95rem] leading-[1.7] text-paper-muted sm:grid-cols-[4.5rem_minmax(0,1fr)]'
              style={v(2)}
            >
              <span className='font-medium text-paper-fg'>Stack</span>
              <span>
              {STACK.map((s, i) => (
                <span key={s}>
                  {s}
                  {i < STACK.length - 1 && (
                    <span aria-hidden='true' className='px-1.5 opacity-60'>
                      ·
                    </span>
                  )}
                </span>
              ))}
              </span>
            </p>
            <p className='rv mt-6 flex flex-wrap gap-x-6' style={v(3)}>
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
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
