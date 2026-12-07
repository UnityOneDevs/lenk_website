// Generates the favicon set from the LENK "L" mark (the first two paths of public/logo.svg).
// Run: node scripts/make-icons.mjs   (uses sharp, which Next already installs)
import fs from 'node:fs'
import sharp from 'sharp'

// oklch -> hex (sRGB), so the icon matches the site tokens exactly
function oklchToHex(L, C, hDeg) {
  const h = (hDeg * Math.PI) / 180
  const a = C * Math.cos(h)
  const b = C * Math.sin(h)
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.291485548 * b
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  return (
    '#' +
    lin
      .map((c) => {
        const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
        return Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')
      })
      .join('')
  )
}

const INK = oklchToHex(0.19, 0.022, 170)
const SIGNAL = oklchToHex(0.89, 0.18, 122)

// The mark: a 7.03 x 24.17 bar and a corner triangle, bbox 18.88 x 24.17
function mark(size, { radius, pad }) {
  const S = 64
  const markH = S * (1 - 2 * pad)
  const k = markH / 24.17
  const w = 18.88 * k
  const ox = (S - w) / 2
  const oy = (S - markH) / 2
  const P = (x, y) => `${(ox + x * k).toFixed(2)},${(oy + y * k).toFixed(2)}`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${S} ${S}">
  <rect width="${S}" height="${S}" rx="${radius}" fill="${INK}"/>
  <path d="M${P(0, 0)} L${P(7.03, 0)} L${P(7.03, 24.17)} L${P(0, 24.17)} Z" fill="${SIGNAL}"/>
  <path d="M${P(18.88, 15.6)} L${P(18.88, 24.17)} L${P(10.31, 24.17)} Z" fill="${SIGNAL}"/>
</svg>`
}

const out = (p) => new URL(`../public/${p}`, import.meta.url)

// Browser tab icon: rounded square, mark fills most of it so it reads at 16px
fs.writeFileSync(out('favicon.svg'), mark(64, { radius: 14, pad: 0.17 }))

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer()

// ICO with 16, 32 and 48 px PNG frames
const sizes = [16, 32, 48]
const frames = await Promise.all(sizes.map((s) => png(mark(s, { radius: 14, pad: s <= 16 ? 0.14 : 0.17 }), s)))
const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = 6 + 16 * sizes.length
const dir = sizes.map((s, i) => {
  const e = Buffer.alloc(16)
  e.writeUInt8(s, 0)
  e.writeUInt8(s, 1)
  e.writeUInt16LE(1, 4)
  e.writeUInt16LE(32, 6)
  e.writeUInt32LE(frames[i].length, 8)
  e.writeUInt32LE(offset, 12)
  offset += frames[i].length
  return e
})
fs.writeFileSync(out('favicon.ico'), Buffer.concat([header, ...dir, ...frames]))

// Home-screen icons: full-bleed square (the OS applies its own rounding/mask), more padding
fs.writeFileSync(out('apple-touch-icon.png'), await png(mark(180, { radius: 0, pad: 0.24 }), 180))
fs.writeFileSync(out('icon-192.png'), await png(mark(192, { radius: 0, pad: 0.24 }), 192))
fs.writeFileSync(out('icon-512.png'), await png(mark(512, { radius: 0, pad: 0.24 }), 512))

fs.writeFileSync(
  out('site.webmanifest'),
  JSON.stringify(
    {
      name: 'LENK',
      short_name: 'LENK',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
      ],
      theme_color: INK,
      background_color: INK,
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
)

console.log({ INK, SIGNAL })
