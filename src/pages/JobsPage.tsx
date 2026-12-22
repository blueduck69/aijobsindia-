import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import FiltersPanel from "../components/FiltersPanel";
import JobCard from "../components/JobCard";
import { jobs } from "../data/jobs";
import { formatSalary } from "../lib/format";

type Sort = "newest" | "salary";

const allLevels = "All levels";
const allCategories = "All categories";

export default function JobsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(allCategories);
  const [seniority, setSeniority] = useState(allLevels);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("newest");
  const rolesRef = useRef<HTMLElement>(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = jobs.filter((job) => {
      if (remoteOnly && job.workplace !== "Remote") return false;
      if (category !== allCategories && job.category !== category) return false;
      if (seniority !== allLevels && job.seniority !== seniority) return false;
      if (!term) return true;
      const haystack = [job.title, job.company, job.location, job.category, ...job.tags]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });

    return [...filtered].sort((a, b) =>
      sort === "salary"
        ? (b.salaryMax ?? 0) - (a.salaryMax ?? 0)
        : a.postedDaysAgo - b.postedDaysAgo,
    );
  }, [query, category, seniority, remoteOnly, sort]);

  const activeCount =
    Number(category !== allCategories) +
    Number(seniority !== allLevels) +
    Number(remoteOnly);

  const featured = jobs.find((job) => job.featured) ?? jobs[0];
  const teamCount = new Set(jobs.map((job) => job.company)).size;
  const remoteCount = jobs.filter((job) => job.workplace === "Remote").length;

  function clearFilters() {
    setCategory(allCategories);
    setSeniority(allLevels);
    setRemoteOnly(false);
  }

  function showRoles() {
    rolesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <section className="bg-dots border-b-2 border-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-16">
          <div>
            <h1 className="font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.94] tracking-tight">
              AI work for
              <br />
              people who ship.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Research, applied AI, infrastructure and data roles from teams hiring across India.
              Live listings link to the employer's official job page. Salary ranges are shown in
              INR, in lakhs per annum, when the employer shares them.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                showRoles();
              }}
              className="mt-7 flex flex-col gap-2 sm:flex-row"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search roles
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search roles, teams, cities or skills"
                className="min-w-0 flex-1 border-2 border-ink bg-card px-4 py-3 text-base placeholder:text-muted/70"
              />
              <button
                type="submit"
                className="border-2 border-ink bg-brand px-6 py-3 font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                Find jobs
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">Try</span>
              {["LLM", "Computer vision", "MLOps", "Bengaluru"].map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setQuery(suggestion);
                    showRoles();
                  }}
                  className="border-2 border-ink bg-card px-2 py-0.5 text-xs font-medium text-ink transition-colors hover:bg-highlight"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-ink bg-brand" />
            <div className="relative -rotate-1 border-2 border-ink bg-card p-6 shadow-hard">
              <p className="inline-block bg-highlight px-1.5 font-hand text-2xl leading-none text-ink">
                this week's featured role
              </p>
              <h2 className="mt-3 font-display text-2xl leading-tight">{featured.title}</h2>
              <p className="mt-2 text-sm text-muted">
                {featured.company} in {featured.location}
              </p>
              <p className="mt-5 text-lg font-semibold tabular-nums">{formatSalary(featured)}</p>
              <p className="text-xs text-muted">per year, base</p>
              <Link
                to={`/jobs/${featured.id}`}
                className="mt-5 inline-block border-2 border-ink bg-brand px-4 py-2 text-sm font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                Read the posting
              </Link>
            </div>
          </div>
        </div>
      </section>

      <dl className="grid border-b-2 border-ink sm:grid-cols-3 sm:divide-x-2 sm:divide-ink">
        <div className="px-5 py-4">
          <dt className="text-sm text-muted">Open roles</dt>
                        <dd className="font-display text-2xl underline decoration-highlight decoration-[3px] underline-offset-4">
                {jobs.length}
              </dd>
        </div>
        <div className="border-t-2 border-ink px-5 py-4 sm:border-t-0">
          <dt className="text-sm text-muted">Teams hiring</dt>
                        <dd className="font-display text-2xl underline decoration-highlight decoration-[3px] underline-offset-4">
                {teamCount}
              </dd>
        </div>
        <div className="border-t-2 border-ink px-5 py-4 sm:border-t-0">
          <dt className="text-sm text-muted">Remote friendly</dt>
                        <dd className="font-display text-2xl underline decoration-highlight decoration-[3px] underline-offset-4">
                {remoteCount}
              </dd>
        </div>
      </dl>

      <section ref={rolesRef} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-10">
        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-10">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <FiltersPanel
                category={category}
                seniority={seniority}
                remoteOnly={remoteOnly}
                activeCount={activeCount}
                onCategoryChange={setCategory}
                onSeniorityChange={setSeniority}
                onRemoteChange={setRemoteOnly}
                onClear={clearFilters}
              />
            </div>
          </aside>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl tracking-tight">Open roles</h2>
                <p className="mt-1 text-sm text-muted">
                  {results.length === jobs.length
                    ? `${jobs.length} roles, newest first`
                    : `${results.length} of ${jobs.length} roles match`}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm text-muted">
                  Sort
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  className="border-2 border-ink bg-card px-2 py-1.5 text-sm"
                >
                  <option value="newest">Newest first</option>
                  <option value="salary">Highest salary</option>
                </select>
              </div>
            </div>

            <details className="mt-5 border-2 border-ink bg-card p-4 lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold">
                Filters{activeCount > 0 ? ` (${activeCount} active)` : ""}
              </summary>
              <div className="mt-4">
                <FiltersPanel
                  category={category}
                  seniority={seniority}
                  remoteOnly={remoteOnly}
                  activeCount={activeCount}
                  onCategoryChange={setCategory}
                  onSeniorityChange={setSeniority}
                  onRemoteChange={setRemoteOnly}
                  onClear={clearFilters}
                />
              </div>
            </details>

            <div className="mt-6 space-y-5">
              {results.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {results.length === 0 && (
              <div className="mt-2 border-2 border-ink bg-card p-8 text-center shadow-hard-sm">
                <p className="font-display text-xl">No roles match those filters</p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
                  Try a broader search term, or clear the filters to see every open role on the
                  board.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setQuery("");
                  }}
                  className="mt-5 border-2 border-ink bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand"
                >
                  Clear search and filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
