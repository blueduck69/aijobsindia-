import { Link } from "react-router-dom";

const sections = [
  {
    title: "What we collect",
    body: [
      "AI Jobs India collects the information you give us when you post a role or contact us: company name, role details, salary range, application link or email, and the email address you use to reach us.",
      "We also collect basic, anonymous usage data such as page views and which listings are opened, so we can see which roles candidates actually read. We do not build advertising profiles.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your information to publish and review job postings, reply to enquiries, and improve the board. We do not sell personal data to third parties.",
      "Billing details for paid listings are handled by our payment provider and are not stored on our servers.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "We use a small number of cookies and similar technologies to keep the site working and to measure aggregate usage. You can disable cookies in your browser; some features may stop working.",
    ],
  },
  {
    title: "Retention",
    body: [
      "Job postings are kept for as long as they are live and for a short period afterwards so candidates can still find them. Contact emails are kept only as long as needed to handle the conversation.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask us to correct or delete the information we hold about you, or to send you a copy of it. Email hello@aijobsindia.example and we will respond within 30 days.",
    ],
  },
  {
    title: "Contact",
    body: [
      "Questions about this policy go to hello@aijobsindia.example. We are a small team and a human reads every message.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <p className="inline-block bg-highlight px-1.5 font-hand text-2xl leading-none text-ink">
        your data, briefly
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[0.95] tracking-tight">
        Privacy policy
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
        See also our <Link to="/terms" className="font-semibold text-brand hover:underline">Terms of service</Link>.
      </p>
    </div>
  );
}
