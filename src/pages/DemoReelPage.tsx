export function DemoReelPage() {
  return (
    <section className="reel-page">
      <div className="reel-page__intro">
        <h1>Work in motion.</h1>
        <p>
          A concise edit of 3D work, animation, lighting, and painting studies.
        </p>
      </div>

      <div className="reel-player">
        <div className="reel-player__frame" aria-hidden="true">
          <span>Demo Reel</span>
          <i />
        </div>
        <div className="reel-player__meta">
          <p>Reel preview</p>
          <span>Duration / 01:30</span>
        </div>
      </div>

      <div className="reel-notes">
        <div>
          <span>Modeling</span>
          <span>Look development</span>
          <span>Lighting</span>
          <span>Painting</span>
        </div>
      </div>
    </section>
  )
}
