'use client'

import { useRef, useEffect } from 'react'

interface MagneticOptions {
  strength?: number
  radius?: number
}

export function useMagnetic(options: MagneticOptions = {}) {
  const { strength = 0.3, radius = 150 } = options
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      const distance = Math.sqrt(x * x + y * y)

      if (distance < radius) {
        const force = (radius - distance) / radius
        const moveX = x * force * strength
        const moveY = y * force * strength

        element.style.transform = `translate(${moveX}px, ${moveY}px)`
      }
    }

    const handleMouseLeave = () => {
      element.style.transform = 'translate(0, 0)'
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [strength, radius])

  return ref
}

