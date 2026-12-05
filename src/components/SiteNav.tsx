import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'

export const NAV_LINKS = [
  { href: '/#work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#how', label: 'How it works' },
  { href: '/#founders', label: 'For founders' },
] as const

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`world-ink sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        solid ? 'border-ink-line bg-ink' : 'border-transparent bg-transparent'
      }`}
    >
      <div className='wrap flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]'>
        <Link
          href='/'
          className='-ml-1 inline-flex min-h-11 items-center px-1 text-ink-fg'
          aria-label='LENK, home'
        >
          <Logo className='h-[18px] w-auto lg:h-5' title='LENK' />
        </Link>

        <nav aria-label='Main' className='hidden lg:block'>
          <ul className='flex items-center gap-1'>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className='inline-flex min-h-11 items-center rounded-md px-3.5 text-[0.95rem] font-medium text-ink-muted transition-colors duration-200 hover:text-ink-fg'
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className='flex items-center gap-2'>
          <Link href='/#contact' className='btn btn-signal min-h-11 px-4 text-[0.95rem] sm:px-5'>
            Send a brief
          </Link>
          <button
            ref={toggleRef}
            type='button'
            className='inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2.5 text-[0.95rem] font-medium text-ink-fg lg:hidden'
            aria-expanded={open}
            aria-controls='mobile-nav'
            onClick={() => setOpen((v) => !v)}
          >
            <span className='sr-only'>{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden='true' className='relative block h-3 w-5'>
              <span
                className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  open ? 'top-[5px] rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  open ? 'top-[5px] -rotate-45' : 'top-[10px]'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id='mobile-nav'
        hidden={!open}
        className='border-t border-ink-line bg-ink lg:hidden'
      >
        <nav aria-label='Main, mobile' className='wrap py-3'>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href} className='border-b border-ink-line last:border-b-0'>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className='flex min-h-14 items-center justify-between text-lg font-medium text-ink-fg'
                >
                  {l.label}
                  <span aria-hidden='true' className='text-ink-muted'>
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
