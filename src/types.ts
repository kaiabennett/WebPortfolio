export type ProjectCategory = 'CG' | 'Painting' | 'Projects'

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  year: string
  summary: string
  description: string
  role: string
  color: string
  image?: string
  featured?: boolean
  medium?: string
  size?: string
  aspectRatio?: number
}
