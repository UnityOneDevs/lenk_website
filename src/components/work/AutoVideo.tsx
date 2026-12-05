import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks'
import MediaFrame from './MediaFrame'

type AutoVideoProps = {
  name: 'xpertradius' | 'attlas' | 'hiringtree' | 'bluu'
  domain: string
  label: string
}

/**
 * Muted screen recording that only loads and plays while in view.
 * Under reduced motion it shows the poster image only.
 */
export default function AutoVideo({ name, domain, label }: AutoVideoProps) {
  const video = useRef<HTMLVideoElement>(null)
  const reduced = usePrefersReducedMotion()
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const poster = `/media/${name}-poster.webp`

  useEffect(() => {
    if (reduced) return
    const v = video.current
    if (!v || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    })
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  useEffect(() => {
    const v = video.current
    if (!v || reduced) return
    if (inView && !paused) {
      v.play().catch(() => {
        /* autoplay refused: the poster stays visible */
      })
    } else {
      v.pause()
    }
  }, [inView, paused, reduced])

  if (reduced) {
    return (
      <MediaFrame domain={domain}>
        <Image
          src={poster}
          alt={label}
          width={1280}
          height={800}
          sizes='(min-width: 1024px) 56vw, 100vw'
          className='block h-auto w-full'
        />
      </MediaFrame>
    )
  }

  return (
    <MediaFrame
      domain={domain}
      control={
        <button
          type='button'
          onClick={() => setPaused((p) => !p)}
          className='-mr-2.5 -my-0.5 inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-md px-2 text-[0.8rem] font-medium text-ink-muted transition-colors hover:text-ink-fg'
          aria-label={paused ? `Play the ${domain} recording` : `Pause the ${domain} recording`}
        >
          <svg aria-hidden='true' viewBox='0 0 12 12' className='h-3 w-3'>
            {paused ? (
              <path d='M3 2l7 4-7 4z' fill='currentColor' />
            ) : (
              <path d='M3 2h2v8H3zM7 2h2v8H7z' fill='currentColor' />
            )}
          </svg>
          {paused ? 'Play' : 'Pause'}
        </button>
      }
    >
      <video
        ref={video}
        className='block aspect-[16/10] h-auto w-full bg-ink'
        muted
        loop
        playsInline
        preload='none'
        poster={poster}
        width={1280}
        height={800}
        aria-label={label}
      >
        <source src={`/media/${name}.webm`} type='video/webm' />
        <source src={`/media/${name}.mp4`} type='video/mp4' />
      </video>
    </MediaFrame>
  )
}
