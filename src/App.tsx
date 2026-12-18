import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { AboutPage } from './pages/AboutPage'
import { ProjectPage } from './pages/ProjectPage'
import { CGPage } from './pages/CGPage'
import { PaintingPage } from './pages/PaintingPage'
import { DemoReelPage } from './pages/DemoReelPage'
import { projects } from './data/portfolio'
import './App.css'

type Route =
  | { page: 'home' }
  | { page: 'cg' }
  | { page: 'painting' }
  | { page: 'projects' }
  | { page: 'demo-reel' }
  | { page: 'about' }
  | { page: 'project'; slug: string }

function getRoute(): Route {
  const path = window.location.hash.replace(/^#\/?/, '')

  if (path === 'cg') return { page: 'cg' }
  if (path === 'painting') return { page: 'painting' }
  if (path === 'projects') return { page: 'projects' }
  if (path === 'demo-reel') return { page: 'demo-reel' }
  if (path === 'about') return { page: 'about' }
  if (path.startsWith('project/')) {
    return { page: 'project', slug: path.replace('project/', '') }
  }
  return { page: 'home' }
}

function App() {
  const [route, setRoute] = useState<Route>(getRoute)

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRoute())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const project =
    route.page === 'project'
      ? projects.find((item) => item.slug === route.slug)
      : undefined

  return (
    <div className="site-shell">
      <Header activePage={route.page} />
      <main>
        {route.page === 'home' && <HomePage />}
        {route.page === 'cg' && <CGPage />}
        {route.page === 'painting' && <PaintingPage />}
        {route.page === 'projects' && <ProjectsPage />}
        {route.page === 'demo-reel' && <DemoReelPage />}
        {route.page === 'about' && <AboutPage />}
        {route.page === 'project' && project && (
          <ProjectPage project={project} />
        )}
        {route.page === 'project' && !project && <NotFound />}
      </main>
      <Footer />
    </div>
  )
}

function NotFound() {
  return (
    <section className="not-found">
      <h1>This study does not exist.</h1>
      <a href="#/" className="text-link">
        Return home <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}

export default App
