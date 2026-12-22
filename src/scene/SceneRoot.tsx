import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import SkyAndLight from './environment/SkyAndLight'
import Terrain from './environment/Terrain'
import GoldenGateBridge from './landmarks/GoldenGateBridge'
import type { Setting } from '../config/locations'

function formatTime(t: number) {
  const h = Math.floor(t) % 24
  const m = Math.floor((t - Math.floor(t)) * 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

const panelStyle: React.CSSProperties = {
  position: 'absolute',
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
}

export default function SceneRoot() {
  // Temporary test controls. Later these come from the location and weather data.
  const [time, setTime] = useState(12)
  const [setting, setSetting] = useState<Setting>('bay')

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', position: 'relative' }}>
      <Canvas shadows camera={{ position: [7, 5, 8], fov: 35 }}>
        <SkyAndLight timeOfDay={time} />
        <Terrain setting={setting} />
        {setting === 'bay' && <GoldenGateBridge />}
        <OrbitControls
          target={[0, 0.8, 0]}
          enablePan={false}
          minDistance={6}
          maxDistance={16}
          maxPolarAngle={Math.PI / 2.2}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>

      {/* Terrain test switcher (temporary) */}
      <div style={{ ...panelStyle, top: 24 }}>
        <span>Terrain</span>
        <select
          value={setting}
          onChange={(e) => setSetting(e.target.value as Setting)}
          style={{ fontSize: 14, padding: '2px 6px' }}
        >
          <option value="bay">bay</option>
          <option value="river">river</option>
          <option value="coast">coast</option>
          <option value="plain">plain</option>
        </select>
      </div>

      {/* Time of day slider (temporary) */}
      <div style={{ ...panelStyle, bottom: 24 }}>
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