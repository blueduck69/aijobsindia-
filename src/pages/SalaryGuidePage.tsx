import { useMemo } from "react";
import { Link } from "react-router-dom";
import { categories, jobs, seniorities } from "../data/jobs";
import { formatLakhs, formatSalary, hasSalary } from "../lib/format";

type PaidJob = Parameters<typeof formatSalary>[0] & { salaryMin: number; salaryMax: number };

type Band = {
  label: string;
  count: number;
  min: number;
  max: number;
  average: number;
};

export default function SalaryGuidePage() {
  const paidJobs = useMemo<PaidJob[]>(() => jobs.filter(hasSalary), []);

  const bySeniority = useMemo<Band[]>(() => {
    return seniorities
      .map((level): Band | null => {
        const subset = paidJobs.filter((job) => job.seniority === level);
        if (subset.length === 0) return null;
        return {
          label: level,
          count: subset.length,
          min: Math.min(...subset.map((job) => job.salaryMin)),
          max: Math.max(...subset.map((job) => job.salaryMax)),
          average: Math.round(
            subset.reduce((sum, job) => sum + (job.salaryMin + job.salaryMax) / 2, 0) /
              subset.length,
          ),
        };
      })
      .filter((band): band is Band => band !== null);
  }, [paidJobs]);

  const byCategory = useMemo<Band[]>(() => {
    return categories
      .map((category): Band | null => {
        const subset = paidJobs.filter((job) => job.category === category);
        if (subset.length === 0) return null;
        return {
          label: category,
          count: subset.length,
          min: Math.min(...subset.map((job) => job.salaryMin)),
          max: Math.max(...subset.map((job) => job.salaryMax)),
          average: Math.round(
            subset.reduce((sum, job) => sum + (job.salaryMin + job.salaryMax) / 2, 0) /
              subset.length,
          ),
        };
      })
      .filter((band): band is Band => band !== null);
  }, [paidJobs]);

  const topPaying = useMemo(
    () => [...paidJobs].sort((a, b) => b.salaryMax - a.salaryMax).slice(0, 6),
    [paidJobs],
  );

  const lowest = Math.min(...paidJobs.map((job) => job.salaryMin));
  const highest = Math.max(...paidJobs.map((job) => job.salaryMax));
  const average = Math.round(
    paidJobs.reduce((sum, job) => sum + (job.salaryMin + job.salaryMax) / 2, 0) / paidJobs.length,
  );
  const remoteJobs = paidJobs.filter((job) => job.workplace === "Remote");
  const remoteAverage = Math.round(
    remoteJobs.reduce((sum, job) => sum + (job.salaryMin + job.salaryMax) / 2, 0) /
      remoteJobs.length,
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <section className="border-b-2 border-ink pb-10">
        <p className="inline-block bg-highlight px-1.5 font-hand text-2xl leading-none text-ink">
          no hidden numbers
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[0.95] tracking-tight">
          India AI salary guide
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Base salary ranges from the roles open on the board in India that share a salary, grouped
          by seniority and discipline. All figures are annual base salary in Indian rupees (INR), in
          lakhs per annum (LPA): ₹10L means ₹10 lakh a year. Figures are base pay, before equity
          and bonus.
        </p>
      </section>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Lowest base</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{formatLakhs(lowest)}</dd>
        </div>
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Highest base</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{formatLakhs(highest)}</dd>
        </div>
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Average midpoint</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{formatLakhs(average)}</dd>
        </div>
        <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
          <dt className="text-sm text-muted">Remote average</dt>
          <dd className="mt-1 font-display text-2xl tabular-nums">{formatLakhs(remoteAverage)}</dd>
        </div>
      </dl>

      <section className="mt-12">
        <h2 className="font-display text-2xl tracking-tight">By seniority</h2>
        <div className="mt-5 overflow-x-auto border-2 border-ink bg-card shadow-hard-sm">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b-2 border-ink bg-paper">
              <tr>
                <th className="px-4 py-3 font-bold">Level</th>
                <th className="px-4 py-3 font-bold">Roles</th>
                <th className="px-4 py-3 font-bold">Lowest</th>
                <th className="px-4 py-3 font-bold">Highest</th>
                <th className="px-4 py-3 font-bold">Average</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-line">
              {bySeniority.map((band) => (
                <tr key={band.label}>
                  <td className="px-4 py-3 font-semibold">{band.label}</td>
                  <td className="px-4 py-3 tabular-nums">{band.count}</td>
                  <td className="px-4 py-3 tabular-nums">{formatLakhs(band.min)}</td>
                  <td className="px-4 py-3 tabular-nums">{formatLakhs(band.max)}</td>
                  <td className="px-4 py-3 tabular-nums">{formatLakhs(band.average)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl tracking-tight">By discipline</h2>
        <div className="mt-5 overflow-x-auto border-2 border-ink bg-card shadow-hard-sm">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b-2 border-ink bg-paper">
              <tr>
                <th className="px-4 py-3 font-bold">Discipline</th>
                <th className="px-4 py-3 font-bold">Roles</th>
                <th className="px-4 py-3 font-bold">Lowest</th>
                <th className="px-4 py-3 font-bold">Highest</th>
                <th className="px-4 py-3 font-bold">Average</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-line">
              {byCategory.map((band) => (
                <tr key={band.label}>
                  <td className="px-4 py-3 font-semibold">{band.label}</td>
                  <td className="px-4 py-3 tabular-nums">{band.count}</td>
                  <td className="px-4 py-3 tabular-nums">{formatLakhs(band.min)}</td>
                  <td className="px-4 py-3 tabular-nums">{formatLakhs(band.max)}</td>
                  <td className="px-4 py-3 tabular-nums">{formatLakhs(band.average)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl tracking-tight">Top paying roles right now</h2>
          <Link to="/" className="text-sm font-semibold text-brand hover:underline">
            Browse all roles
          </Link>
        </div>
        <ul className="mt-5 space-y-3">
          {topPaying.map((job) => (
            <li
              key={job.id}
              className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-card px-4 py-3 shadow-hard-sm"
            >
              <div className="min-w-0">
                <p className="font-bold">{job.title}</p>
                <p className="text-sm text-muted">
                  {job.company} &middot; {job.seniority} &middot; {job.category}
                </p>
              </div>
              <p className="font-display text-lg tabular-nums">{formatSalary(job)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-2 border-ink bg-ink p-6 text-white shadow-hard">
        <h2 className="font-display text-2xl tracking-tight">Hiring for an AI role?</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
          Post a role with a clear INR salary range and reach AI candidates across India who are
          already looking for their next job.
        </p>
        <Link
          to="/post"
          className="mt-5 inline-block border-2 border-highlight bg-highlight px-5 py-2.5 text-sm font-bold text-ink shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
        >
          Post a job
        </Link>
      </section>
    </div>
  );
}
