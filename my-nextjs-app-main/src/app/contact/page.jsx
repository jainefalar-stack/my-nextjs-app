import Link from "next/link";

export default function Contact() {
  return (
    <main className="page page-contact">
      <section className="card card-contact">
        <h1 className="card-title">Contact</h1>
        <p className="card-text">Want to say hi? Send me an email.</p>
        <p className="email">jaine.falar@hcdc.edu.ph</p>

        <div className="actions">
          <a href="mailto:jaine.falar@hcdc.edu.ph" className="btn btn-butter">
            Send an email
          </a>
          <Link href="/" className="btn btn-ghost">
            Go back
          </Link>
        </div>
      </section>
    </main>
  );
}
