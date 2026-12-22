import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import JobCard from "../components/JobCard";
import { jobs } from "../data/jobs";
import { formatPosted, formatSalary, hasSalary } from "../lib/format";
import NotFoundPage from "./NotFoundPage";

export default function JobPage() {
  const { id } = useParams();
  const job = jobs.find((item) => item.id === id);
  const [applied, setApplied] = useState(false);

  if (!job) {
    return <NotFoundPage />;
  }

  const salaried = hasSalary(job);
  const related = jobs.filter((item) => item.id !== job.id && item.category === job.category);
  const alsoHiring = (related.length > 0 ? related : jobs.filter((item) => item.id !== job.id)).slice(
    0,
    2,
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-brand"
      >
        <span aria-hidden="true">←</span> All open roles
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article>
          <header className="border-b-2 border-line pb-6">
            <p className="text-sm font-medium text-muted">{job.company}</p>
            <h1 className="mt-2 font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-[1.02] tracking-tight">
              {job.title}
            </h1>

            <ul className="mt-5 flex flex-wrap gap-2">
              {[
                job.workplace,
                job.seniority,
                job.category,
                formatPosted(job.postedDaysAgo),
                ...(job.applyUrl ? ["Live listing"] : []),
              ].map(
                (label) => (
                  <li
                    key={label}
                    className="border-2 border-ink bg-card px-2 py-0.5 text-xs font-medium"
                  >
                    {label}
                  </li>
                ),
              )}
            </ul>

            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
              <span>{job.location}</span>
              <span aria-hidden="true" className="h-3 border-l border-line" />
              <span className="font-semibold text-ink tabular-nums">{formatSalary(job)}</span>
              {salaried && <span>per year (INR), base</span>}
            </p>
          </header>

          <section className="mt-8">
            <h2 className="text-sm font-semibold">About the role</h2>
            <div className="mt-3 space-y-4 text-[15px] leading-relaxed">
              {job.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-sm font-semibold">What you'll do</h2>
            <ul className="mt-3 space-y-2.5">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 border border-ink bg-brand"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-sm font-semibold">What we're looking for</h2>
            <ul className="mt-3 space-y-2.5">
              {job.requirements.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 border border-ink bg-highlight"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <ul className="mt-8 flex flex-wrap gap-1.5">
            {job.tags.map((tag) => (
              <li key={tag} className="tag-highlight px-2 py-0.5 text-xs">
                {tag}
              </li>
            ))}
          </ul>
        </article>

        <aside>
          <div className="border-2 border-ink bg-card p-5 shadow-hard lg:sticky lg:top-24">
            <p className="text-sm text-muted">
              {salaried ? "Base salary (INR, LPA)" : "Salary"}
            </p>
            <p className="mt-1 font-display text-xl tabular-nums">
              {salaried ? formatSalary(job) : "Not disclosed"}
            </p>

            {job.applyUrl ? (
              <>
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 block w-full border-2 border-ink bg-brand px-4 py-3 text-center font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
                >
                  Apply on company site ↗
                </a>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  Live public listing from the employer's official job board. The apply button
                  opens that page in a new tab.
                </p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setApplied(true)}
                  className="mt-5 w-full border-2 border-ink bg-brand px-4 py-3 font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
                >
                  Apply for this role
                </button>

                {applied ? (
                  <p className="mt-3 border-2 border-ink bg-wash p-3 text-xs leading-relaxed">
                    This is a sample posting, so the application was not sent anywhere. Connect a
                    real applicant tracking system to collect applications.
                  </p>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    Sample posting. Applications are not sent anywhere on this demo board.
                  </p>
                )}
              </>
            )}

            <dl className="mt-5 space-y-2 border-t-2 border-line pt-4 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Workplace</dt>
                <dd className="font-medium">{job.workplace}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Level</dt>
                <dd className="font-medium">{job.seniority}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Team</dt>
                <dd className="font-medium">{job.category}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Location</dt>
                <dd className="text-right font-medium">{job.location}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-xl tracking-tight">Also hiring</h2>
        <div className="mt-5 space-y-5">
          {alsoHiring.map((item) => (
            <JobCard key={item.id} job={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
