import Image from 'next/image'
import type { CSSProperties, ReactNode } from 'react'
import AutoVideo from '../work/AutoVideo'
import FreightTile from '../work/FreightTile'
import MediaFrame from '../work/MediaFrame'

type Project = {
  name: string
  sector: string
  kind: string
  objective: string
  hard?: string
  shipped: string[]
  result?: ReactNode
  link: { href: string; label: string; cta?: boolean }
  media: ReactNode
}

const IMG_SIZES = '(min-width: 1024px) 56vw, 100vw'

const PROJECTS: Project[] = [
  {
    name: 'XpertRadius',
    sector: 'Internet provider software',
    kind: 'Client, Saudi Arabia',
    objective: 'Run subscriber accounts, billing and network login from one place.',
    hard: 'The client expected 5 to 6 months.',
    shipped: [
      'One platform for customer accounts, billing and the network servers customers log in through, in English and Arabic.',
      'Two servers, so if one stops the other takes over.',
    ],
    result: (
      <>
        Built in <span className='num font-semibold text-signal'>3</span> days, live on day{' '}
        <span className='num font-semibold text-signal'>4</span>.
        <span className='mt-1 block text-[0.95rem] text-ink-muted'>
          <span className='num'>840</span> automated tests passed before a later release.
        </span>
      </>
    ),
    link: { href: 'https://xpertradius.com', label: 'xpertradius.com' },
    media: (
      <AutoVideo
        name='xpertradius'
        domain='xpertradius.com'
        label='Screen recording of the XpertRadius platform'
      />
    ),
  },
  {
    name: 'Attlas News',
    sector: 'Media and news',
    kind: 'Built for a Dubai-based client',
    objective: 'Quick answers and audio for readers, without letting a machine publish on its own.',
    shipped: [
      'Readers ask a question and get an answer built only from Attlas articles, with sources.',
      'AI summaries wait for an editor. Articles can be heard in English, Hindi and Arabic.',
      'One system runs the website, mobile app and newsroom tools.',
    ],
    link: { href: 'https://attlasnews.com', label: 'attlasnews.com' },
    media: (
      <AutoVideo
        name='attlas'
        domain='attlasnews.com'
        label='Screen recording of the Attlas News website'
      />
    ),
  },
  {
    name: 'HiringTree',
    sector: 'Hiring',
    kind: 'My own company, Saudi Arabia',
    objective: 'Replace hiring by forwarded WhatsApp messages with a checked, recorded pipeline.',
    shipped: [
      'Separate portals for employers, recruitment offices, training centres and candidates, plus a mobile app, in Arabic and English.',
      'A person reviews every job post. Every applicant gets a match score with reasons.',
    ],
    result: (
      <>
        Built solo in <span className='num font-semibold text-signal'>38</span> days. Live in early
        access.
      </>
    ),
    link: { href: 'https://hiringtree.net', label: 'hiringtree.net' },
    media: (
      <AutoVideo
        name='hiringtree'
        domain='hiringtree.net'
        label='Screen recording of the HiringTree platform'
      />
    ),
  },
  {
    name: 'Bluu Health',
    sector: 'Healthcare, US telehealth',
    kind: 'Client (formerly Zymedics)',
    objective: 'Telehealth where every prescription is checked before it is sent.',
    shipped: [
      'Video, audio, chat and in-person visits for patients and license-verified doctors, on phones and the web.',
      'Before a prescription goes out, it is checked against the patient’s medicines, conditions, kidney function, allergies and DNA results.',
      'Lab results, an AI assistant and a separate admin portal. Health data and AI output kept out of the logs.',
    ],
    result: 'Live at bluu.health.',
    link: { href: 'https://bluu.health', label: 'bluu.health' },
    media: (
      <AutoVideo
        name='bluu'
        domain='bluu.health'
        label='Screen recording of the Bluu Health home page: the headline about checking every prescription, and a drug interaction card'
      />
    ),
  },
  {
    name: 'Hashtora',
    sector: 'AI matching',
    kind: 'Built for a Dubai-based client',
    objective: 'Matching recruiters can trust.',
    hard: 'Simple AI matching returned candidates who looked right but were not.',
    shipped: [
      'Matching that combines keyword search with search by meaning, and shows the reasons for every match.',
    ],
    link: { href: 'https://hashtora.com', label: 'hashtora.com' },
    media: (
      <MediaFrame domain='hashtora.com'>
        <Image
          src='/work/hashtora-hero.webp'
          alt='Hashtora home page'
          width={1600}
          height={650}
          sizes={IMG_SIZES}
          className='block h-auto w-full'
        />
      </MediaFrame>
    ),
  },
  {
    name: 'Freight document check',
    sector: 'Live demo',
    kind: 'Not a client project, built on invented sample documents',
    objective: 'Check shipping documents against each other before anything is exported.',
    shipped: [
      'Reads a commercial invoice and packing list, and shows the source of every value.',
      'Flags mismatches across documents. A person approves before export.',
    ],
    result: 'A working demo.',
    link: { href: 'https://freight-doc-check.vercel.app', label: 'Try the demo', cta: true },
    media: <FreightTile />,
  },
]

