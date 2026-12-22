import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, seniorities } from "../data/jobs";

const fieldClass = "w-full border-2 border-ink bg-card px-3 py-2 text-sm placeholder:text-muted/70";
const labelClass = "block text-xs font-bold tracking-[0.1em] uppercase";
const helpClass = "mt-1.5 text-xs leading-relaxed text-muted";

type PackageId = "standard" | "featured" | "spotlight";

type ListingPackage = {
  id: PackageId;
  name: string;
  price: number;
  duration: string;
  description: string;
  perks: string[];
  badge?: string;
};

const FEATURED_ADD_ON = 199;

const packages: ListingPackage[] = [
  {
    id: "standard",
    name: "Standard",
    price: 99,
    duration: "30 days",
    description: "Everything you need to hire one great AI engineer.",
    perks: [
      "Live job page with your salary range",
      "Listed in search and job feed",
      "Direct applications to your link",
    ],
  },
  {
    id: "featured",
    name: "Featured",
    price: 199,
    duration: "30 days",
    description: "Stand out with a badge and homepage placement.",
    perks: [
      "Everything in Standard",
      "Featured badge on your listing",
      "Homepage + featured-slot placement",
      "Highlighted styling in the job feed",
    ],
    badge: "Most popular",
  },
  {
    id: "spotlight",
    name: "Spotlight",
    price: 349,
    duration: "60 days",
    description: "For teams hiring several AI roles at once.",
    perks: [
      "Everything in Featured",
      "60-day listing",
      "Company blurb on every listing",
      "Priority placement across the board",
    ],
  },
];

