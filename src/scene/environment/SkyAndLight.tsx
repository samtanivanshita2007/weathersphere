import { useMemo } from 'react'
import * as THREE from 'three'

interface Props {
  timeOfDay: number // 0 to 24 (hours). 12 = noon, 0 = midnight
}

const NIGHT = new THREE.Color('#070a1c')
const TWILIGHT = new THREE.Color('#f2905c')
const DAY = new THREE.Color('#79c3f0')
const SUN_LOW = new THREE.Color('#ff9a52')
const SUN_HIGH = new THREE.Color('#fff4e0')
const WHITE = new THREE.Color('#ffffff')

// Everything about sky and lighting comes from one number: the time of day.
// Later, the weather system will feed this number in.
export default function SkyAndLight({ timeOfDay }: Props) {
  const look = useMemo(() => {
    // Sun travels in an arc: rises at 6:00, peaks at 12:00, sets at 18:00
    const angle = ((timeOfDay - 6) / 12) * Math.PI
    const elevation = Math.sin(angle) // 1 = overhead, 0 = horizon, -1 = below ground
    const up = Math.max(elevation, 0)

    const sunPos: [number, number, number] = [
      Math.cos(angle) * 10,
      Math.sin(angle) * 10,
      4,
    ]

    // Sky: orange at the horizon, blue when the sun is high, dark when it's below
    const sky = new THREE.Color()
    if (elevation > 0) {
      sky.copy(TWILIGHT).lerp(DAY, Math.min(elevation * 2.5, 1))
    } else {
      sky.copy(TWILIGHT).lerp(NIGHT, Math.min(-elevation * 4, 1))
    }

    const sunColor = SUN_LOW.clone().lerp(SUN_HIGH, Math.min(elevation * 3, 1))
    const ambientColor = sky.clone().lerp(WHITE, 0.5)

    return {
      elevation,
      sunPos,
      sky,
      sunColor,
      ambientColor,
      sunIntensity: Math.sqrt(up) * 1.8,
      ambientIntensity: 0.25 + 0.35 * up,
    }
  }, [timeOfDay])

  return (
    <>
      <color attach="background" args={[look.sky]} />

      <ambientLight color={look.ambientColor} intensity={look.ambientIntensity} />

      <directionalLight
        position={look.sunPos}
        color={look.sunColor}
        intensity={look.sunIntensity}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />

      {/* A visible sun */}
      {look.elevation > -0.1 && (
        <mesh position={[look.sunPos[0] * 1.3, look.sunPos[1] * 1.3, look.sunPos[2] * 1.3]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshBasicMaterial color="#fff1b8" toneMapped={false} />
        </mesh>
      )}
    </>
  )
}