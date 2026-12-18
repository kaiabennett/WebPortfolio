import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/portfolio'
import { paintingRows } from '../data/paintingLayout'
import type { Project } from '../types'

export function PaintingPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const paintings = projects.filter(
    (project) => project.category === 'Painting',
  )
  const paintingsBySlug = new Map(
    paintings.map((project) => [project.slug, project]),
  )
  const rows = paintingRows.map((slugs) =>
    slugs.flatMap((slug) => {
      const project = paintingsBySlug.get(slug)
      return project ? [project] : []
    }),
  )

  useEffect(() => {
    if (!selectedProject) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedProject])

  return (
    <section className="painting-page">
      <header className="compact-intro">
        <h1>Painting</h1>
        <p>
          Traditional and digital paintings.
        </p>
      </header>

      <div className="painting-grid">
        {rows.map((row, rowIndex) => (
          <div
            className="painting-row"
            key={rowIndex}
            style={{
              gridTemplateColumns: row
                .map((project) => `${project.aspectRatio ?? 1}fr`)
                .join(' '),
            } as CSSProperties}
          >
            {row.map((project, index) => (
              <ProjectCard
                project={project}
                index={rowIndex * 3 + index}
                variant="painting"
                onSelect={setSelectedProject}
                key={project.slug}
              />
            ))}
          </div>
        ))}
      </div>
      {selectedProject && (
        <PaintingLightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

interface PaintingLightboxProps {
  project: Project
  onClose: () => void
}

function PaintingLightbox({ project, onClose }: PaintingLightboxProps) {
  return (
    <div
      className="painting-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <button
        type="button"
        className="painting-lightbox__back"
        onClick={onClose}
      >
        ← Back to paintings
      </button>
      <div className="painting-lightbox__image">
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            draggable={false}
            onClick={(event) => event.stopPropagation()}
          />
        )}
      </div>
      <div className="painting-lightbox__meta">
        <h2>{project.title}</h2>
        <span aria-hidden="true">·</span>
        <p>{project.medium}</p>
        <span aria-hidden="true">·</span>
        <p>{project.size}</p>
        <span aria-hidden="true">·</span>
        <p>{project.year}</p>
      </div>
    </div>
  )
}
