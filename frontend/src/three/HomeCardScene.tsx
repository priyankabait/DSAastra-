import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import type { Mesh } from 'three'

export function HomeCardScene({ variant }: { variant: number }) {
  const ref = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.3
  })

  const colors = ['#7C3AED', '#EC4899', '#A78BFA']
  const shapes = [
    { scale: [1.2, 0.3, 0.8] as [number, number, number], distort: 0.1 },
    { scale: [0.3, 1, 0.3] as [number, number, number], distort: 0.3 },
    { scale: [0.8, 0.8, 0.8] as [number, number, number], distort: 0.4 },
  ]
  const cfg = shapes[variant] ?? shapes[0]

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
      <mesh ref={ref} scale={cfg.scale}>
        <boxGeometry args={[1, 1, 1]} />
        <MeshDistortMaterial
          color={colors[variant]}
          emissive={colors[variant]}
          emissiveIntensity={0.3}
          distort={cfg.distort}
          speed={2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  )
}
