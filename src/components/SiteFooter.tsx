import Link from 'next/link'
import Logo from './Logo'

const INTERNAL = [
  { href: '/#work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#how', label: 'How it works' },
  { href: '/#contact', label: 'Contact' },
]

const EXTERNAL = [
  { href: 'https://www.linkedin.com/company/lenksolutions', label: 'LinkedIn' },
  { href: 'https://suweb-mu.vercel.app', label: 'Portfolio' },
]

const linkClass =
  'inline-flex min-h-11 items-center text-[0.95rem] text-ink-muted transition-colors duration-200 hover:text-ink-fg'

export default function SiteFooter() {
  return (
    <footer className='world-ink border-t border-ink-line'>
      <div className='wrap grid-12 gap-y-8 py-[clamp(3rem,6vw,4.5rem)]'>
        <div className='lg:col-span-5'>
          <Logo className='h-5 w-auto text-ink-fg' />
          <p className='mt-5 max-w-[26rem] text-ink-muted'>
            White-label software studio for agencies. Bengaluru, India
            <span aria-hidden='true' className='px-1.5'>·</span>
            working Gulf hours.
          </p>
        </div>
        <nav aria-label='Footer' className='lg:col-span-6 lg:col-start-7'>
          <ul className='flex flex-wrap gap-x-6 gap-y-0'>
            {INTERNAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            {EXTERNAL.map((l) => (
              <li key={l.href}>
                <a href={l.href} target='_blank' rel='noopener noreferrer' className={linkClass}>
                  {l.label}
                  <span className='sr-only'>(opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href='mailto:suweb@lenksolutions.com' className={linkClass}>
                suweb@lenksolutions.com
              </a>
            </li>
          </ul>
        </nav>
        <p className='num text-[0.9rem] text-ink-muted lg:col-span-12'>© 2026 LENK</p>
      </div>
    </footer>
  )
}
