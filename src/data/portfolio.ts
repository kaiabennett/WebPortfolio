import heroImage from '../assets/hero.png'
import type { Project } from '../types'
import { paintingMetadata } from './paintingMetadata'

const paintingImages = import.meta.glob<string>(
  '../assets/portfolio/painting/*.{jpg,png}',
  { eager: true, query: '?url', import: 'default' },
)

function paintingImage(filename: string): string {
  const image = paintingImages[`../assets/portfolio/painting/${filename}`]

  if (!image) {
    throw new Error(`Missing painting asset: ${filename}`)
  }

  return image
}

function paintingProject(
  slug: string,
  filename: string,
  width: number,
  height: number,
): Project {
  const metadata = paintingMetadata[slug]

  if (!metadata) {
    throw new Error(`Missing painting metadata: ${slug}`)
  }

  return {
    slug,
    title: metadata.title,
    category: 'Painting',
    year: metadata.year,
    summary: metadata.title,
    description: `A painting from the studio archive: ${metadata.title}.`,
    role: 'Painting',
    color: '#4a281c',
    image: paintingImage(filename),
    medium: metadata.medium,
    size: metadata.size,
    aspectRatio: width / height,
  }
}

const paintingProjects: Project[] = [
  paintingProject('thick-and-thin', 'ThickAndThin.jpg', 5336, 3157),
  paintingProject('study-3674', 'IMG_3674.jpg', 5447, 3043),
  paintingProject('sheep-center', 'sheepcenter.jpg', 2801, 3604),
  paintingProject('red-deer', 'reddeer.jpg', 4823, 3820),
  paintingProject('roof', 'Roof.jpg', 5146, 3534),
  paintingProject('chain-2', 'chain2.jpg', 3255, 4149),
  paintingProject('sketchbook', 'sketchbook.jpg', 2893, 4589),
  paintingProject('tap-deer', 'tapdeer.jpg', 3201, 4999),
  paintingProject('study-5734', 'IMG_5734.jpg', 2484, 3523),
  paintingProject('deer', 'deer.jpg', 3819, 3805),
  paintingProject('goose-unicorn', 'gooseUnicorn.jpg', 5298, 3626),
  paintingProject('study-3678', 'IMG_3678.jpg', 5516, 1306),
  paintingProject('cit', 'cit.png', 2162, 1486),
  paintingProject('great-island', 'GreatIsland_.jpg', 3897, 4767),
  paintingProject('study-3682', 'IMG_3682.jpg', 3878, 925),
  paintingProject('study-5756', 'IMG_5756.jpg', 2782, 3544),
  paintingProject('lighting-concept', 'lighting_concept copy.jpg', 2163, 1587),
  paintingProject('exetermall', 'exetermall.png', 1840, 1782),
]

export const projects: Project[] = [
  {
    slug: 'between-signal-and-storm',
    title: 'Between Signal & Storm',
    category: 'CG',
    year: '2026',
    summary: 'A cinematic keyframe study about a world listening for the impossible.',
    description:
      'A visual-development suite exploring atmosphere, scale, and the quiet tension between a natural landscape and an unfamiliar signal.',
    role: 'Art direction / Key art / Color script',
    color: '#ef7445',
    image: heroImage,
    featured: true,
  },
  {
    slug: 'soft-machines',
    title: 'Soft Machines',
    category: 'CG',
    year: '2025',
    summary: 'Character, prop, and environment studies for a gentler science-fiction world.',
    description:
      'A collection of character and prop studies built around tactile materials, asymmetry, and small moments of human warmth.',
    role: 'Character design / Props / Illustration',
    color: '#9fc3a8',
  },
  {
    slug: 'hard-surface-study',
    title: 'Hard Surface Study',
    category: 'CG',
    year: '2025',
    summary: 'A material and silhouette study focused on functional form.',
    description:
      'A modeled object study exploring panel lines, edge language, and the relationship between readable silhouette and small surface detail.',
    role: 'Modeling / Surfacing / Lighting',
    color: '#cf8d55',
  },
  {
    slug: 'creature-silhouette',
    title: 'Creature Silhouette',
    category: 'CG',
    year: '2025',
    summary: 'Character forms built from a clear, memorable silhouette.',
    description:
      'A character-development study using broad shape decisions before detail, with a focus on posture, weight, and personality.',
    role: 'Character design / Sculpting / Rendering',
    color: '#8b748f',
  },
  {
    slug: 'environment-study',
    title: 'Environment Study',
    category: 'CG',
    year: '2024',
    summary: 'A small environment built around depth, scale, and atmosphere.',
    description:
      'A 3D environment exercise studying composition, focal points, and how a limited palette can support a strong sense of place.',
    role: 'Environment / Lighting / Composition',
    color: '#668d91',
  },
  {
    slug: 'modeling-pass',
    title: 'Modeling Pass',
    category: 'CG',
    year: '2024',
    summary: 'A form-development study centered on clean topology and intent.',
    description:
      'A modeling pass focused on readable construction, proportion, and the details that make a digital object feel designed rather than assembled.',
    role: 'Modeling / Topology / Presentation',
    color: '#b17a70',
  },
  ...paintingProjects,
  {
    slug: 'wild-current',
    title: 'Wild Current',
    category: 'Projects',
    year: '2024',
    summary: 'Color and shape language for a story about returning to the sea.',
    description:
      'A visual-development exploration focused on the rhythm of water, the weight of weather, and a restrained coastal palette.',
    role: 'Visual development / Color / Storyboards',
    color: '#4d89a1',
  },
]