const RECEIPTS = [
  { figure: '272 → 7', text: 'database queries on an accounting screen.' },
  {
    figure: '0',
    text: 'reuse of database connections on a live payments path: the cause of recurring payment errors. Traced, fixed, payments restored.',
  },
  { figure: '840', text: 'automated tests passed before a release.' },
  { figure: '19', text: 'repositories moved onto one AWS release path in a day.' },
]

const v = (i: number) => ({ '--i': i }) as CSSProperties

function ExternalIcon() {
  return (
    <svg aria-hidden='true' viewBox='0 0 12 12' className='h-3 w-3'>
      <path d='M4 2h6v6M10 2L3 9' fill='none' stroke='currentColor' strokeWidth='1.4' />
    </svg>
  )
}

export default function Work() {
  return (
    <section id='work' aria-labelledby='work-title' className='world-ink'>
      <div className='wrap pt-[clamp(5rem,10vw,9rem)] pb-[clamp(4rem,8vw,7rem)]'>
        <header className='grid-12 gap-y-5' data-reveal>
          <h2 id='work-title' className='h2 rv lg:col-span-7'>
            Shipped, live, and checkable.
          </h2>
          <p className='rv measure text-lg text-ink-muted lg:col-span-4 lg:col-start-9 lg:self-end' style={v(1)}>
            Real products in production. Each one went from an empty repository to a deployed
            system.
          </p>
        </header>

        <ol className='mt-[clamp(3.5rem,7vw,6rem)] space-y-[clamp(4.5rem,9vw,8rem)]'>
          {PROJECTS.map((p, i) => {
            const flip = i % 2 === 1
            return (
              <li key={p.name} className='grid-12 items-center gap-y-8' data-reveal>
                <div
                  className={`rv lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}
                  style={v(0)}
                >
                  {p.media}
                </div>
                <article
                  className={`lg:col-span-5 ${flip ? 'lg:order-1 lg:col-start-1 lg:pr-6' : 'lg:col-start-8 lg:pl-6'}`}
                  aria-labelledby={`p-${i}`}
                >
                  <p className='rv text-[0.95rem] text-ink-muted' style={v(1)}>
                    <span className='font-medium text-ink-fg'>{p.sector}</span>
                    <span aria-hidden='true' className='px-2 opacity-60'>
                      ·
                    </span>
                    {p.kind}
                  </p>
                  <h3
                    id={`p-${i}`}
                    className='rv h3 mt-3 text-[clamp(1.9rem,1.4rem+1.8vw,3rem)]'
                    style={v(1)}
                  >
                    {p.name}
                  </h3>
                  <dl className='rv mt-6 space-y-5 text-[1.0625rem] leading-[1.7]' style={v(2)}>
                    <div>
                      <dt className='text-[0.9375rem] font-medium text-ink-fg/70'>Objective</dt>
                      <dd className='mt-1 text-ink-fg'>{p.objective}</dd>
                    </div>
                    {p.hard && (
                      <div>
                        <dt className='text-[0.9375rem] font-medium text-ink-fg/70'>What was hard</dt>
                        <dd className='mt-1 text-ink-fg'>{p.hard}</dd>
                      </div>
                    )}
                    <div>
                      <dt className='text-[0.9375rem] font-medium text-ink-fg/70'>What shipped</dt>
                      <dd className='mt-1 space-y-2 text-ink-fg/90'>
                        {p.shipped.map((s) => (
                          <p key={s}>{s}</p>
                        ))}
                      </dd>
                    </div>
                  </dl>
                  <div
                    className='rv mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-ink-line pt-4'
                    style={v(3)}
                  >
                    {p.result && <p className='text-ink-fg'>{p.result}</p>}
                    {p.link.cta ? (
                      <a
                        href={p.link.href}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='btn btn-signal'
                      >
                        {p.link.label}
                        <ExternalIcon />
                        <span className='sr-only'>(opens in a new tab)</span>
                      </a>
                    ) : (
                      <a
                        href={p.link.href}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='link-arrow text-ink-fg'
                      >
                        {p.link.label}
                        <ExternalIcon />
                        <span className='sr-only'>(opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ol>

        {/* Engineering receipts: a ruled list, not tiles */}
        <div className='mt-[clamp(5rem,10vw,9rem)] grid-12 gap-y-8' data-reveal>
          <div className='lg:col-span-4'>
            <h3 className='rv h3 text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)]'>Engineering receipts.</h3>
            <p className='rv mt-3 max-w-[22rem] text-ink-muted' style={v(1)}>
              Problems measured first, then fixed.
            </p>
          </div>
          <ul className='border-t border-ink-line lg:col-span-8'>
            {RECEIPTS.map((r, i) => (
              <li
                key={r.figure}
                className='rv grid grid-cols-[7.5rem_minmax(0,1fr)] items-baseline gap-x-5 border-b border-ink-line py-4 sm:grid-cols-[10rem_minmax(0,1fr)]'
                style={v(i + 1)}
              >
                <span className='num text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] font-bold tracking-tight text-signal'>
                  {r.figure}
                </span>
                <span className='text-ink-fg/90'>{r.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className='mt-12'>
          <a
            href='https://suweb-mu.vercel.app'
            target='_blank'
            rel='noopener noreferrer'
            className='link-arrow text-ink-fg'
          >
            More detail on the portfolio
            <ExternalIcon />
            <span className='sr-only'>(opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  )
}
