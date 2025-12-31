'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { site } from '@/lib/content'
import { Section } from '@/components/Section'
import { Timeline } from '@/components/Timeline'
import { MagneticButton } from '@/components/MagneticButton'
import { ArchitecturalScene } from '@/components/3d/ArchitecturalScene'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return

    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } })

    tl.fromTo(imageRef.current, 
      { opacity: 0, scale: 0.8, rotateY: -20 },
      { opacity: 1, scale: 1, rotateY: 0, delay: 0.5 }
    )
    .fromTo(heroRef.current?.children || [],
      { opacity: 0, y: 40, skewY: 2 },
      { opacity: 1, y: 0, skewY: 0, stagger: 0.15 },
      "-=1"
    )

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [prefersReducedMotion])

  return (
    <>
      <ArchitecturalScene />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24 max-w-7xl mx-auto">
            
            {/* Display Picture - Large & Dramatic */}
            <div ref={imageRef} className="relative group w-full max-w-[450px] aspect-[4/5] perspective-2000">
              <div className="relative w-full h-full overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.02]">
                <Image
                  src="/Display Picture.avif"
                  alt="Vedanti Bhat"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 border-[20px] border-bg/10 mix-blend-overlay" />
              </div>
              {/* Decorative Frame Element */}
              <div className="absolute -inset-4 border border-accent/20 -z-10 translate-x-8 translate-y-8" />
            </div>

            {/* Hero Text */}
            <div ref={heroRef} className="flex-1 text-center lg:text-left space-y-10">
              <div className="space-y-4">
                <span className="text-meta block opacity-60">Interior Designer & Workplace Strategist</span>
                <h1 className="heading-display leading-[0.9] tracking-tighter">
                  Vedanti<br/>Bhat
                </h1>
              </div>
              
              <p className="text-h3 font-serif italic text-fg/60 dark:text-fg-inverted/60 max-w-xl mx-auto lg:mx-0">
                &ldquo;{site.hero.quote}&rdquo;
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
                <MagneticButton onClick={() => window.location.href = '/portfolio'}>
                  View Portfolio
                </MagneticButton>
                <button 
                  onClick={() => window.location.href = '/contact'}
                  className="text-small uppercase border-b border-fg/20 hover:border-accent transition-colors pb-1"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio Section - Compact Editorial Style */}
      <Section className="z-10 relative !py-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <span className="text-meta sticky top-32 block">About Me</span>
          </div>
          <div className="md:col-span-8">
            <p className="text-h3 font-serif leading-relaxed text-fg/80 dark:text-fg-inverted/80">
              {site.hero.bio}
            </p>
            <div className="h-px w-16 bg-accent/30 mt-12" />
          </div>
        </div>
      </Section>

      {/* Education Section */}
      <Section className="bg-fg/[0.02] dark:bg-fg-inverted/[0.02] z-10 relative">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between mb-20">
            <h2 className="heading-2">Background</h2>
            <span className="text-meta opacity-40 pb-2 underline decoration-accent/40">Academic Path</span>
          </div>
          <Timeline items={site.education.items} />
        </div>
      </Section>

      {/* Social Section */}
      <Section className="z-10 relative border-t border-fg/5 dark:border-fg-inverted/5">
        <div className="max-w-4xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <span className="text-meta block">Let&apos;s Connect</span>
            <h2 className="heading-display lowercase">Get Social</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-12">
            {Object.entries(site.social.links).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
              >
                <span className="text-h3 font-serif capitalize transition-colors group-hover:text-accent">
                  {key}
                </span>
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="pt-12">
            <MagneticButton onClick={() => window.open('/Vedanti Bhat Resume.pdf', '_blank')}>
              {site.social.cvLabel}
            </MagneticButton>
          </div>
        </div>
      </Section>
    </>
  )
}
