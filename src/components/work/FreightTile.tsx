import MediaFrame from './MediaFrame'

const FIELDS = [
  { label: 'Consignee', source: 'Invoice, page 1' },
  { label: 'HS code', source: 'Invoice, line 2' },
  { label: 'Gross weight', source: 'Packing list, total', flag: true },
  { label: 'Package count', source: 'Packing list, total' },
]

function Sheet({ title }: { title: string }) {
  return (
    <div className='rounded-md border border-ink-line bg-ink-2 p-3'>
      <p className='text-[0.85rem] font-semibold text-ink-fg'>{title}</p>
      <div aria-hidden='true' className='mt-2.5 space-y-1.5'>
        <span className='block h-1 w-[85%] rounded-full bg-ink-line' />
        <span className='block h-1 w-[65%] rounded-full bg-ink-line' />
        <span className='block h-1 w-[75%] rounded-full bg-ink-line' />
      </div>
    </div>
  )
}

function Arrow() {
  return (
    <span aria-hidden='true' className='hidden self-center text-ink-line sm:block'>
      <svg viewBox='0 0 24 12' className='h-3 w-6'>
        <path d='M0 6h20M16 2l4 4-4 4' fill='none' stroke='currentColor' strokeWidth='1.5' />
      </svg>
    </span>
  )
}

/**
 * Designed diagram for the freight demo: document, fields with sources,
 * flags, approval. Not a screenshot, no sample values shown.
 */
export default function FreightTile() {
  return (
    <MediaFrame domain='freight-doc-check.vercel.app'>
      <figure
        style={{
          backgroundImage:
            'radial-gradient(oklch(0.32 0.02 170 / 0.7) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        className='grid gap-4 p-4 sm:aspect-[16/10] sm:grid-cols-[minmax(0,0.85fr)_auto_minmax(0,1.5fr)_auto_minmax(0,1fr)] sm:items-stretch sm:gap-3 sm:p-6'
        aria-label='Diagram: two shipping documents are read, every field shows its source, a mismatch is flagged, and a person approves before export.'
      >
        <div className='flex flex-col justify-center gap-3'>
          <p className='text-[0.8rem] font-medium text-ink-muted'>1 · Read</p>
          <Sheet title='Commercial invoice' />
          <Sheet title='Packing list' />
        </div>
        <Arrow />
        <div className='flex flex-col justify-center gap-2'>
          <p className='text-[0.8rem] font-medium text-ink-muted'>2 · Every value, with its source</p>
          <ul className='divide-y divide-ink-line rounded-md border border-ink-line bg-ink-2'>
            {FIELDS.map((f) => (
              <li key={f.label} className='flex items-center justify-between gap-2 px-3 py-2.5'>
                <span className='flex items-center gap-2 text-[0.88rem] font-medium text-ink-fg'>
                  {f.flag && (
                    <span aria-hidden='true' className='h-1.5 w-1.5 rounded-full bg-alert-ink' />
                  )}
                  {f.label}
                </span>
                <span className='truncate rounded border border-ink-line px-1.5 py-0.5 text-[0.75rem] text-ink-muted'>
                  {f.source}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Arrow />
        <div className='flex flex-col justify-center gap-3'>
          <p className='text-[0.8rem] font-medium text-ink-muted'>3 · Check, then approve</p>
          <div className='rounded-md border border-alert-ink/50 bg-ink-2 p-3'>
            <p className='text-[0.85rem] font-semibold text-alert-ink'>Flagged</p>
            <p className='mt-1 text-[0.85rem] leading-snug text-ink-fg/90'>
              Gross weight differs between the two documents.
            </p>
          </div>
          <div className='flex items-center gap-2.5 rounded-md bg-signal p-3 text-ink'>
            <svg aria-hidden='true' viewBox='0 0 16 16' className='h-4 w-4 shrink-0'>
              <path d='M3 8.5l3 3 7-7' fill='none' stroke='currentColor' strokeWidth='2' />
            </svg>
            <p className='text-[0.85rem] font-semibold leading-snug'>A person approves, then export</p>
          </div>
        </div>
      </figure>
    </MediaFrame>
  )
}
