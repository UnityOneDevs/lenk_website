/**
 * The hero "Modules": building blocks of software that slot into the
 * agency's brand. Shared by the WebGL scene and the static SVG fallback.
 * Units are world units, `to` is the block centre when assembled (y is up).
 */
export type ModuleBlock = {
  size: [number, number, number]
  to: [number, number, number]
  brand?: boolean
}

export const MODULE_BLOCKS: ModuleBlock[] = [
  // base slab
  { size: [3.0, 0.26, 2.0], to: [0, 0.13, 0] },
  // layer 1
  { size: [1.25, 0.52, 0.9], to: [-0.82, 0.54, -0.48] },
  { size: [1.55, 0.52, 0.9], to: [0.62, 0.54, -0.48] },
  { size: [0.95, 0.52, 0.9], to: [-0.97, 0.54, 0.5] },
  // the agency's brand piece, pushed slightly forward
  { size: [1.85, 0.52, 0.9], to: [0.5, 0.54, 0.56], brand: true },
  // layer 2
  { size: [1.6, 0.42, 0.85], to: [-0.55, 1.03, -0.35] },
  { size: [1.0, 0.42, 0.85], to: [0.85, 1.03, -0.3] },
  { size: [0.8, 0.42, 0.8], to: [-0.95, 1.03, 0.55] },
  // layer 3
  { size: [1.3, 0.34, 0.8], to: [-0.35, 1.43, -0.35] },
  { size: [0.5, 0.5, 0.5], to: [0.75, 1.51, -0.3] },
  // layer 4
  { size: [0.7, 0.3, 0.6], to: [-0.5, 1.77, -0.4] },
]

/** Small deterministic PRNG so the loose cluster is the same on every load. */
export function seeded(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
