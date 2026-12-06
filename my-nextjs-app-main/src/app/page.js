import Link from "next/link";

export default function Home() {
  return (
    <main className="page page-home">
      <section className="hero">
        <p className="hero-hello">Hello, this is</p>
        <h1 className="hero-name">
          Jaine
          <br />
          Falar
        </h1>

        <p className="sticker">
          My motto: if it&rsquo;s God&rsquo;s will, it will!
        </p>

        <p className="hero-line">Do what you want to do!</p>
        <p className="hero-note">This is my first Next.js project.</p>

        <div className="actions">
          <Link href="/about" className="btn btn-purple">
            About me
          </Link>
          <Link href="/contact" className="btn btn-butter">
            Contact me
          </Link>
        </div>
      </section>
    </main>
  );
}
