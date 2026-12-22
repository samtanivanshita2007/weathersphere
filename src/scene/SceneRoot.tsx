import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import SkyAndLight from './environment/SkyAndLight'

// The miniature world: a water disc with an island on top.
function Diorama() {
  return (
    <group>
      {/* Water: top surface sits at y = 0 */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <cylinderGeometry args={[4, 4, 0.5, 64]} />
        <meshStandardMaterial color="#2f7fc1" roughness={0.25} metalness={0.1} />
      </mesh>

      {/* Island: slightly wider at the bottom so it slopes into the water */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.2, 2.5, 0.7, 64]} />
        <meshStandardMaterial color="#6aa84f" roughness={0.9} />
      </mesh>
    </group>
  )
}

function formatTime(t: number) {
  const h = Math.floor(t) % 24
  const m = Math.floor((t - Math.floor(t)) * 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export default function SceneRoot() {
  // Temporary test control. Later this comes from real weather data.
  const [time, setTime] = useState(12)

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', position: 'relative' }}>
      <Canvas shadows camera={{ position: [7, 5, 8], fov: 35 }}>
        <SkyAndLight timeOfDay={time} />
        <Diorama />
        <OrbitControls
          target={[0, 0.3, 0]}
          enablePan={false}
          minDistance={6}
          maxDistance={16}
          maxPolarAngle={Math.PI / 2.2}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>

      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          color: '#fff',
          fontFamily: 'system-ui, sans-serif',
          fontSize: 14,
          background: 'rgba(0,0,0,0.45)',
          padding: '8px 16px',
          borderRadius: 999,
        }}
      >
        <span style={{ width: 44 }}>{formatTime(time)}</span>
        <input
          type="range"
          min={0}
          max={24}
          step={0.1}
          value={time}
          onChange={(e) => setTime(parseFloat(e.target.value))}
          style={{ width: 240 }}
        />
      </div>
    </div>
  )
}