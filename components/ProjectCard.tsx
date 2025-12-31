'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  title: string
  categorySlug: string
  projectSlug: string
  imagePath: string
  metadata?: {
    type?: string
    location?: string
    area?: string
  }
}

export function ProjectCard({
  title,
  categorySlug,
  projectSlug,
  imagePath,
  metadata,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/portfolio/${categorySlug}/${projectSlug}`}
      className="block group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-bg dark:bg-bg-dark border border-fg/5 dark:border-fg-inverted/5 shadow-sm group-hover:shadow-2xl transition-all duration-700">
        {imagePath ? (
          <Image
            src={imagePath}
            alt={title}
            fill
            className={cn(
              'object-cover transition-transform duration-700',
              isHovered ? 'scale-110' : 'scale-100'
            )}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center italic opacity-20">No Image</div>
        )}
        
        <div className={cn(
          'absolute inset-0 bg-bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8 text-center'
        )}>
          <div className="space-y-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <span className="text-meta text-fg-inverted opacity-60">{metadata?.type}</span>
            <h3 className="heading-3 text-fg-inverted !mb-0">{title}</h3>
            {metadata?.location && <p className="text-meta text-fg-inverted opacity-60 lowercase">{metadata.location}</p>}
          </div>
        </div>
      </div>
    </Link>
  )
}
