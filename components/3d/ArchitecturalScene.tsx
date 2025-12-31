'use client'

import { Suspense, useRef, useState, useEffect, MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Float, ContactShadows, MeshReflectorMaterial } from '@react-three/drei'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import * as THREE from 'three'

function HouseModel({
  pointer,
  scrollProgress,
}: {
  pointer: MutableRefObject<{ x: number; y: number }>
  scrollProgress: MutableRefObject<number>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useFrame((state) => {
    if (prefersReducedMotion || !groupRef.current) return

    const time = state.clock.getElapsedTime()
    const hoverX = pointer.current.x
    const hoverY = pointer.current.y
    const scroll = scrollProgress.current

    // More dynamic movement
    groupRef.current.rotation.y = Math.sin(time * 0.1) * 0.05 + hoverX * 0.15
    groupRef.current.rotation.x = hoverY * 0.05
    groupRef.current.position.y = Math.sin(time * 0.3) * 0.05 - scroll * 0.4
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.5}>
      {/* Structural Walls */}
      <mesh position={[-2.5, 1.2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial color="#FAF9F6" opacity={0.5} transparent side={THREE.DoubleSide} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.2, -2.5]}>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial color="#FAF9F6" opacity={0.4} transparent side={THREE.DoubleSide} roughness={0.1} />
      </mesh>
      
      {/* Floor with Reflection */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#2C2C2C" opacity={0.1} transparent />
      </mesh>

      {/* Abstract Furniture: Lounge Chair Shape */}
      <group position={[1, 0.4, -0.5]} rotation={[0, -Math.PI / 4, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 0.2, 1]} />
          <meshStandardMaterial color="#8B7355" opacity={0.8} transparent />
        </mesh>
        <mesh position={[-0.5, 0.4, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.2, 0.8, 1]} />
          <meshStandardMaterial color="#8B7355" opacity={0.8} transparent />
        </mesh>
      </group>

      {/* Abstract Furniture: Low Table */}
      <mesh position={[-0.5, 0.2, 0.5]}>
        <boxGeometry args={[0.8, 0.4, 0.8]} />
        <meshStandardMaterial color="#A68B6F" opacity={0.6} transparent metalness={0.5} roughness={0.2} />
      </mesh>

      {/* Floating Art/Material Panels */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-1.5, 2.5, -1]} rotation={[0, 0.2, 0]}>
          <planeGeometry args={[1.5, 2]} />
          <meshStandardMaterial color="#A68B6F" opacity={0.5} transparent />
        </mesh>
      </Float>

      {/* Lighting Fixture - Abstract Arc */}
      <group position={[0, 3.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.02, 16, 100, Math.PI]} />
          <meshBasicMaterial color="#8B7355" transparent opacity={0.5} />
        </mesh>
        <mesh position={[1.5, 0, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#FAF9F6" />
          <pointLight intensity={1.5} distance={10} color="#FAF9F6" />
        </mesh>
      </group>

      <ContactShadows opacity={0.4} scale={10} blur={2} far={4.5} />
    </group>
  )
}

function FallbackSVG() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-64 h-64 opacity-10 text-accent" fill="currentColor">
        <path d="M20,180 L180,180 L180,80 L100,20 L20,80 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
        <line x1="20" y1="80" x2="180" y2="80" stroke="currentColor" strokeWidth="1"/>
        <rect x="60" y="110" width="30" height="40" stroke="currentColor" strokeWidth="1" fill="none"/>
        <rect x="110" y="100" width="40" height="30" stroke="currentColor" strokeWidth="1" fill="none"/>
      </svg>
    </div>
  )
}

export function ArchitecturalScene() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [hasWebGL, setHasWebGL] = useState(true)
  const pointer = useRef({ x: 0, y: 0 })
  const scrollProgress = useRef(0)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) setHasWebGL(false)
    } catch (e) {
      setHasWebGL(false)
    }
  }, [])

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      scrollProgress.current = window.scrollY / window.innerHeight
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (prefersReducedMotion || !hasWebGL) return <FallbackSVG />

  return (
    <div className="w-full h-screen fixed inset-0 z-0 pointer-events-none">
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={45} />
          <ambientLight intensity={0.8} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2.5} />
          <pointLight position={[-10, -10, -10]} color="#8B7355" intensity={1.5} />
          <HouseModel pointer={pointer} scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  )
}
