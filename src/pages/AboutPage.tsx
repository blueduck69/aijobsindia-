import { jobs } from "../data/jobs";

export default function AboutPage() {
  const openRoles = jobs.length;
  const teams = new Set(jobs.map((job) => job.company)).size;
  const remoteRoles = jobs.filter((job) => job.workplace === "Remote").length;
  const categories = new Set(jobs.map((job) => job.category)).size;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <section className="border-b-2 border-ink pb-10">
        <p className="inline-block bg-highlight px-1.5 font-hand text-2xl leading-none text-ink">
          built for people who ship
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[0.95] tracking-tight">
          About AI Jobs India
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          AI Jobs India is a focused jobs board for AI, machine learning and generative AI work
          across India. Postings show the level, the actual job and the salary range in INR when
          the employer shares it, so candidates can decide whether to apply before they spend an
          afternoon on a cover letter.
        </p>
      </section>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Open roles</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{openRoles}</dd>
        </div>
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Teams hiring</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{teams}</dd>
        </div>
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Remote friendly</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{remoteRoles}</dd>
        </div>
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Disciplines</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{categories}</dd>
        </div>
      </dl>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="border-2 border-ink bg-card p-6 shadow-hard-sm">
          <h2 className="font-display text-xl tracking-tight">For candidates</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Search by role, discipline, level or city, filter to remote work, and sort by salary.
            No account is required to browse or apply, and every Indian role shows its salary in
            INR, in lakhs per annum, instead of hiding it behind a recruiter call.
          </p>
        </div>
        <div className="border-2 border-ink bg-card p-6 shadow-hard-sm">
          <h2 className="font-display text-xl tracking-tight">For employers</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Post a role with a clear description, requirements and salary range. Choose a standard,
            featured or spotlight package, add a featured upgrade to any of them, or set a custom
            amount. Listings are reviewed before they go live.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl tracking-tight">Principles</h2>
        <ul className="mt-5 space-y-3">
          {[
            "Salaries are public. We ask every posting for an INR range and show it when the employer shares one.",
            "Roles are described by the work, not by buzzwords.",
            "Featured placement is paid and clearly labelled, never disguised as organic ranking.",
            "The board stays small enough that a candidate can read every role in a sitting.",
          ].map((principle) => (
            <li
              key={principle}
              className="flex gap-3 border-2 border-ink bg-card px-4 py-3 shadow-hard-sm"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 size-2 shrink-0 border border-ink bg-highlight"
              />
              <span className="text-sm leading-relaxed">{principle}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-2 border-ink bg-ink p-6 text-white shadow-hard">
        <h2 className="font-display text-2xl tracking-tight">Get in touch</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
          Questions about a posting, a billing issue, or a role you think should be on the board?
          Email us and a human will reply.
        </p>
        <a
          href="mailto:hello@aijobsindia.example"
          className="mt-5 inline-block border-2 border-highlight bg-highlight px-5 py-2.5 text-sm font-bold text-ink shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
        >
          hello@aijobsindia.example
        </a>
      </section>
    </div>
  );
}
