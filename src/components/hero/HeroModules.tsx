import dynamic from 'next/dynamic'
import { Component, type ReactNode, useEffect, useRef, useState } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from '../../lib/hooks'
import ModulesFallback from './ModulesFallback'

const ModulesCanvas = dynamic(() => import('./ModulesCanvas'), {
  ssr: false,
  loading: () => null,
})

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
  cancelIdleCallback?: (id: number) => void
}

/**
 * Mounts the WebGL modules after first paint and idle. The hero text is the
 * LCP and never waits for this. Falls back to a static isometric drawing.
 */
export default function HeroModules() {
  const stage = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const compact = useMediaQuery('(max-width: 767px)')
  const [mode, setMode] = useState<'idle' | 'webgl' | 'fallback'>('idle')
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    if (!hasWebGL()) {
      setMode('fallback')
      return
    }
    const w = window as IdleWindow
    let idleId: number | undefined
    let timeoutId: number | undefined
    const start = () => setMode('webgl')
    // Wait for the first paint, then for the main thread to be idle.
    const raf = requestAnimationFrame(() => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(start, { timeout: 1500 })
      else timeoutId = window.setTimeout(start, 250)
    })
    return () => {
      cancelAnimationFrame(raf)
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    const el = stage.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '80px 0px',
    })
    io.observe(el)
    const onVis = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <div ref={stage} className='relative h-full w-full' aria-hidden='true'>
      {mode === 'fallback' && (
        <ModulesFallback className='absolute inset-0 m-auto h-full w-full max-w-[640px] object-contain p-6' />
      )}
      {mode === 'webgl' && (
        <div
          className='absolute inset-0 transition-opacity duration-700 ease-out'
          style={{ opacity: ready ? 1 : 0 }}
        >
          <SceneBoundary onError={() => setMode('fallback')}>
            <ModulesCanvas
              reduced={reduced}
              compact={compact}
              active={inView && pageVisible}
              onReady={() => setReady(true)}
            />
          </SceneBoundary>
        </div>
      )}
      <noscript>
        <ModulesFallback className='absolute inset-0 m-auto h-full w-full max-w-[640px] p-6' />
      </noscript>
    </div>
  )
}
