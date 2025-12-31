/**
 * Utility functions for mapping project titles to folder names
 * Handles special cases where folder names don't match project titles
 */

const PROJECT_FOLDER_MAP: Record<string, string> = {
  'Velocity Common Cafeteria': 'Velocity Cafeteria Screenshots',
  'Seismic Hyderabad': 'Seismic',
  'Tredence Analytics': 'Tredence',
}

const CATEGORY_FOLDER_MAP: Record<string, string> = {
  'Workplace': 'Workplace',
  'Commercial': 'Commercial',
  'Residential': 'Residential',
}

export function getProjectFolder(projectTitle: string): string {
  return PROJECT_FOLDER_MAP[projectTitle] || projectTitle
}

export function getCategoryFolder(categoryTitle: string): string {
  return CATEGORY_FOLDER_MAP[categoryTitle] || categoryTitle
}

export function getProjectImagePath(
  categoryTitle: string,
  projectTitle: string,
  imageName: string
): string {
  const categoryFolder = getCategoryFolder(categoryTitle)
  const projectFolder = getProjectFolder(projectTitle)
  return `/Projects/${categoryFolder}/${projectFolder}/${imageName}`
}

