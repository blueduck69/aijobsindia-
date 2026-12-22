import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import { jobs } from "../data/jobs";

export default function FeaturedRolesPage() {
  const featured = jobs.filter((job) => job.featured);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <section className="border-b-2 border-ink pb-10">
        <p className="inline-block bg-highlight px-1.5 font-hand text-2xl leading-none text-ink">
          the roles everyone sees first
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[0.95] tracking-tight">
          Featured roles
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Featured roles from teams hiring across India get a badge, homepage placement and
          highlighted styling in the job feed. They are chosen by employers, not ranked by an
          algorithm.
        </p>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl tracking-tight">Currently featured</h2>
          <span className="border-2 border-ink bg-card px-2 py-0.5 text-xs font-semibold">
            {featured.length} role{featured.length === 1 ? "" : "s"}
          </span>
        </div>

        {featured.length > 0 ? (
          <div className="mt-6 space-y-5">
            {featured.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="mt-6 border-2 border-ink bg-card p-8 text-center shadow-hard-sm">
            <p className="font-display text-xl">No featured roles right now</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
              Check back soon, or browse every open role on the board.
            </p>
            <Link
              to="/"
              className="mt-5 inline-block border-2 border-ink bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand"
            >
              Browse all roles
            </Link>
          </div>
        )}
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Featured badge",
            body: "A star badge on the listing card so candidates spot it in a long feed.",
          },
          {
            title: "Homepage placement",
            body: "Featured in the hero slot on the board for the length of the listing.",
          },
          {
            title: "Highlighted styling",
            body: "Stronger borders and shadow in the job feed, plus priority in search results.",
          },
        ].map((item) => (
          <div key={item.title} className="border-2 border-ink bg-card p-5 shadow-hard-sm">
            <h3 className="font-display text-lg tracking-tight">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 border-2 border-ink bg-brand p-6 text-white shadow-hard">
        <h2 className="font-display text-2xl tracking-tight">Want your role featured?</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85">
          Choose the Featured package when you post, or add the featured upgrade to any other
          package. Featured listings run for 30 days.
        </p>
        <Link
          to="/post"
          className="mt-5 inline-block border-2 border-ink bg-highlight px-5 py-2.5 text-sm font-bold text-ink shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
        >
          Post a featured role
        </Link>
      </section>
    </div>
  );
}
