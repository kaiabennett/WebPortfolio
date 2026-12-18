export function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-photo" aria-label="Portrait placeholder">
        <span>KB</span>
      </div>
      <div className="about-copy">
        <h1>Kaia Bennett</h1>
        <p>
          I&apos;m a senior at Brown University studying Visual Art and Computer
          Science. My work spans 3D art, painting, and media development, with a
          focus on expressive images and thoughtful visual storytelling.
        </p>
        <p>
          Previously, I interned at Hasbro, where I worked on physical model
          painting and learned to translate reference into convincing surfaces.
        </p>
        <div className="about-links">
          <a href="mailto:kaiabennett355@gmail.com">
            kaiabennett355@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/kaia-bennett-047274317"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  )
}
