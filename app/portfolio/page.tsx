'use client'

import { Section } from '@/components/Section'
import { ProjectCarousel } from '@/components/ProjectCarousel'

export default function PortfolioPage() {
  return (
    <Section className="pt-32 min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-meta mb-4 block">Work Categories</span>
          <h1 className="heading-display">Curated Collections</h1>
        </div>
        
        <ProjectCarousel />
      </div>
    </Section>
  )
}
