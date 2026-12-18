import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/portfolio'

export function ProjectsPage() {
  const visibleProjects = projects.filter(
    (project) => project.category === 'Projects',
  )

  return (
    <section className="archive-page">
      <div className="page-intro">
        <h1>Projects</h1>
        <p>
          Cross-disciplinary studies and experiments that live outside the
          dedicated CG and Painting sections.
        </p>
      </div>
      <div className="archive-grid">
        {visibleProjects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.slug} />
        ))}
      </div>
    </section>
  )
}
