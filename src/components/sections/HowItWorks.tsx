import type { CSSProperties, ReactNode } from 'react'
import { IsoBox, iso } from '../iso/IsoBox'

const S = 40

const mv = (tx: number, ty: number, delay: number) =>
  ({ '--tx': `${tx}px`, '--ty': `${ty}px`, '--d': delay }) as CSSProperties

function Stage({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg
      viewBox='-118 -112 236 172'
      className='h-auto w-full max-w-[340px] overflow-visible'
      role='img'
      aria-label={label}
      xmlns='http://www.w3.org/2000/svg'
    >
      {children}
    </svg>
  )
}

function Ground() {
  // a faint ruled ground plate shared by all three states
  const corners = [
    iso(-1.6, 0, -1.6, S),
    iso(1.6, 0, -1.6, S),
    iso(1.6, 0, 1.6, S),
    iso(-1.6, 0, 1.6, S),
  ]
  return (
    <polygon
      points={corners.map((c) => c.join(',')).join(' ')}
      fill='oklch(0.94 0.01 95)'
      stroke='oklch(0.85 0.012 95)'
      strokeWidth={1}
    />
  )
}

/** Step 1: loose pieces, nothing decided yet. */
function Loose() {
  return (
    <Stage label='Loose blocks, not yet arranged'>
      <Ground />
      <IsoBox x={-0.9} y={0} z={-0.9} w={1.8} h={0} d={1.8} scale={S} tone='ghost' dashed />
      <IsoBox className='iso-mv' style={mv(-16, -10, 0)} x={-1.4} y={0} z={-0.7} w={0.9} h={0.5} d={0.7} scale={S} tone='porcelain-paper' />
      <IsoBox className='iso-mv' style={mv(14, -14, 90)} x={0.35} y={0} z={-1.3} w={0.7} h={0.7} d={0.7} scale={S} tone='porcelain-paper' />
      <IsoBox className='iso-mv' style={mv(18, 10, 180)} x={0.8} y={0} z={0.55} w={0.6} h={0.4} d={0.6} scale={S} tone='porcelain-paper' />
      <g className='iso-mv' style={mv(-10, -26, 260)}>
        <g className='iso-bob' style={{ '--b': 1 } as CSSProperties}>
          <IsoBox x={-0.55} y={1.05} z={0.25} w={0.8} h={0.32} d={0.6} scale={S} tone='porcelain-paper' />
        </g>
      </g>
    </Stage>
  )
}

/** Step 2: the quote card. Scope, timeline, fixed price. */
function Quote() {
  const yTop = 0.16
  const line = (z: number, x0: number, x1: number, delay: number, strong?: boolean) => {
    const [ax, ay] = iso(x0, yTop, z, S)
    const [bx, by] = iso(x1, yTop, z, S)
    return (
      <line
        className='iso-line'
        style={{ '--d': delay } as CSSProperties}
        x1={ax}
        y1={ay}
        x2={bx}
        y2={by}
        stroke={strong ? 'oklch(0.52 0.13 135)' : 'oklch(0.6 0.015 150)'}
        strokeWidth={strong ? 3 : 2}
        strokeLinecap='round'
      />
    )
  }
  return (
    <Stage label='A quote card with scope, timeline and a fixed price'>
      <Ground />
      <g className='iso-mv' style={mv(0, -34, 0)}>
        <IsoBox x={-1.2} y={0} z={-0.85} w={2.4} h={yTop} d={1.7} scale={S} tone='porcelain-paper' />
        {line(-0.5, -0.95, 0.75, 0)}
        {line(-0.1, -0.95, 0.35, 120)}
        {line(0.3, -0.95, 0.05, 240)}
      </g>
      <g className='iso-mv' style={mv(0, -40, 380)}>
        <IsoBox x={0.45} y={yTop} z={0.2} w={0.5} h={0.34} d={0.42} scale={S} tone='moss' />
      </g>
    </Stage>
  )
}

/** Step 3: stacked, shipped, the agency's brand on top. */
function Shipped() {
  return (
    <Stage label='Blocks stacked into a finished product with your brand on top'>
      <Ground />
      <g className='iso-mv' style={mv(0, -30, 0)}>
        <IsoBox x={-1.0} y={0} z={-0.8} w={2.0} h={0.42} d={1.6} scale={S} tone='porcelain-paper' />
      </g>
      <g className='iso-mv' style={mv(0, -36, 140)}>
        <IsoBox x={-0.9} y={0.46} z={-0.7} w={0.95} h={0.42} d={1.4} scale={S} tone='porcelain-paper' />
      </g>
      <g className='iso-mv' style={mv(0, -36, 260)}>
        <IsoBox x={0.1} y={0.46} z={-0.7} w={0.8} h={0.42} d={1.4} scale={S} tone='porcelain-paper' />
      </g>
      <g className='iso-mv' style={mv(0, -44, 420)}>
        <IsoBox x={-0.75} y={0.92} z={-0.55} w={1.5} h={0.38} d={1.1} scale={S} tone='signal' />
      </g>
    </Stage>
  )
}

const STEPS = [
  {
    title: 'Send the brief.',
    body: 'Forward what your client asked for, rough is fine. A 15-minute call if it helps.',
    art: <Loose />,
  },
  {
    title: 'Get a fixed quote within 24 hours.',
    body: 'Scope, timeline and a fixed price to you. You add your margin and present it as your own.',
    art: <Quote />,
  },
  {
    title: 'LENK builds, ships and supports it under your name.',
    body: 'Your brand on everything. No contact with your client unless you ask, and never a direct pitch. NDA and non-solicitation on request. Handover docs included.',
    art: <Shipped />,
  },
]

export default function HowItWorks() {
  return (
    <section id='how' aria-labelledby='how-title' className='world-paper border-t border-paper-line'>
      <div className='wrap pt-[clamp(4.5rem,9vw,8rem)] pb-[clamp(3rem,6vw,5.5rem)]'>
        <div className='grid-12' data-reveal>
          <h2 id='how-title' className='h2 rv lg:col-span-7'>
            How it works with your agency.
          </h2>
        </div>

        <ol className='mt-[clamp(2.5rem,6vw,5rem)] grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-14 md:grid-cols-3'>
          {STEPS.map((s, i) => (
            <li key={s.title} className='flex flex-col' data-reveal>
              <div className='rv flex items-center justify-center' style={{ '--i': 0 } as CSSProperties}>
                {s.art}
              </div>
              <div className='rv mt-6 border-t border-paper-fg/80 pt-5' style={{ '--i': 1 } as CSSProperties}>
                <p className='num text-[0.95rem] font-medium text-moss-deep'>Step {i + 1}</p>
                <h3 className='h3 mt-2 text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)]'>{s.title}</h3>
                <p className='mt-3 text-paper-fg/85'>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className='mt-[clamp(3rem,6vw,5rem)] max-w-[52rem] border-l-0 text-lg text-paper-muted'>
          Start with one project. If it goes well, a standing arrangement with a priority slot and
          an agreed rate card.
        </p>
      </div>
    </section>
  )
}
