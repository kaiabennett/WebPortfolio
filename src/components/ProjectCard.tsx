import type { CSSProperties } from 'react'
import type { Project } from '../types'

interface ProjectCardProps {
  project: Project
  index: number
  wide?: boolean
  variant?: 'default' | 'imageOnly' | 'painting'
  onSelect?: (project: Project) => void
}

export function ProjectCard({
  project,
  index,
  wide,
  variant = 'default',
  onSelect,
}: ProjectCardProps) {
  const isPainting = variant === 'painting'

  return (
    <article
      style={{ '--photo-ratio': project.aspectRatio ?? 1 } as CSSProperties}
      className={[
        'project-card',
        wide ? 'project-card--wide' : '',
        variant === 'imageOnly' ? 'project-card--image-only' : '',
        isPainting ? 'project-card--painting' : '',
      ].filter(Boolean).join(' ')}
    >
      <a
        href={`#/project/${project.slug}`}
        aria-label={`View ${project.title}`}
        aria-haspopup={onSelect ? 'dialog' : undefined}
        onClick={onSelect ? (event) => {
          event.preventDefault()
          onSelect(project)
        } : undefined}
      >
        <div
          className="project-card__visual"
          style={{ '--project-color': project.color } as CSSProperties}
        >
          {project.image ? (
            <img src={project.image} alt="" loading="lazy" draggable={false} />
          ) : (
            <div className="project-card__abstract" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          )}
          {variant === 'default' && (
            <>
              <span className="project-card__index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="project-card__arrow" aria-hidden="true">↗</span>
            </>
          )}
          {isPainting && (
            <div className="painting-card__overlay">
              <h3>{project.title}</h3>
              <p>{project.medium}</p>
              <p>{project.size}</p>
              <p>{project.year}</p>
            </div>
          )}
        </div>
        {variant === 'default' && (
          <div className="project-card__meta">
            <div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </div>
            <span>{project.category} / {project.year}</span>
          </div>
        )}
      </a>
    </article>
  )
}
