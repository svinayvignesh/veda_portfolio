import siteData from '@/content/site.json'
import projectsData from '@/content/projects.json'

export const site = siteData
export const projects = projectsData

export function getProject(categorySlug: string, projectSlug: string) {
  const category = projects.categories.find(c => c.slug === categorySlug)
  if (!category) return null
  
  const project = category.projects.find(p => p.slug === projectSlug)
  if (!project) return null
  
  return {
    ...project,
    category: category.title,
    categorySlug: category.slug,
  }
}

export function getCategory(categorySlug: string) {
  return projects.categories.find(c => c.slug === categorySlug)
}

export function getNextProject(categorySlug: string, projectSlug: string) {
  const category = projects.categories.find(c => c.slug === categorySlug)
  if (!category) return null
  
  const currentIndex = category.projects.findIndex(p => p.slug === projectSlug)
  if (currentIndex === -1) return null
  
  const nextIndex = (currentIndex + 1) % category.projects.length
  return {
    ...category.projects[nextIndex],
    categorySlug: category.slug,
  }
}

export function getPrevProject(categorySlug: string, projectSlug: string) {
  const category = projects.categories.find(c => c.slug === categorySlug)
  if (!category) return null
  
  const currentIndex = category.projects.findIndex(p => p.slug === projectSlug)
  if (currentIndex === -1) return null
  
  const prevIndex = currentIndex === 0 ? category.projects.length - 1 : currentIndex - 1
  return {
    ...category.projects[prevIndex],
    categorySlug: category.slug,
  }
}

