import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/portfolio'
import heroImage from '../assets/hero.png'

export function HomePage() {
  const highlights = projects.slice(0, 4)

  return (
    <section className="highlight-page">
      <div
        className="home-banner"
        style={{ backgroundImage: `linear-gradient(rgba(242,240,234,.68), rgba(242,240,234,.68)), url(${heroImage})` }}
      >
        <div>
          <h1>Kaia Bennett</h1>
          <p>Senior at Brown University studying Visual Art &amp; Computer Science</p>
        </div>
        <div className="home-banner__footer">
          <p>3D Art · Painting · Media Development</p>
          <span>Prev @ Hasbro</span>
        </div>
      </div>
      <div className="compact-heading">
        <p>Selected work</p>
        <span>01—04</span>
      </div>
      <div className="highlight-grid">
        {highlights.map((project, index) => (
          <ProjectCard
            project={project}
            index={index}
            variant="imageOnly"
            key={project.slug}
          />
        ))}
      </div>
    </section>
  )
}
