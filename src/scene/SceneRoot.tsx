import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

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

export default function SceneRoot() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas shadows camera={{ position: [7, 5, 8], fov: 35 }}>
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.8}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
        />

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
    </div>
  )
}