export default function PostJobPage() {
  const [packageId, setPackageId] = useState<PackageId>("featured");
  const [featureAddOn, setFeatureAddOn] = useState(false);
  const [customAmount, setCustomAmount] = useState("");
  const [submitted, setSubmitted] = useState<{
    title: string;
    packageName: string;
    total: number;
  } | null>(null);

  const selectedPackage = packages.find((pkg) => pkg.id === packageId) ?? packages[1];
  const featureIncluded = selectedPackage.id === "featured";
  const custom = Number(customAmount);
  const payingCustom = customAmount.trim() !== "" && custom > 0;
  const total = payingCustom
    ? custom
    : selectedPackage.price + (!featureIncluded && featureAddOn ? FEATURED_ADD_ON : 0);

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <h1 className="font-display text-[clamp(2rem,5vw,3rem)] leading-none tracking-tight">
        Post a role
      </h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted">
        Tell candidates what the job actually is: the work, the level, the money. Postings with a
        salary range get roughly twice the applications.
      </p>

      <section aria-labelledby="pricing-heading" className="mt-9">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="pricing-heading" className="font-display text-2xl leading-none tracking-tight">
            Pricing
          </h2>
          <p className="text-sm text-muted">Billed by invoice after your listing is reviewed.</p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {packages.map((pkg) => {
            const selected = pkg.id === packageId;
            const dark = pkg.id === "featured";

            return (
              <label
                key={pkg.id}
                className={`relative flex cursor-pointer flex-col border-2 border-ink p-5 transition-all ${
                  dark ? "bg-ink text-white" : "bg-card text-ink"
                } ${selected ? "shadow-hard" : "shadow-hard-sm hover:shadow-hard"}`}
              >
                <input
                  type="radio"
                  name="package"
                  value={pkg.id}
                  checked={selected}
                  onChange={() => setPackageId(pkg.id)}
                  className="sr-only"
                />
                {pkg.badge ? (
                  <span className="absolute -top-3 left-4 border-2 border-ink bg-highlight px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-ink uppercase">
                    ★ {pkg.badge}
                  </span>
                ) : null}

                <span className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold tracking-[0.14em] uppercase ${
                      dark ? "text-highlight" : "text-brand"
                    }`}
                  >
                    {pkg.name}
                  </span>
                  <span
                    className={`bg-highlight px-1.5 py-0.5 text-[10px] font-bold tracking-[0.1em] text-ink uppercase ${
                      selected ? "" : "invisible"
                    }`}
                  >
                    Selected
                  </span>
                </span>

                <span className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl leading-none">${pkg.price}</span>
                  <span className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>
                    / {pkg.duration}
                  </span>
                </span>

                <span
                  className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}
                >
                  {pkg.description}
                </span>

                <ul className="mt-4 flex-1 space-y-2 text-sm">
                  {pkg.perks.map((perk) => (
                    <li key={perk} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className={dark ? "text-highlight" : "text-brand"}
                      >
                        ✓
                      </span>
                      <span className={dark ? "text-white/85" : undefined}>{perk}</span>
                    </li>
                  ))}
                </ul>

                <span
                  className={`mt-5 border-t pt-3 text-[10px] font-bold tracking-[0.12em] uppercase ${
                    dark ? "border-white/20 text-white/50" : "border-line text-muted"
                  }`}
                >
                  Billed by invoice
                </span>
              </label>
            );
          })}
        </div>
      </section>

      {submitted ? (
        <div className="mt-10 border-2 border-ink bg-card p-6 shadow-hard">
          <p className="font-display text-xl">“{submitted.title}” is ready to publish</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {submitted.packageName} listing at ${submitted.total}. The form validated cleanly, but
            this demo board has no backend or billing, so the role was not published and no payment
            was taken. Wire up an API or database to save postings to the board.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              className="border-2 border-ink bg-brand px-4 py-2 text-sm font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              Edit the posting
            </button>
            <Link
              to="/"
              className="border-2 border-ink px-4 py-2 text-sm font-semibold transition-colors hover:bg-card"
            >
              Back to the board
            </Link>
          </div>
        </div>
      ) : (
        <form
          className="mt-10 space-y-6 border-2 border-ink bg-card p-6 shadow-hard-sm"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setSubmitted({
              title: String(data.get("title") ?? "Untitled role"),
              packageName: selectedPackage.name,
              total,
            });
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashed border-line pb-5">
            <div>
              <h2 className="font-display text-2xl leading-none tracking-tight">Job details</h2>
              <p className="mt-2 text-sm text-muted">Fields marked with * are required.</p>
            </div>
            <span className="border-2 border-ink bg-highlight px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-ink uppercase shadow-hard-sm">
              {selectedPackage.name} listing
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="title" className={labelClass}>
                Job title *
              </label>
              <input
                id="title"
                name="title"
                required
                placeholder="Senior LLM Engineer"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
            <div>
              <label htmlFor="company" className={labelClass}>
                Company *
              </label>
              <input
                id="company"
                name="company"
                required
                placeholder="Kaveri AI"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="companyWebsite" className={labelClass}>
                Company website
              </label>
              <input
                id="companyWebsite"
                name="companyWebsite"
                placeholder="https://example.com"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
            <div>
              <label htmlFor="location" className={labelClass}>
                Location *
              </label>
              <input
                id="location"
                name="location"
                required
                placeholder="Bengaluru, Karnataka"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="workplace" className={labelClass}>
                Work mode
              </label>
              <select id="workplace" name="workplace" className={`mt-1.5 ${fieldClass}`}>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
              </select>
            </div>
            <div>
              <label htmlFor="contractType" className={labelClass}>
                Contract type
              </label>
              <select id="contractType" name="contractType" className={`mt-1.5 ${fieldClass}`}>
                <option>Full-time</option>
                <option>Contract</option>
                <option>Part-time</option>
                <option>Internship</option>
              </select>
            </div>
            <div>
              <label htmlFor="seniority" className={labelClass}>
                Level
              </label>
              <select id="seniority" name="seniority" className={`mt-1.5 ${fieldClass}`}>
                {seniorities.map((level) => (
                  <option key={level}>{level}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="category" className={labelClass}>
                Discipline
              </label>
              <select id="category" name="category" className={`mt-1.5 ${fieldClass}`}>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="skills" className={labelClass}>
              Skills (comma separated) *
            </label>
            <input
              id="skills"
              name="skills"
              required
              placeholder="LLM, PyTorch, RAG"
              className={`mt-1.5 ${fieldClass}`}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="currency" className={labelClass}>
                Currency
              </label>
              <select id="currency" name="currency" className={`mt-1.5 ${fieldClass}`}>
                <option>INR (₹)</option>
              </select>
            </div>
            <div>
              <label htmlFor="salaryMin" className={labelClass}>
                Salary minimum (₹ lakh per year) *
              </label>
              <input
                id="salaryMin"
                name="salaryMin"
                type="number"
                min={0}
                required
                placeholder="28"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
            <div>
              <label htmlFor="salaryMax" className={labelClass}>
                Salary maximum (₹ lakh per year) *
              </label>
              <input
                id="salaryMax"
                name="salaryMax"
                type="number"
                min={0}
                required
                placeholder="42"
                className={`mt-1.5 ${fieldClass}`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="applyTo" className={labelClass}>
              Application link or email *
            </label>
            <input
              id="applyTo"
              name="applyTo"
              required
              placeholder="https://jobs.example.com/senior-llm-engineer"
              className={`mt-1.5 ${fieldClass}`}
            />
            <p className={helpClass}>
              Use the employer&apos;s careers page or a mailto link — candidates apply straight
              there.
            </p>
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              Role description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={6}
              placeholder="What the team does, what this role owns, and why it matters right now."
              className={`mt-1.5 ${fieldClass}`}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="responsibilities" className={labelClass}>
                Responsibilities *
              </label>
              <textarea
                id="responsibilities"
                name="responsibilities"
                required
                rows={4}
                placeholder={"Own retrieval pipelines\nOwn evaluation and monitoring"}
                className={`mt-1.5 ${fieldClass}`}
              />
              <p className={helpClass}>One per line.</p>
            </div>
            <div>
              <label htmlFor="requirements" className={labelClass}>
                Requirements *
              </label>
              <textarea
                id="requirements"
                name="requirements"
                required
                rows={4}
                placeholder={"4+ years production ML\nStrong Python and PyTorch"}
                className={`mt-1.5 ${fieldClass}`}
              />
              <p className={helpClass}>One per line.</p>
            </div>
          </div>

          <div>
            <label htmlFor="about" className={labelClass}>
              About the company *
            </label>
            <textarea
              id="about"
              name="about"
              required
              rows={3}
              placeholder="We build private AI assistants for regulated industries."
              className={`mt-1.5 ${fieldClass}`}
            />
            <p className={helpClass}>Shown on the job page sidebar. One or two sentences.</p>
          </div>

          <div className="space-y-5 border-t-2 border-dashed border-line pt-6">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="feature"
                checked={featureIncluded || featureAddOn}
                disabled={featureIncluded}
                onChange={(event) => setFeatureAddOn(event.target.checked)}
                className="mt-1 size-4 shrink-0 accent-brand"
              />
              <span>
                <span className="text-sm font-semibold">Feature this role (+$199)</span>
                <span className="block text-sm leading-relaxed text-muted">
                  Adds the badge, homepage placement and highlighted styling.
                  {featureIncluded ? " Already included in the Featured package." : ""}
                </span>
              </span>
            </label>

            <div className="max-w-xs">
              <label htmlFor="customAmount" className={labelClass}>
                Or pay an amount you choose
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="font-display text-lg leading-none">$</span>
                <input
                  id="customAmount"
                  name="customAmount"
                  type="number"
                  min={1}
                  step={1}
                  value={customAmount}
                  onChange={(event) => setCustomAmount(event.target.value)}
                  placeholder={String(total)}
                  className={fieldClass}
                />
              </div>
              <p className={helpClass}>
                Leave blank to pay the package price of ${selectedPackage.price}.
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                  Total to pay
                </p>
                <p className="font-display text-4xl leading-none tracking-tight">${total}</p>
                <p className="mt-2 text-xs text-muted">
                  Billed by invoice after your listing is reviewed.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 border-2 border-ink bg-brand px-5 py-2.5 text-sm font-bold tracking-[0.06em] text-white uppercase shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                Submit for review
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-muted">
            Every listing is reviewed before it goes live. Demo mode: postings are saved in this
            browser so the full flow works end to end — connect a database and payments before
            launch to share postings and collect money.
          </p>
        </form>
      )}
    </div>
  );
}
