import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { MODULE_BLOCKS, seeded } from './modules-data'

const PORCELAIN = '#eae8e1'
const SIGNAL = '#c7ed55'
const SHADOW = '#010805'
const ASSEMBLE_SECONDS = 2.5
const HOLD_SECONDS = 0.35
const STAGGER = 0.06

const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
const lerp = THREE.MathUtils.lerp

type Prepared = {
  from: THREE.Vector3
  to: THREE.Vector3
  qFrom: THREE.Quaternion
  phase: number
}

function prepare(): Prepared[] {
  const rand = seeded(20261205)
  return MODULE_BLOCKS.map((b, i) => {
    const [tx, ty, tz] = b.to
    const from = new THREE.Vector3(
      tx * 1.7 + (rand() - 0.5) * 2.4,
      ty + 1.1 + rand() * 1.6,
      tz * 1.7 + (rand() - 0.5) * 1.8
    )
    const qFrom = new THREE.Quaternion().setFromEuler(
      new THREE.Euler((rand() - 0.5) * 1.6, (rand() - 0.5) * 2.2, (rand() - 0.5) * 1.4)
    )
    return { from, to: new THREE.Vector3(tx, ty, tz), qFrom, phase: i * 0.9 + rand() * 2 }
  })
}

function CameraRig() {
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height)
    // Pull back on narrow canvases so the whole stack stays in frame.
    const dist = aspect < 0.85 ? 1.4 : aspect < 1.15 ? 1.04 : 1
    // Tall canvases (desktop hero column) look lower so the stack sits higher.
    const lookAt = new THREE.Vector3(0, aspect < 0.85 ? 0.5 : 0.85, 0)
    camera.position.set(5.6 * dist, 4.3 * dist + lookAt.y, 6.6 * dist)
    camera.lookAt(lookAt)
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, size.width, size.height, invalidate])
  return null
}

function Modules({ reduced, onSettled }: { reduced: boolean; onSettled: () => void }) {
  const group = useRef<THREE.Group>(null)
  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const prepared = useMemo(prepare, [])
  const identity = useMemo(() => new THREE.Quaternion(), [])
  const startAt = useRef<number | null>(null)
  const settled = useRef(false)
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)

  useEffect(() => {
    if (reduced) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onScroll = () => {
      scroll.current = Math.min(1, Math.max(0, window.scrollY / window.innerHeight))
    }
    if (fine) window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reduced])

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    if (startAt.current === null) startAt.current = t
    const elapsed = reduced ? 1e3 : t - startAt.current - HOLD_SECONDS
    let done = true

    prepared.forEach((p, i) => {
      const m = meshes.current[i]
      if (!m) return
      const local = THREE.MathUtils.clamp((elapsed - i * STAGGER) / ASSEMBLE_SECONDS, 0, 1)
      const e = expoOut(local)
      if (local < 1) done = false
      // Loose drift fades out as the block locks into place.
      const loose = (1 - e) * (reduced ? 0 : 1)
      m.position.set(
        lerp(p.from.x, p.to.x, e) + Math.sin(t * 0.55 + p.phase) * 0.18 * loose,
        lerp(p.from.y, p.to.y, e) + Math.sin(t * 0.7 + p.phase * 1.3) * 0.14 * loose,
        lerp(p.from.z, p.to.z, e) + Math.cos(t * 0.5 + p.phase) * 0.16 * loose
      )
      m.quaternion.slerpQuaternions(p.qFrom, identity, e)
      if (!reduced && local >= 1) {
        // Idle: a barely there float, each block on its own phase.
        m.position.y = p.to.y + Math.sin(t * 0.6 + p.phase) * 0.008
      }
    })

    if (done && !settled.current) {
      settled.current = true
      onSettled()
    }

    if (reduced) return
    const targetY = -0.12 + pointer.current.x * 0.16 + scroll.current * 0.55
    const targetX = pointer.current.y * 0.06
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2.6, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 2.6, delta)
    g.position.y = Math.sin(t * 0.45) * 0.035
  })

  return (
    <group ref={group} rotation={[0, -0.12, 0]}>
      {MODULE_BLOCKS.map((b, i) => {
        const p = prepared[i]
        const start = reduced ? p.to : p.from
        return (
          <RoundedBox
            key={i}
            ref={(el: THREE.Mesh | null) => {
              meshes.current[i] = el
            }}
            args={b.size}
            radius={Math.min(0.07, Math.min(...b.size) * 0.22)}
            smoothness={4}
            position={[start.x, start.y, start.z]}
            quaternion={reduced ? identity : p.qFrom}
          >
            <meshPhysicalMaterial
              color={b.brand ? SIGNAL : PORCELAIN}
              roughness={b.brand ? 0.42 : 0.45}
              clearcoat={0.3}
              clearcoatRoughness={0.45}
              sheen={b.brand ? 0 : 0.15}
              sheenColor='#fff4e2'
              emissive={b.brand ? SIGNAL : '#000000'}
              emissiveIntensity={b.brand ? 0.06 : 0}
              envMapIntensity={0.95}
            />
          </RoundedBox>
        )
      })}
    </group>
  )
}

export type ModulesCanvasProps = {
  reduced: boolean
  active: boolean
  compact: boolean
  onReady?: () => void
}

/**
 * The hero 3D scene. Procedural lighting only (no HDR downloads), transparent
 * background, paused by the parent when the hero is off screen.
 */
export default function ModulesCanvas({ reduced, active, compact, onReady }: ModulesCanvasProps) {
  const [settled, setSettled] = useState(reduced)
  const frameloop = reduced ? 'demand' : active ? 'always' : 'never'

  return (
    <Canvas
      frameloop={frameloop}
      dpr={compact ? [1, 1.5] : [1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 26, near: 0.1, far: 60, position: [5.6, 4.3, 6.6] }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        // Production: skip shader log checks (Windows ANGLE prints harmless HLSL warnings).
        gl.debug.checkShaderErrors = false
        gl.toneMapping = THREE.NeutralToneMapping
        gl.toneMappingExposure = 1.05
        onReady?.()
      }}
      style={{ pointerEvents: 'none' }}
    >
      <CameraRig />
      <ambientLight intensity={0.18} color='#e8efe9' />
      <directionalLight position={[3.5, 7, 4]} intensity={1.5} color='#fff0da' />
      <directionalLight position={[-6, 2, -2]} intensity={0.35} color='#cfe3da' />
      <Environment resolution={128} frames={1}>
        <Lightformer form='rect' intensity={2.4} color='#fff6e8' position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        <Lightformer form='rect' intensity={1.1} color='#eef3ee' position={[-6, 1.5, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form='rect' intensity={0.7} color='#ffffff' position={[6, 1, -3]} rotation-y={-Math.PI / 2} scale={[4, 5, 1]} />
        <Lightformer form='rect' intensity={0.5} color='#d9ecb0' position={[1, 2, 7]} scale={[6, 2, 1]} />
      </Environment>
      <Modules reduced={reduced} onSettled={() => setSettled(true)} />
      <ContactShadows
        key={settled ? 'settled' : 'moving'}
        position={[0, -0.002, 0]}
        scale={9}
        far={3}
        blur={2.6}
        opacity={0.75}
        resolution={256}
        color={SHADOW}
        frames={settled ? 1 : Infinity}
      />
    </Canvas>
  )
}
