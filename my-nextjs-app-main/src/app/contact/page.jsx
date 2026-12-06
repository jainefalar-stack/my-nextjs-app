import Link from "next/link";

export default function Contact() {
  return (
    <main className="page-shell contact-page">
      <div className="decor decor-one" aria-hidden="true" />
      <div className="decor decor-two" aria-hidden="true" />
      <nav className="top-nav" aria-label="Main navigation">
        <Link className="brand-mark" href="/">JF<span>.</span></Link>
        <div className="nav-links">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/about">About</Link>
          <Link className="nav-link active" href="/contact">Contact</Link>
        </div>
      </nav>

      <section className="contact-content">
        <span className="eyebrow"><span className="eyebrow-dot" /> LET&apos;S CONNECT</span>
        <h1>Say <span>hello.</span></h1>
        <p className="contact-intro">Have a question or just want to reach out? I&apos;d be happy to hear from you.</p>
        <div className="contact-card">
          <div className="contact-icon" aria-hidden="true">✉</div>
          <div>
            <span className="contact-label">EMAIL ME</span>
            <a className="email-link" href="mailto:jaine.falar@hcdc.edu.ph">jaine.falar@hcdc.edu.ph</a>
          </div>
          <a className="email-arrow" href="mailto:jaine.falar@hcdc.edu.ph" aria-label="Send an email">↗</a>
        </div>
        <Link href="/" className="button button-light">← Back to home</Link>
      </section>
      <footer className="page-footer">MADE WITH CARE <span>♥</span></footer>
    </main>
  );
}
