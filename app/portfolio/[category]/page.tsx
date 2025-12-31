import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getCategory } from '@/lib/content'
import { getProjectImagePath } from '@/lib/imagePaths'
import { ProjectCard } from '@/components/ProjectCard'
import { Section } from '@/components/Section'

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params
  const categoryData = getCategory(category)
  if (!categoryData) return { title: 'Category Not Found' }
  return { title: `${categoryData.title} | Vedanti Bhat` }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params
  const categoryData = getCategory(category)

  if (!categoryData) notFound()

  return (
    <div className="bg-bg dark:bg-bg-dark min-h-screen">
      <Section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-meta block">Category</span>
              <h1 className="heading-display">{categoryData.title}</h1>
            </div>
            <p className="text-meta opacity-40 max-w-xs lowercase leading-tight">
              A collection of architectural narratives and spatial strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {categoryData.projects.map((project) => {
              const firstImage = project.images.length > 0
                ? getProjectImagePath(categoryData.title, project.title, project.images[0])
                : ''

              return (
                <ProjectCard
                  key={project.slug}
                  title={project.title}
                  categorySlug={categoryData.slug}
                  projectSlug={project.slug}
                  imagePath={firstImage}
                  metadata={{
                    type: project.type,
                    location: project.location || undefined,
                    area: project.area || undefined,
                  }}
                />
              )
            })}
          </div>
        </div>
      </Section>
    </div>
  )
}
