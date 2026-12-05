import type { CSSProperties, ReactNode } from 'react'

/** Isometric projection: world x right-down, z left-down, y up. */
const COS = Math.cos(Math.PI / 6)
const SIN = 0.5

export function iso(x: number, y: number, z: number, scale = 1): [number, number] {
  return [(x - z) * COS * scale, ((x + z) * SIN - y) * scale]
}

function pts(list: [number, number][]) {
  return list.map(([a, b]) => `${a.toFixed(2)},${b.toFixed(2)}`).join(' ')
}

export type IsoTone = 'porcelain' | 'porcelain-paper' | 'signal' | 'signal-soft' | 'moss' | 'ghost'

const TONES: Record<IsoTone, { top: string; left: string; right: string; stroke: string }> = {
  porcelain: {
    top: 'oklch(0.96 0.008 95)',
    left: 'oklch(0.86 0.012 95)',
    right: 'oklch(0.76 0.014 100)',
    stroke: 'oklch(0.96 0.008 95 / 0.35)',
  },
  'porcelain-paper': {
    top: 'oklch(0.995 0.004 95)',
    left: 'oklch(0.92 0.01 95)',
    right: 'oklch(0.86 0.012 95)',
    stroke: 'oklch(0.72 0.015 120)',
  },
  signal: {
    top: 'oklch(0.92 0.17 122)',
    left: 'oklch(0.84 0.17 124)',
    right: 'oklch(0.74 0.16 127)',
    stroke: 'oklch(0.6 0.14 130)',
  },
  'signal-soft': {
    top: 'oklch(0.94 0.1 122)',
    left: 'oklch(0.89 0.11 124)',
    right: 'oklch(0.83 0.11 127)',
    stroke: 'oklch(0.78 0.1 128)',
  },
  moss: {
    top: 'oklch(0.62 0.13 135)',
    left: 'oklch(0.52 0.13 135)',
    right: 'oklch(0.44 0.11 138)',
    stroke: 'oklch(0.4 0.1 138)',
  },
  ghost: {
    top: 'transparent',
    left: 'transparent',
    right: 'transparent',
    stroke: 'oklch(0.72 0.015 120)',
  },
}

export type IsoBoxProps = {
  /** min corner */
  x: number
  y: number
  z: number
  w: number
  h: number
  d: number
  scale: number
  tone?: IsoTone
  className?: string
  style?: CSSProperties
  strokeWidth?: number
  dashed?: boolean
  children?: ReactNode
}

/** One isometric cuboid: top, left (z+d) and right (x+w) faces. */
export function IsoBox({
  x,
  y,
  z,
  w,
  h,
  d,
  scale,
  tone = 'porcelain',
  className,
  style,
  strokeWidth = 1,
  dashed,
  children,
}: IsoBoxProps) {
  const p = (a: number, b: number, c: number) => iso(a, b, c, scale)
  const t = TONES[tone]
  const top = pts([p(x, y + h, z), p(x + w, y + h, z), p(x + w, y + h, z + d), p(x, y + h, z + d)])
  const right = pts([p(x + w, y, z), p(x + w, y + h, z), p(x + w, y + h, z + d), p(x + w, y, z + d)])
  const left = pts([p(x, y, z + d), p(x + w, y, z + d), p(x + w, y + h, z + d), p(x, y + h, z + d)])
  const common = {
    stroke: t.stroke,
    strokeWidth,
    strokeLinejoin: 'round' as const,
    strokeDasharray: dashed ? '4 4' : undefined,
  }
  return (
    <g className={className} style={style}>
      <polygon points={left} fill={t.left} {...common} />
      <polygon points={right} fill={t.right} {...common} />
      <polygon points={top} fill={t.top} {...common} />
      {children}
    </g>
  )
}
