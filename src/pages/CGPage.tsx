import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/portfolio'

export function CGPage() {
  const cgProjects = projects.filter((project) => project.category === 'CG')

  return (
    <section className="discipline-page">
      <header className="compact-intro">
        <h1>Computer graphics</h1>
        <p>
          Modeling, sculpting, lighting, and visual development.
        </p>
      </header>
      <div className="cg-grid">
        {cgProjects.map((project, index) => (
          <ProjectCard
            project={project}
            index={index}
            variant="imageOnly"
            key={project.slug}
          />
        ))}
      </div>
      <div className="experience-note">
        <p>Hasbro internship / Physical model painting</p>
        <span>
          Working from reference, matching finish, and translating a 3D object
          into a convincing painted surface.
        </span>
      </div>
    </section>
  )
}
