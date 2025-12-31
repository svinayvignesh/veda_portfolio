'use client'

import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface TimelineItem {
  period: string
  degree: string
  institution: string
  description: string
}

interface TimelineProps {
  items: TimelineItem[]
}

export function Timeline({ items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return

    const items = containerRef.current.querySelectorAll('.timeline-item')
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [prefersReducedMotion])

  return (
    <div ref={containerRef} className="space-y-12">
      {items.map((item, index) => (
        <div key={index} className="timeline-item border-l border-accent/20 pl-8 relative">
          <div className="absolute w-2 h-2 rounded-full bg-accent -left-[4.5px] top-2" />
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3">
              <p className="text-small text-fg/60 dark:text-fg-inverted/60 mb-1">{item.period}</p>
              <h3 className="text-h3 font-serif font-bold mb-1 text-fg dark:text-fg-inverted leading-tight">{item.degree}</h3>
              <p className="text-body text-fg/80 dark:text-fg-inverted/80">{item.institution}</p>
            </div>
            <div className="md:w-2/3">
              <p className="text-body text-fg/70 dark:text-fg-inverted/70 leading-relaxed italic">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

