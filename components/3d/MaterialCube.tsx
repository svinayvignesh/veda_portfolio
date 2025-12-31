'use client'

import { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import * as THREE from 'three'

function Cube() {
  const meshRef = useRef<THREE.Mesh>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useFrame((state) => {
    if (prefersReducedMotion || !meshRef.current) return
    
    const time = state.clock.getElapsedTime()
    meshRef.current.rotation.x = time * 0.2
    meshRef.current.rotation.y = time * 0.3
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.2, 1.2, 1.2]} />
      <meshStandardMaterial
        color="#8B7355"
        metalness={0.7}
        roughness={0.25}
      />
    </mesh>
  )
}

function FallbackSVG() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full opacity-20 dark:opacity-10 text-accent"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="2" />
        <path
          d="M20 20 L35 35 M80 20 L65 35 M80 80 L65 65 M20 80 L35 65"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}

export function MaterialCube() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [hasWebGL, setHasWebGL] = useState(true)

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) {
        setHasWebGL(false)
      }
    } catch (e) {
      setHasWebGL(false)
    }
  }, [])

  if (prefersReducedMotion || !hasWebGL) {
    return <FallbackSVG />
  }

  return (
    <div className="w-full h-full min-h-[128px]">
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
        className="bg-transparent"
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[2, 2, 2]} fov={50} />
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <pointLight position={[-5, -5, -5]} intensity={0.5} />
          <Cube />
        </Suspense>
      </Canvas>
    </div>
  )
}
