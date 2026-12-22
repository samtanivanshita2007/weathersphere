import { useMemo } from 'react'
import * as THREE from 'three'
import type { Setting } from '../../config/locations'

const WATER_R = 4
const LAND_COLOR = '#6aa84f'
const LAND_TOP = 0.4
const LAND_BOTTOM = -0.3

// A slice of the round base: all the land past a straight edge at x = chordX.
// Rotating it lets us place land on the left, right, front or back.
function LandSegment({ chordX, rotationY = 0 }: { chordX: number; rotationY?: number }) {
  const geometry = useMemo(() => {
    const radius = WATER_R - 0.02
    const a = Math.acos(chordX / radius)
    const shape = new THREE.Shape()
    shape.absarc(0, 0, radius, -a, a, false)
    shape.closePath()
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: LAND_TOP - LAND_BOTTOM,
      bevelEnabled: false,
      curveSegments: 48,
    })
    geo.rotateX(-Math.PI / 2) // extrude upward instead of toward the camera
    return geo
  }, [chordX])

  return (
    <mesh
      geometry={geometry}
      position={[0, LAND_BOTTOM, 0]}
      rotation={[0, rotationY, 0]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={LAND_COLOR} roughness={0.9} />
    </mesh>
  )
}

export default function Terrain({ setting }: { setting: Setting }) {
  return (
    <group>
      {/* Water: top surface sits at y = 0 */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <cylinderGeometry args={[WATER_R, WATER_R, 0.5, 64]} />
        <meshStandardMaterial color="#2f7fc1" roughness={0.25} metalness={0.1} />
      </mesh>

      {/* Bay: headlands on the left and right, water channel between */}
      {setting === 'bay' && (
        <>
          <LandSegment chordX={2.2} />
          <LandSegment chordX={2.2} rotationY={Math.PI} />
        </>
      )}

      {/* River: narrow channel with a bank on each side */}
      {setting === 'river' && (
        <>
          <LandSegment chordX={0.9} rotationY={Math.PI / 2} />
          <LandSegment chordX={0.9} rotationY={-Math.PI / 2} />
        </>
      )}

      {/* Coast: land on one side, open water on the other */}
      {setting === 'coast' && <LandSegment chordX={-0.6} />}

      {/* Plain: a round island in the middle */}
      {setting === 'plain' && (
        <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.2, 2.5, 0.7, 64]} />
          <meshStandardMaterial color={LAND_COLOR} roughness={0.9} />
        </mesh>
      )}
    </group>
  )
}