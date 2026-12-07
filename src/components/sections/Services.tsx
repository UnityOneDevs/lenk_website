import type { CSSProperties } from 'react'
import { IsoBox } from '../iso/IsoBox'

const MODES = [
  {
    name: 'Build from scratch.',
    body: 'Web apps and client portals, booking and ordering systems, admin dashboards, iOS and Android apps, integrations (payments, WhatsApp, CRM), and AI features. Scoped, built, secured, deployed and documented.',
  },
  {
    name: 'Audit what exists.',
    body: "A written review of software you or your client already run: what works, what's risky (security, speed, cost, code health), and what to fix first, in order. Plain English for the client, detail for the developers. Fixed fee agreed upfront.",
  },
  {
    name: 'Fix and rescue.',
    body: 'Slow screens, recurring errors, failed launches, a previous developer who disappeared. Measured first, then fixed.',
    example: { figure: '272 → 7', text: 'database queries on an accounting screen.' },
  },
]

const AI = [
  { text: "Assistants that answer only from your client's own content, with sources shown.", ref: 'Attlas News' },
  { text: "Document reading that shows where every value came from, and flags what doesn't match.", ref: 'Freight demo' },
  { text: 'Matching and search that explain their choices.', ref: 'Hashtora' },
  { text: 'Human approval before anything is published.', ref: 'Attlas News, HiringTree' },
  {
    text: "Safety checks before a prescription is sent: the patient's medicines, conditions, kidney function, allergies and DNA results.",
    ref: 'Bluu Health, US',
  },
  {
    text: 'Publishing automation with speech and text pipelines, billing and CMS integrations.',
    ref: 'California company',
  },
]

const v = (i: number) => ({ '--i': i }) as CSSProperties

const G = 30

/** Build, audit, fix as three blocks: a new piece, an outline under review, a repaired piece. */
function ModesGlyph() {
  return (
    <figure className='rv mt-12 hidden lg:block' style={v(2)} aria-hidden='true'>
      <svg viewBox='-110 -78 220 120' className='h-auto w-full max-w-[300px] overflow-visible'>
        <IsoBox x={-2.1} y={0} z={-0.5} w={1.0} h={0.8} d={1.0} scale={G} tone='porcelain-paper' />
        <IsoBox x={-0.5} y={0} z={-0.5} w={1.0} h={0.8} d={1.0} scale={G} tone='ghost' dashed />
        <IsoBox x={1.1} y={0} z={-0.5} w={1.0} h={0.55} d={1.0} scale={G} tone='porcelain-paper' />
        <IsoBox x={1.1} y={0.59} z={-0.5} w={1.0} h={0.21} d={1.0} scale={G} tone='moss' />
      </svg>
      <figcaption className='mt-3 grid max-w-[300px] grid-cols-3 text-[0.85rem] font-medium text-paper-muted'>
        <span>Build</span>
        <span className='text-center'>Audit</span>
        <span className='text-right'>Fix</span>
      </figcaption>
    </figure>
  )
}

export default function Services() {
  return (
    <section id='services' aria-labelledby='services-title' className='world-paper'>
      <div className='wrap pt-[clamp(5rem,10vw,9rem)] pb-[clamp(4rem,8vw,7rem)]'>
        <div className='grid-12 gap-y-10' data-reveal>
          <div className='lg:col-span-4'>
            <div className='lg:sticky lg:top-28'>
              <h2 id='services-title' className='h2 rv'>
                Build it, audit it, or fix it.
              </h2>
              <p className='rv mt-5 max-w-[26rem] text-paper-muted' style={v(1)}>
                Three ways to work with LENK. Each one starts with your brief and a fixed quote.
              </p>
              <ModesGlyph />
            </div>
          </div>

          <ol className='lg:col-span-7 lg:col-start-6'>
            {MODES.map((m, i) => (
              <li
                key={m.name}
                className='rv grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 border-t border-paper-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_minmax(0,1fr)] lg:py-10'
                style={v(i + 1)}
              >
                <span className='num pt-1.5 text-[0.95rem] font-medium text-paper-muted'>
                  0{i + 1}
                </span>
                <div>
                  <h3 className='h3 text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)]'>{m.name}</h3>
                  <p className='measure mt-4 text-paper-fg/85'>{m.body}</p>
                  {m.example && (
                    <p className='mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1'>
                      <span className='text-[0.95rem] text-paper-muted'>Example:</span>
                      <span className='num text-2xl font-bold tracking-tight text-moss'>
                        {m.example.figure}
                      </span>
                      <span className='text-paper-fg/85'>{m.example.text}</span>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* AI that holds up in production */}
        <div
          className='mt-[clamp(4rem,8vw,7rem)] rounded-2xl bg-paper-2 p-[clamp(1.5rem,4vw,3.5rem)]'
          data-reveal
        >
          <div className='grid-12 gap-y-8'>
            <div className='lg:col-span-5'>
              <h3 className='rv h3 text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)]'>
                AI that holds up in production.
              </h3>
              <p className='rv mt-4 max-w-[28rem] text-lg text-paper-fg/85' style={v(1)}>
                AI features with guardrails your client can defend.
              </p>
              <p className='rv mt-3 max-w-[28rem] text-paper-muted' style={v(2)}>
                Already running in production for companies in the US and the Gulf: healthcare,
                media, hiring and publishing.
              </p>
            </div>
            <ul className='lg:col-span-7'>
              {AI.map((a, i) => (
                <li
                  key={a.text}
                  className='rv flex flex-col gap-1 border-b border-paper-line py-4 first:pt-0 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6'
                  style={v(i + 1)}
                >
                  <span className='max-w-[44ch]'>{a.text}</span>
                  <span className='shrink-0 text-[0.9rem] font-medium text-moss-deep'>{a.ref}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
