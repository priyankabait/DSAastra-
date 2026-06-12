import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import type { Mesh } from 'three'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Planet } from '@/types'
import { getCatalogPlanets, moduleSlugForTopic } from '@/data/galaxyPlanets'
import { Button } from '@/components/ui/Button'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { IconPlanet, IconLock } from '@/components/icons/DsastraIcons'

function PlanetMesh({
  planet,
  selected,
  onSelect,
}: {
  planet: Planet
  selected: boolean
  onSelect: () => void
}) {
  const ref = useRef<Mesh>(null)
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.15
    }
  })

  const color = planet.unlocked ? planet.color : '#3a3548'
  const emissive = planet.completed ? planet.color : planet.unlocked ? '#4a3580' : '#1a1820'

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={[planet.position.x, planet.position.y, planet.position.z]}>
        <Sphere
          ref={ref}
          args={[planet.size * 0.4, 32, 32]}
          onClick={onSelect}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto'
          }}
        >
          <MeshDistortMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={selected ? 0.8 : planet.completed ? 0.5 : 0.2}
            distort={0.25}
            speed={2}
            roughness={0.4}
          />
        </Sphere>
        {planet.completed && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.size * 0.55, planet.size * 0.6, 32]} />
            <meshBasicMaterial color="#EC4899" transparent opacity={0.6} />
          </mesh>
        )}
      </group>
    </Float>
  )
}

function GalaxyScene({
  planets,
  selectedSlug,
  onSelect,
}: {
  planets: Planet[]
  selectedSlug: string | null
  onSelect: (p: Planet) => void
}) {
  return (
    <>
      <color attach="background" args={['#050507']} />
      <Stars radius={80} depth={40} count={3000} factor={3} saturation={0.2} fade speed={0.5} />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#A78BFA" />
      <pointLight position={[-10, -5, -10]} intensity={0.5} color="#EC4899" />
      {planets.map((p) => (
        <PlanetMesh
          key={p.topic_slug}
          planet={p}
          selected={selectedSlug === p.topic_slug}
          onSelect={() => onSelect(p)}
        />
      ))}
    </>
  )
}

export function GalaxyPage() {
  const [selected, setSelected] = useState<Planet | null>(null)

  const { data, isLoading } = useQuery({
    queryKey: ['galaxy'],
    queryFn: () => api<{ planets: Planet[] }>('/galaxy'),
  })

  const planets = data?.planets?.length ? data.planets : getCatalogPlanets()

  return (
    <div className="relative h-[calc(100vh-8rem)]">
      <div className="absolute top-6 left-6 z-10">
        <h1 className="text-3xl font-display font-semibold text-gradient mb-1">Knowledge Galaxy</h1>
        <p className="text-[#8B879B] text-sm">Navigate the cosmos of DSA concepts</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-full text-[#8B879B]">Loading galaxy...</div>
      ) : (
        <Canvas camera={{ position: [0, 2, 12], fov: 55 }}>
          <Suspense fallback={null}>
            <GalaxyScene
              planets={planets}
              selectedSlug={selected?.topic_slug ?? null}
              onSelect={setSelected}
            />
          </Suspense>
        </Canvas>
      )}

      {selected && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass rounded-2xl p-6 min-w-[320px] border border-white/[0.08]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <IconPlanet size={20} />
                {selected.name}
              </h3>
              {!selected.unlocked && (
                <p className="text-[#8B879B] text-sm mt-1 flex items-center gap-1.5">
                  <IconLock size={14} />
                  Complete previous topics to unlock
                </p>
              )}
              {selected.unlocked && (
                <div className="mt-3 w-48">
                  <MasteryBar value={selected.mastery} />
                </div>
              )}
            </div>
            {selected.unlocked && (
              <Link
                to={`/learn/${moduleSlugForTopic(selected.topic_slug)}/${selected.topic_slug}`}
              >
                <Button size="sm">Continue</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
