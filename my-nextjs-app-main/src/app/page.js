import Link from "next/link";

export default function Home() {
  return (
    <main className="page-shell home-page">
      <div className="decor decor-one" aria-hidden="true" />
      <div className="decor decor-two" aria-hidden="true" />

      <nav className="top-nav" aria-label="Main navigation">
        <Link className="brand-mark" href="/">JF<span>.</span></Link>
        <div className="nav-links">
          <Link className="nav-link active" href="/">Home</Link>
          <Link className="nav-link" href="/about">About</Link>
          <Link className="nav-link" href="/contact">Contact</Link>
        </div>
      </nav>

      <section className="hero-card">
        <span className="eyebrow"><span className="eyebrow-dot" /> MY LITTLE CORNER OF THE WEB</span>
        <p className="hello-line">Hello there, welcome!</p>
        <h1>This is <span>Jaine Falar</span></h1>
        <p className="hero-description">
          A little introduction, a little inspiration, and a reminder to keep doing what you love.
        </p>
        <div className="motto-card">
          <span className="motto-label">A MOTTO TO LIVE BY</span>
          <h2>“If it&apos;s God&apos;s will, it will!”</h2>
          <p>Do what you want to do, and trust the journey.</p>
        </div>
        <div className="hero-actions">
          <Link href="/about" className="button button-primary">Get to know me <span aria-hidden="true">→</span></Link>
          <Link href="/contact" className="button button-secondary">Get in touch</Link>
        </div>
        <p className="project-note">My first Next.js project <span>✦</span></p>
      </section>
      <footer className="page-footer">MADE WITH CARE <span>♥</span></footer>
    </main>
  );
}
