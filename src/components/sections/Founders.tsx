import Link from 'next/link'
import type { CSSProperties } from 'react'

const OFFERS = [
  { name: 'An MVP', text: 'scoped and live in weeks, not months.' },
  { name: 'An AI feature', text: 'added to the product you already have.' },
  { name: 'A rescue', text: 'for an app that is slow, breaking or stuck.' },
]

const v = (i: number) => ({ '--i': i }) as CSSProperties

export default function Founders() {
  return (
    <section id='founders' aria-labelledby='founders-title' className='world-paper'>
      <div className='wrap pt-[clamp(5rem,10vw,9rem)] pb-[clamp(3.5rem,7vw,6rem)]'>
        <div className='grid-12 gap-y-10' data-reveal>
          <h2 id='founders-title' className='h2 rv lg:col-span-6'>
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
                  <strong className='font-bold'>{o.name}</strong> {o.text}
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
