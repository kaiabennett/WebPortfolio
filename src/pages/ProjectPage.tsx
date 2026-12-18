import type { CSSProperties } from 'react'
import type { Project } from '../types'

interface ProjectPageProps {
  project: Project
}

export function ProjectPage({ project }: ProjectPageProps) {
  const backHref =
    project.category === 'CG'
      ? '#/cg'
      : project.category === 'Painting'
        ? '#/painting'
        : '#/projects'

  return (
    <article className="project-page">
      <header className="project-page__header">
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </header>

      <div
        className="project-page__hero"
        style={{ '--project-color': project.color } as CSSProperties}
      >
        {project.image ? (
          <img src={project.image} alt="" />
        ) : (
          <div className="project-page__abstract" aria-hidden="true">
            <span />
            <span />
          </div>
        )}
      </div>

      <div className="project-page__details">
        <dl>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
        </dl>
        <div>
          <p className="project-page__description">{project.description}</p>
        </div>
      </div>

      <a href={backHref} className="text-link project-page__back">
        ← Back to {project.category}
      </a>
    </article>
  )
}
