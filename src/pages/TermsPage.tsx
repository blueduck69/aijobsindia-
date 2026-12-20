import { Link } from "react-router-dom";

const sections = [
  {
    title: "Using the board",
    body: [
      "AI Jobs India is provided as-is for browsing and posting AI and machine learning roles. You may use it for lawful purposes only and must not attempt to disrupt the service or scrape it in a way that degrades it for others.",
    ],
  },
  {
    title: "Job postings",
    body: [
      "Employers are responsible for the accuracy of their postings, including salary ranges, locations and requirements. Postings are reviewed before publication, but review is not a guarantee of accuracy or suitability.",
      "We may remove or edit a posting that violates these terms, is misleading, or is reported as fraudulent.",
    ],
  },
  {
    title: "Applications",
    body: [
      "AI Jobs India does not process applications. When you apply, you are sent to the employer's own link or email address, and their terms and privacy policy apply from that point.",
    ],
  },
  {
    title: "Paid listings",
    body: [
      "Paid packages are billed after review, as described on the post-a-job page. Prices and durations may change; the terms in force at the time you post apply to that listing.",
      "Featured placement is labelled as paid. It is not presented as an organic ranking.",
    ],
  },
  {
    title: "No warranty",
    body: [
      "The board is provided without warranty of any kind. We are not liable for losses arising from your use of the site, from a posting, or from a third-party link.",
    ],
  },
  {
    title: "Contact",
    body: [
      "Questions about these terms go to hello@aijobsindia.example.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <p className="inline-block bg-highlight px-1.5 font-hand text-2xl leading-none text-ink">
        the fine print, kept short
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[0.95] tracking-tight">
        Terms of service
      </h1>
      <p className="mt-4 text-sm text-muted">Last updated December 2, 2026</p>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.title} className="border-b-2 border-line pb-8 last:border-b-0">
            <h2 className="font-display text-xl tracking-tight">{section.title}</h2>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-10 text-sm text-muted">
        See also our <Link to="/privacy" className="font-semibold text-brand hover:underline">Privacy policy</Link>.
      </p>
    </div>
  );
}
