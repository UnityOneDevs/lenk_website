import { IsoBox, iso } from '../iso/IsoBox'
import { MODULE_BLOCKS } from './modules-data'

const SCALE = 100

/** Back to front: smaller x + y + z centre is further from the viewer. */
const ORDERED = [...MODULE_BLOCKS].sort(
  (a, b) => a.to[0] + a.to[1] + a.to[2] - (b.to[0] + b.to[1] + b.to[2])
)

function viewBox() {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const b of MODULE_BLOCKS) {
    const [w, h, d] = b.size
    const x0 = b.to[0] - w / 2
    const y0 = b.to[1] - h / 2
    const z0 = b.to[2] - d / 2
    for (const dx of [0, w])
      for (const dy of [0, h])
        for (const dz of [0, d]) {
          const [px, py] = iso(x0 + dx, y0 + dy, z0 + dz, SCALE)
          minX = Math.min(minX, px)
          minY = Math.min(minY, py)
          maxX = Math.max(maxX, px)
          maxY = Math.max(maxY, py)
        }
  }
  const pad = 24
  return `${(minX - pad).toFixed(0)} ${(minY - pad).toFixed(0)} ${(maxX - minX + pad * 2).toFixed(0)} ${(maxY - minY + pad * 2).toFixed(0)}`
}

const VIEWBOX = viewBox()

/**
 * Static isometric drawing of the assembled modules. Shown when WebGL is
 * unavailable or fails, and without JavaScript, so the hero is never empty.
 */
export default function ModulesFallback({ className }: { className?: string }) {
  return (
    <svg
      viewBox={VIEWBOX}
      className={className}
      aria-hidden='true'
      focusable='false'
      xmlns='http://www.w3.org/2000/svg'
    >
      {ORDERED.map((b, i) => {
        const [w, h, d] = b.size
        return (
          <IsoBox
            key={i}
            x={b.to[0] - w / 2}
            y={b.to[1] - h / 2}
            z={b.to[2] - d / 2}
            w={w}
            h={h}
            d={d}
            scale={SCALE}
            tone={b.brand ? 'signal' : 'porcelain'}
            strokeWidth={1.2}
          />
        )
      })}
    </svg>
  )
}
