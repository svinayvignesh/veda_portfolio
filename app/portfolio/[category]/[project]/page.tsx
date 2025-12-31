import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getProject, getNextProject, getPrevProject } from '@/lib/content'
import { getProjectImagePath } from '@/lib/imagePaths'
import { ScrollGallery } from '@/components/ScrollGallery'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'

interface ProjectPageProps {
  params: Promise<{ category: string; project: string }>
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { category, project } = await params
  const projectData = getProject(category, project)
  
  if (!projectData) return { title: 'Project Not Found' }

  return {
    title: `${projectData.title} | Vedanti Bhat Portfolio`,
    description: `${projectData.type}${projectData.location ? ` in ${projectData.location}` : ''}`,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { category, project } = await params
  const projectData = getProject(category, project)

  if (!projectData) notFound()

  const nextProject = getNextProject(category, project)
  const prevProject = getPrevProject(category, project)

  const imagePaths = projectData.images.map(
    (img) => getProjectImagePath(projectData.category, projectData.title, img)
  )

  return (
    <div className="bg-bg dark:bg-bg-dark min-h-screen">
      {/* Project Header - Standardized for Absolute Consistency */}
      <Section className="pt-40 pb-20 border-b border-fg/5 dark:border-fg-inverted/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-6">
              <span className="text-meta">{projectData.category} / {projectData.type}</span>
              <h1 className="heading-display">{projectData.title}</h1>
            </div>
            
            <div className="grid grid-cols-2 md:flex gap-12 text-left md:pb-4">
              {projectData.location && (
                <div className="space-y-2">
                  <span className="text-meta opacity-40">Location</span>
                  <p className="heading-3 !text-lg !font-sans">{projectData.location}</p>
                </div>
              )}
              {projectData.area && (
                <div className="space-y-2">
                  <span className="text-meta opacity-40">Area</span>
                  <p className="heading-3 !text-lg !font-sans">{projectData.area}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* Gallery Section */}
      {imagePaths.length > 0 ? (
        <ScrollGallery images={imagePaths} projectTitle={projectData.title} />
      ) : (
        <div className="h-[60vh] flex flex-col items-center justify-center italic opacity-40 gap-4">
          <div className="w-16 h-px bg-accent/30" />
          <p className="text-meta">Narrative images arriving soon</p>
          <div className="w-16 h-px bg-accent/30" />
        </div>
      )}

      {/* Footer Nav - Standardized */}
      <Section className="py-32 border-t border-fg/5 dark:border-fg-inverted/5 bg-fg/[0.02] dark:bg-fg-inverted/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="text-center md:text-left space-y-4">
              <span className="text-meta block">Sequential Story</span>
              <h2 className="heading-2">Continue Exploration</h2>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {prevProject && (
                <Link href={`/portfolio/${category}/${prevProject.slug}`}>
                  <Button variant="secondary">Previous Case</Button>
                </Link>
              )}
              <Link href={`/portfolio/${category}`}>
                <Button variant="ghost">Index</Button>
              </Link>
              {nextProject && (
                <Link href={`/portfolio/${category}/${nextProject.slug}`}>
                  <Button variant="primary">Next Project</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}
