'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { getProjectImagePath } from '@/lib/imagePaths'
import { projects } from '@/lib/content'
import { cn } from '@/lib/utils'

export function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const categories = projects.categories
  const [isDragging, setIsDragging] = useState(false)
  
  const getFirstProjectImage = (category: typeof categories[0]) => {
    const firstProject = category.projects[0]
    if (!firstProject || !firstProject.images.length) return null
    return getProjectImagePath(category.title, firstProject.title, firstProject.images[0])
  }

  const next = () => setActiveIndex((prev) => (prev + 1) % categories.length)
  const prev = () => setActiveIndex((prev) => (prev - 1 + categories.length) % categories.length)

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="relative w-full overflow-visible py-20">
      <div className="flex flex-col items-center justify-center min-h-[500px] perspective-2000">
        <div className="relative flex items-center justify-center w-full h-[450px]">
          <AnimatePresence initial={false} mode="popLayout">
            {categories.map((category, index) => {
              const distance = index - activeIndex
              const absDistance = Math.abs(distance)
              const isActive = index === activeIndex
              
              // Coverflow logic: show active + 2 on each side
              if (absDistance > 2) return null

              const firstImage = getFirstProjectImage(category)

              return (
                <motion.div
                  key={category.slug}
                  initial={{ opacity: 0, scale: 0.5, x: distance > 0 ? 800 : -800 }}
                  animate={{
                    opacity: 1 - absDistance * 0.25,
                    scale: 1 - absDistance * 0.15,
                    x: distance * (window.innerWidth < 768 ? 160 : 300),
                    rotateY: distance * -45,
                    z: -absDistance * 200,
                    zIndex: categories.length - absDistance,
                  }}
                  exit={{ opacity: 0, scale: 0.5, x: distance > 0 ? 800 : -800 }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 200, 
                    damping: 30,
                    mass: 1
                  }}
                  className={cn(
                    "absolute w-[260px] md:w-[450px] aspect-[4/5] cursor-pointer preserve-3d",
                    isActive ? "cursor-default" : "hover:brightness-110"
                  )}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="relative w-full h-full group">
                    <Link 
                      href={`/portfolio/${category.slug}`} 
                      className={cn(
                        "block w-full h-full relative transition-all duration-500",
                        isActive ? "shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]" : "shadow-xl pointer-events-none"
                      )}
                    >
                      <div className="relative w-full h-full overflow-hidden bg-bg dark:bg-bg-dark border border-white/5">
                        {firstImage ? (
                          <Image
                            src={firstImage}
                            alt={category.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 260px, 450px"
                            priority={isActive}
                          />
                        ) : (
                          <div className="w-full h-full bg-accent/10 flex items-center justify-center italic opacity-40">
                            Narrative Pending
                          </div>
                        )}
                        
                        {/* Apple-style reflection below card */}
                        <div className="absolute top-full left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent dark:from-white/5 opacity-40 blur-sm -scale-y-100 pointer-events-none translate-y-4" />
                        
                        <div className={cn(
                          "absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-transparent to-transparent transition-opacity duration-500",
                          isActive ? "opacity-60" : "opacity-80"
                        )} />
                        
                        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                          <span className="text-[10px] uppercase tracking-[0.4em] text-white/50 mb-2 block">Category</span>
                          <h2 className="text-h2 font-serif font-bold text-white mb-2 leading-none">
                            {category.title}
                          </h2>
                          <p className="text-small text-white/60 tracking-widest uppercase">
                            {category.projects.length} Works
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic Carousel Footer */}
        <div className="mt-32 flex flex-col items-center gap-8">
          <div className="flex items-center gap-16">
            <button 
              onClick={prev}
              className="group text-fg dark:text-fg-inverted opacity-40 hover:opacity-100 transition-all duration-300"
            >
              <span className="text-h3 font-serif">←</span>
            </button>
            
            <div className="flex gap-3">
              {categories.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all duration-500",
                    i === activeIndex ? "bg-accent w-8" : "bg-fg/10 dark:bg-fg-inverted/10"
                  )}
                />
              ))}
            </div>

            <button 
              onClick={next}
              className="group text-fg dark:text-fg-inverted opacity-40 hover:opacity-100 transition-all duration-300"
            >
              <span className="text-h3 font-serif">→</span>
            </button>
          </div>
          
          <Link 
            href={`/portfolio/${categories[activeIndex].slug}`}
            className="heading-3 hover:text-accent transition-colors underline underline-offset-8 decoration-accent/20"
          >
            Explore {categories[activeIndex].title}
          </Link>
        </div>
      </div>
    </div>
  )
}
