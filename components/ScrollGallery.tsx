'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollGalleryProps {
  images: string[]
  projectTitle: string
}

export function ScrollGallery({ images, projectTitle }: ScrollGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleLimit, setVisibleLimit] = useState(5) // Staged loading: 5 -> 10 -> rest
  const imageRefs = useRef<(HTMLDivElement | null)[]>([])

  // Staged loading logic: 5 then 5 then rest based on scroll progress
  useEffect(() => {
    const handleScroll = () => {
      if (visibleLimit >= images.length) return

      const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)
      
      if (scrollPercent > 0.4 && visibleLimit === 5) {
        setVisibleLimit(Math.min(10, images.length))
      } else if (scrollPercent > 0.7 && visibleLimit === 10) {
        setVisibleLimit(images.length)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [visibleLimit, images.length])

  const scrollToNext = () => {
    if (currentIndex < images.length - 1) {
      const nextIdx = Math.min(currentIndex + 1, images.length - 1)
      // Ensure the target image is loaded if it's beyond current limit
      if (nextIdx >= visibleLimit) {
        setVisibleLimit(Math.min(nextIdx + 5, images.length))
      }
      
      setTimeout(() => {
        const nextImage = imageRefs.current[nextIdx]
        if (nextImage) {
          nextImage.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }, 50)
    }
  }

  const scrollToPrevious = () => {
    if (currentIndex > 0) {
      const prevImage = imageRefs.current[currentIndex - 1]
      if (prevImage) {
        prevImage.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return

    const imageElements = imageRefs.current.filter(Boolean)
    
    const updateCurrentIndex = () => {
      const viewportCenter = window.innerHeight / 2
      imageElements.forEach((img, index) => {
        if (!img) return
        const rect = img.getBoundingClientRect()
        const imgCenter = rect.top + rect.height / 2
        if (Math.abs(imgCenter - viewportCenter) < window.innerHeight * 0.4) {
          setCurrentIndex(index)
        }
      })
    }

    // Dramatic reveal animation
    imageElements.forEach((img) => {
      if (!img) return
      gsap.fromTo(img, 
        { opacity: 0, scale: 0.9, y: 100 },
        {
          opacity: 1, scale: 1, y: 0,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 95%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    window.addEventListener('scroll', updateCurrentIndex)
    return () => {
      window.removeEventListener('scroll', updateCurrentIndex)
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [prefersReducedMotion, visibleLimit])

  return (
    <div ref={containerRef} className="relative bg-bg dark:bg-bg-dark">
      {/* Progress Indicator - Premium Style */}
      <div className="fixed right-12 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => imageRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className={cn(
              "group relative flex items-center justify-end",
              index === currentIndex ? "w-12" : "w-4"
            )}
          >
            <span className={cn(
              "absolute right-full mr-4 text-[10px] tracking-widest uppercase transition-opacity duration-300",
              index === currentIndex ? "opacity-40" : "opacity-0 group-hover:opacity-20"
            )}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className={cn(
              "h-[1px] w-full transition-all duration-500",
              index === currentIndex ? "bg-accent" : "bg-fg/10 dark:bg-fg-inverted/10 group-hover:bg-fg/30"
            )} />
          </button>
        ))}
      </div>

      {/* Nav Controls - Floating Bubble Style */}
      <div className="fixed bottom-12 right-12 z-50 flex flex-col gap-4">
        <button
          onClick={scrollToPrevious}
          disabled={currentIndex === 0}
          className="w-12 h-12 flex items-center justify-center bg-bg/80 dark:bg-bg-dark/80 backdrop-blur-md border border-fg/5 rounded-full shadow-2xl disabled:opacity-0 transition-all hover:scale-110 active:scale-90"
        >
          <span className="text-lg">↑</span>
        </button>
        <button
          onClick={scrollToNext}
          disabled={currentIndex === images.length - 1}
          className="w-12 h-12 flex items-center justify-center bg-fg dark:bg-fg-inverted text-bg dark:text-bg-dark rounded-full shadow-2xl disabled:opacity-0 transition-all hover:scale-110 active:scale-90"
        >
          <span className="text-lg">↓</span>
        </button>
      </div>

      {/* Image Gallery */}
      <div className="space-y-40 py-32">
        {images.slice(0, visibleLimit).map((image, index) => (
          <div
            key={index}
            ref={(el) => { imageRefs.current[index] = el }}
            className="gallery-image relative w-full min-h-[60vh] flex items-center justify-center"
          >
            <div className="relative w-full max-w-6xl mx-auto px-6">
              {/* Premium Image Frame */}
              <div className="relative group overflow-hidden bg-fg/[0.02] dark:bg-fg-inverted/[0.02]">
                <Image
                  src={image}
                  alt={`${projectTitle} - Sequential Frame ${index + 1}`}
                  width={1600}
                  height={1000}
                  className="w-full h-auto transition-transform duration-1000 group-hover:scale-[1.03]"
                  priority={index < 2}
                  sizes="(max-width: 1200px) 100vw, 1400px"
                />
                {/* Subtle Overlay Shadow for depth */}
                <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.05)] pointer-events-none" />
              </div>
              
              {/* Image Meta */}
              <div className="mt-8 flex justify-between items-start opacity-40">
                <span className="text-meta">Frame {String(index + 1).padStart(2, '0')}</span>
                <span className="text-meta">{projectTitle}</span>
              </div>
            </div>
          </div>
        ))}
        
        {visibleLimit < images.length && (
          <div className="h-[40vh] flex flex-col items-center justify-center gap-6">
            <div className="w-px h-24 bg-gradient-to-b from-accent/40 to-transparent" />
            <span className="text-meta animate-pulse">Expanding Narrative</span>
          </div>
        )}
      </div>
    </div>
  )
}
