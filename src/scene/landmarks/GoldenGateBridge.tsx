import { useMemo } from 'react'
import * as THREE from 'three'

const ORANGE = '#c8442d' // "International Orange"
const DECK_Y = 0.62
const TOWER_X = 1.3
const TOWER_TOP = 2.4
const END_X = 3.3
const CABLE_Z = 0.2

// Height of the main cable at a given x position (symmetric left/right)
function cableY(x: number) {
  const ax = Math.abs(x)
  if (ax <= TOWER_X) {
    // Main span: a parabola that dips low in the middle
    const t = ax / TOWER_X
    const low = DECK_Y + 0.12
    return low + (TOWER_TOP - low) * t * t
  }
  // Side span: slopes from tower top down to the deck, with a slight sag
  const t = (ax - TOWER_X) / (END_X - TOWER_X)
  const end = DECK_Y + 0.05
  return TOWER_TOP + (end - TOWER_TOP) * t - 0.3 * t * (1 - t)
}

function Tower({ x }: { x: number }) {
  const legHeight = TOWER_TOP + 0.25
  const legCenterY = (TOWER_TOP - 0.25) / 2
  const crossbeams = [0.95, 1.5, 2.05, TOWER_TOP - 0.05]

  return (
    <group position={[x, 0, 0]}>
      {[-CABLE_Z, CABLE_Z].map((z) => (
        <mesh key={z} position={[0, legCenterY, z]} castShadow>
          <boxGeometry args={[0.09, legHeight, 0.09]} />
          <meshStandardMaterial color={ORANGE} roughness={0.5} metalness={0.2} />
        </mesh>
      ))}
      {crossbeams.map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <boxGeometry args={[0.07, 0.07, CABLE_Z * 2 + 0.09]} />
          <meshStandardMaterial color={ORANGE} roughness={0.5} metalness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

export default function GoldenGateBridge() {
  // Two main cables, one on each side of the deck
  const cableGeometry = useMemo(() => {
    const points: THREE.Vector3[] = []
    const steps = 120
    for (let i = 0; i <= steps; i++) {
      const x = -END_X + (2 * END_X * i) / steps
      points.push(new THREE.Vector3(x, cableY(x), 0))
    }
    const curve = new THREE.CatmullRomCurve3(points)
    return new THREE.TubeGeometry(curve, 240, 0.018, 6, false)
  }, [])

  // Thin vertical suspender lines from each cable down to the deck
  const suspenderGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = []
    for (let x = -END_X + 0.15; x < END_X - 0.1; x += 0.15) {
      if (Math.abs(Math.abs(x) - TOWER_X) < 0.1) continue // skip the towers
      for (const z of [-CABLE_Z, CABLE_Z]) {
        pts.push(new THREE.Vector3(x, DECK_Y, z))
        pts.push(new THREE.Vector3(x, cableY(x), z))
      }
    }
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])

  return (
    <group>
      {/* Deck and road */}
      <mesh position={[0, DECK_Y, 0]} castShadow receiveShadow>
        <boxGeometry args={[END_X * 2, 0.06, 0.3]} />
        <meshStandardMaterial color={ORANGE} roughness={0.6} />
      </mesh>
      <mesh position={[0, DECK_Y + 0.035, 0]}>
        <boxGeometry args={[END_X * 2, 0.012, 0.24]} />
        <meshStandardMaterial color="#2b2b2b" roughness={0.9} />
      </mesh>

      {/* Concrete anchorages where the deck meets the land */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 3.2, 0.51, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 0.22, 0.44]} />
          <meshStandardMaterial color="#b9b2a6" roughness={0.9} />
        </mesh>
      ))}

      {/* Towers */}
      <Tower x={-TOWER_X} />
      <Tower x={TOWER_X} />

      {/* Main cables */}
      {[-CABLE_Z, CABLE_Z].map((z) => (
        <mesh key={z} geometry={cableGeometry} position={[0, 0, z]} castShadow>
          <meshStandardMaterial color={ORANGE} roughness={0.5} metalness={0.3} />
        </mesh>
      ))}

      {/* Suspenders */}
      <lineSegments geometry={suspenderGeometry}>
        <lineBasicMaterial color="#e07a5f" />
      </lineSegments>
    </group>
  )
}