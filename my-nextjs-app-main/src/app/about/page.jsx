import Link from "next/link";

export default function About() {
  return (
    <main className="page-shell about-page">
      <div className="decor decor-one" aria-hidden="true" />
      <nav className="top-nav" aria-label="Main navigation">
        <Link className="brand-mark" href="/">JF<span>.</span></Link>
        <div className="nav-links">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link active" href="/about">About</Link>
          <Link className="nav-link" href="/contact">Contact</Link>
        </div>
      </nav>

      <section className="about-layout">
        <div className="about-card">
          <span className="eyebrow"><span className="eyebrow-dot" /> A LITTLE ABOUT ME</span>
          <h1>About <span>me</span></h1>
          <p className="about-copy">Thanks for stopping by! This is a small space to share a little piece of who I am.</p>
          <div className="about-photo-wrap">
            <img
              className="about-photo"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2hR4jB7oeB0GeffzriM0JJylFifuoK5QYRyqQ3xbCnETr2fTyzU1xWGId&s=10"
              alt="A fluffy cream-colored cat"
            />
          </div>
          <p className="photo-caption">A little something that makes me smile <span>♡</span></p>
          <Link href="/" className="button button-primary about-back">← Back to home</Link>
        </div>
        <aside className="about-side-note">
          <span className="side-note-star">✳</span>
          <p>Every day is a chance to learn, grow, and become a little more yourself.</p>
        </aside>
      </section>
      <footer className="page-footer">MADE WITH CARE <span>♥</span></footer>
    </main>
  );
}
