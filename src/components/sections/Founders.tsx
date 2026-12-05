import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { IsoBox } from '../iso/IsoBox'

const S = 15

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg viewBox='-30 -36 60 50' className='h-12 w-14 shrink-0 overflow-visible' aria-hidden='true'>
      {children}
    </svg>
  )
}

const OFFERS = [
  {
    name: 'An MVP',
    text: 'scoped and live in weeks, not months.',
    glyph: (
      <Glyph>
        <IsoBox x={-1} y={0} z={-0.8} w={2} h={0.5} d={1.6} scale={S} tone='porcelain-paper' />
        <IsoBox x={-0.7} y={0.55} z={-0.6} w={1.4} h={0.55} d={1.2} scale={S} tone='signal-soft' />
      </Glyph>
    ),
  },
  {
    name: 'An AI feature',
    text: 'added to the product you already have.',
    glyph: (
      <Glyph>
        <IsoBox x={-1} y={0} z={-0.8} w={2} h={0.7} d={1.6} scale={S} tone='porcelain-paper' />
        <IsoBox x={0.15} y={0.75} z={-0.45} w={0.7} h={0.5} d={0.7} scale={S} tone='moss' />
      </Glyph>
    ),
  },
  {
    name: 'A rescue',
    text: 'for an app that is slow, breaking or stuck.',
    glyph: (
      <Glyph>
        <IsoBox x={-1} y={0} z={-0.8} w={0.95} h={0.7} d={1.6} scale={S} tone='porcelain-paper' />
        <IsoBox x={0.05} y={0} z={-0.8} w={0.95} h={0.7} d={1.6} scale={S} tone='ghost' dashed />
      </Glyph>
    ),
  },
]

const v = (i: number) => ({ '--i': i }) as CSSProperties

export default function Founders() {
  return (
    <section id='founders' aria-labelledby='founders-title' className='world-paper'>
      <div className='wrap pt-[clamp(5rem,10vw,9rem)] pb-[clamp(3.5rem,7vw,6rem)]'>
        <div className='grid-12 gap-y-10' data-reveal>
          <h2
            id='founders-title'
            className='rv h3 text-[clamp(1.9rem,1.2rem+2.2vw,2.9rem)] leading-[1.08] lg:col-span-6'
          >
            Not an agency? Founders and companies work with LENK directly.
          </h2>
          <div className='lg:col-span-5 lg:col-start-8 lg:pt-3'>
            <ul className='border-t border-paper-fg/80'>
              {OFFERS.map((o, i) => (
                <li
                  key={o.name}
                  className='rv border-b border-paper-line py-5 text-[clamp(1.1rem,1rem+0.4vw,1.3rem)] leading-snug'
                  style={v(i + 1)}
                >
                  <span className='flex items-center gap-4'>
                    {o.glyph}
                    <span>
                      <strong className='font-bold'>{o.name}</strong> {o.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className='rv mt-6 text-paper-muted' style={v(4)}>
              Same fixed quote within 24 hours.
            </p>
            <div className='rv mt-6' style={v(5)}>
              <Link href='/#contact' className='btn btn-ink'>
                Tell me what you need
                <span className='btn-arrow' aria-hidden='true'>
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
