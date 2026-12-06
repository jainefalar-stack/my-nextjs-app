import Link from "next/link";

export default function About() {
  return (
    <main className="page page-about">
      <section className="card card-about">
        <h1 className="card-title">About</h1>

                <div className="photo" role="img" aria-label="About photo" />

        <p className="card-text">
          Hi, I&rsquo;m Jaine. I&rsquo;m a student at Holy Cross of Davao
          College, and this site is my first Next.js project.
        </p>

        <Link href="/" className="btn btn-purple">
          Go back
        </Link>
      </section>
    </main>
  );
}
