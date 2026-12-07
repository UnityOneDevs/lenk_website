import type { CSSProperties, ReactNode } from 'react'

type Entry = { claim: ReactNode; context: string; note: string }

const N = ({ children }: { children: ReactNode }) => (
  <span className='num font-bold text-signal'>{children}</span>
)

const ENTRIES: Entry[] = [
  {
    claim: (
      <>
        <N>6</N> production products in <N>6</N> months
      </>
    ),
    context: 'For a Dubai-based client.',
    note: '17 repositories, 1,350+ commits, counted from git',
  },
  {
    claim: (
      <>
        Live on day <N>4</N>
      </>
    ),
    context: 'XpertRadius, Saudi Arabia.',
    note: 'The client expected 5 to 6 months',
  },
  {
    claim: (
      <>
        AI in production in the <N>US</N>
      </>
    ),
    context: 'Bluu Health, a US telehealth platform, and AI publishing automation for a California company.',
    note: 'Prescription safety checks, an AI assistant, speech and text pipelines',
  },
  {
    claim: (
      <>
        <N>38</N> days
      </>
    ),
    context: 'HiringTree, built solo.',
    note: 'Four portals and a mobile app, Arabic and English',
  },
  {
    claim: (
      <>
        <N>5</N> countries
      </>
    ),
    context: 'Shipped with teams in the UAE, Saudi Arabia, the US, the Netherlands and India.',
    note: '',
  },
]

export default function ProofLedger() {
  return (
    <section aria-labelledby='proof-title' className='world-ink'>
      <div className='wrap pb-[clamp(4rem,9vw,8rem)]' data-reveal>
        <h2 id='proof-title' className='sr-only'>
          Proof, counted
        </h2>
        <ol className='border-t border-ink-line'>
          {ENTRIES.map((e, i) => (
            <li
              key={i}
              className='rv grid-12 items-baseline gap-y-1 border-b border-ink-line py-5 lg:py-6'
              style={{ '--i': i } as CSSProperties}
            >
              <p className='h3 text-[clamp(1.45rem,1.1rem+1.4vw,2.25rem)] text-ink-fg lg:col-span-5'>
                {e.claim}
              </p>
              <p className={`text-ink-fg/90 ${e.note ? 'lg:col-span-4' : 'lg:col-span-7'}`}>
                {e.context}
              </p>
              {e.note && (
                <p className='text-[0.95rem] text-ink-muted lg:col-span-3 lg:text-right'>{e.note}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
