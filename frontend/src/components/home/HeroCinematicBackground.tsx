import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

function NebulaPlane() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * 0.02
      const mat = ref.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.35 + Math.sin(clock.getElapsedTime() * 0.5) * 0.08
    }
  })

  return (
    <mesh ref={ref} position={[0, 0, -8]} scale={[28, 16, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        transparent
        opacity={0.4}
        color="#4c1d95"
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

function FloatingOrbs() {
  const orbs = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        position: [
          (Math.sin(i * 1.2) * 6) as number,
          (Math.cos(i * 0.9) * 3) as number,
          -4 - i * 0.5,
        ] as [number, number, number],
        color: i % 2 === 0 ? '#7C3AED' : '#EC4899',
        scale: 0.4 + (i % 3) * 0.2,
      })),
    []
  )

  return (
    <>
      {orbs.map((o, i) => (
        <Float key={i} speed={1 + i * 0.2} floatIntensity={0.6} rotationIntensity={0.1}>
          <mesh position={o.position} scale={o.scale}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial color={o.color} transparent opacity={0.12} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#050507']} />
      <fog attach="fog" args={['#050507', 8, 28]} />
      <Stars radius={60} depth={50} count={4000} factor={2.5} saturation={0.15} fade speed={0.3} />
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={0.4} color="#A78BFA" />
      <pointLight position={[-8, -3, 2]} intensity={0.25} color="#EC4899" />
      <NebulaPlane />
      <FloatingOrbs />
    </>
  )
}

export function HeroCinematicBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Layered gradient mesh behind WebGL */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background: `
            radial-gradient(ellipse 100% 80% at 50% 0%, rgba(124, 58, 237, 0.22), transparent 55%),
            radial-gradient(ellipse 70% 50% at 85% 60%, rgba(236, 72, 153, 0.12), transparent 50%),
            radial-gradient(ellipse 60% 40% at 10% 80%, rgba(167, 139, 250, 0.1), transparent 45%),
            #050507
          `,
        }}
      />
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80')] bg-cover bg-center" />
      <Canvas
        className="absolute inset-0 !h-full"
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/40 via-transparent to-[#050507]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-transparent" />
    </div>
  )
}
