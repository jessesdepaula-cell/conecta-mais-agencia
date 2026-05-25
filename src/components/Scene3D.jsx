import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  Environment,
  MeshDistortMaterial,
  Sparkles,
  PerspectiveCamera,
  Torus,
  ContactShadows,
} from '@react-three/drei'
import * as THREE from 'three'

function ChainLink({ position, rotation, color = '#2DD4BF', distort = 0.35 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.x = rotation[0] + Math.sin(t * 0.4) * 0.15
    ref.current.rotation.y = rotation[1] + t * 0.18
    ref.current.position.y = position[1] + Math.sin(t * 0.7) * 0.12
  })
  return (
    <group ref={ref} position={position} rotation={rotation}>
      <Torus args={[1, 0.32, 64, 128]}>
        <MeshDistortMaterial
          color={color}
          speed={1.4}
          distort={distort}
          metalness={0.55}
          roughness={0.15}
          envMapIntensity={1.1}
        />
      </Torus>
    </group>
  )
}

function FloatingPlus({ position = [0, 0, 0] }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.z = state.clock.elapsedTime * 0.35
  })
  const mat = (
    <meshStandardMaterial
      color="#5eead4"
      emissive="#2DD4BF"
      emissiveIntensity={0.6}
      metalness={0.7}
      roughness={0.2}
    />
  )
  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[1.4, 0.32, 0.32]} />
        {mat}
      </mesh>
      <mesh>
        <boxGeometry args={[0.32, 1.4, 0.32]} />
        {mat}
      </mesh>
    </group>
  )
}

function OrbitParticles({ count = 60 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 1.4
      const a = Math.random() * Math.PI * 2
      const y = (Math.random() - 0.5) * 2.2
      arr[i * 3] = Math.cos(a) * r
      arr[i * 3 + 1] = y
      arr[i * 3 + 2] = Math.sin(a) * r
    }
    return arr
  }, [count])
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.08
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#5eead4"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  )
}

function SceneContent() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={45} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 4]} intensity={1.6} color="#5eead4" />
      <directionalLight position={[-5, -2, -3]} intensity={0.7} color="#8b5cf6" />
      <Environment preset="city" />

      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.1}>
        <ChainLink position={[-0.95, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} color="#ffffff" distort={0.18} />
      </Float>
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1.2}>
        <ChainLink position={[0.6, -0.15, 0.2]} rotation={[Math.PI / 2, Math.PI / 2.4, 0]} color="#2DD4BF" distort={0.32} />
      </Float>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={1.6}>
        <FloatingPlus position={[2.1, 0.9, -0.4]} />
      </Float>

      <Sparkles count={50} scale={[7, 5, 5]} size={2.4} speed={0.4} color="#5eead4" opacity={0.7} />
      <OrbitParticles count={70} />

      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.45}
        scale={10}
        blur={2.6}
        far={4}
        color="#2DD4BF"
      />
    </>
  )
}

export default function Scene3D({ className = '' }) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  )
}
