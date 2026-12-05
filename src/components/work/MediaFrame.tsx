import { type ReactNode, useCallback, useRef } from 'react'
import { useFinePointer, usePrefersReducedMotion } from '../../lib/hooks'

const MAX_TILT = 4

type MediaFrameProps = {
  domain: string
  children: ReactNode
  /** extra control rendered at the right of the bar, e.g. pause */
  control?: ReactNode
}

/**
 * A minimal browser frame with a gentle 3D tilt on pointer hover.
 * Tilt is off for touch input and reduced motion.
 */
export default function MediaFrame({ domain, children, control }: MediaFrameProps) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const tiltOn = fine && !reduced

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = ref.current
      if (!el || !tiltOn || e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--ry', `${(px * 2 * MAX_TILT).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-py * 2 * MAX_TILT * 0.75).toFixed(2)}deg`)
      el.setAttribute('data-active', '')
    },
    [tiltOn]
  )

  const onLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
    el.removeAttribute('data-active')
  }, [])

  return (
    <div className='tilt-stage'>
      <div
        ref={ref}
        className='tilt overflow-hidden rounded-xl border border-ink-line bg-ink-2 shadow-[0_30px_60px_-30px_oklch(0.05_0.02_170/0.9)]'
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className='flex h-10 items-center justify-between gap-3 border-b border-ink-line px-3.5'>
          <span className='flex items-center gap-2 truncate text-[0.8rem] font-medium text-ink-muted'>
            <svg aria-hidden='true' viewBox='0 0 12 12' className='h-3 w-3 shrink-0 opacity-70'>
              <rect x='2.5' y='5.5' width='7' height='5' rx='1' fill='none' stroke='currentColor' />
              <path d='M4 5.5V4a2 2 0 0 1 4 0v1.5' fill='none' stroke='currentColor' />
            </svg>
            {domain}
          </span>
          {control}
        </div>
        <div className='relative bg-ink'>{children}</div>
      </div>
    </div>
  )
}
