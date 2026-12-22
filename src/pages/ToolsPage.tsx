import { useMemo, useState } from "react";
import { keywordSkills, roleProfiles, type RoleProfile } from "../data/tools";
import { formatLakhs } from "../lib/format";

const stopWords = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "your",
  "you",
  "are",
  "will",
  "have",
  "our",
  "their",
  "they",
  "them",
  "into",
  "over",
  "across",
  "using",
  "work",
  "team",
  "teams",
  "role",
  "roles",
  "job",
  "jobs",
  "plus",
  "strong",
  "years",
  "year",
  "experience",
  "more",
  "than",
  "and",
  "or",
  "of",
  "in",
  "to",
  "a",
  "an",
  "is",
  "be",
  "as",
  "on",
  "at",
  "by",
  "it",
  "we",
  "who",
  "what",
  "where",
  "when",
  "how",
  "can",
  "not",
  "but",
  "all",
  "any",
  "has",
  "had",
  "was",
  "were",
  "been",
  "being",
  "would",
  "should",
  "could",
  "may",
  "might",
  "must",
  "need",
  "needs",
  "help",
  "helps",
  "make",
  "makes",
  "built",
  "build",
  "own",
  "owns",
  "working",
  "about",
  "also",
  "such",
  "some",
  "other",
  "well",
  "very",
  "just",
  "only",
  "both",
  "each",
  "most",
  "many",
  "much",
  "these",
  "those",
  "there",
  "here",
  "then",
  "once",
  "while",
  "before",
  "after",
  "under",
  "within",
  "without",
  "between",
  "through",
  "during",
  "against",
  "because",
  "if",
  "so",
  "no",
  "yes",
  "up",
  "down",
  "out",
  "off",
]);

function containsTerm(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(text);
}

function extractKeywords(text: string): string[] {
  const lower = text.toLowerCase();
  const found = new Set<string>();

  for (const skill of keywordSkills) {
    if (containsTerm(lower, skill)) found.add(skill);
  }

  const words = lower.match(/[a-z][a-z+#.]{2,}/g) ?? [];
  const counts = new Map<string, number>();
  for (const word of words) {
    if (stopWords.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }

  const frequent = [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([word]) => word);

  for (const word of frequent) found.add(word);

  return [...found].slice(0, 30);
}

function formatLabel(term: string): string {
  if (term === "llm") return "LLM";
  if (term === "llms") return "LLMs";
  if (term === "nlp") return "NLP";
  if (term === "rag") return "RAG";
  if (term === "sql") return "SQL";
  if (term === "rlhf") return "RLHF";
  if (term === "mlops") return "MLOps";
  if (term === "cuda") return "CUDA";
  if (term === "gpu") return "GPU";
  if (term === "jax") return "JAX";
  if (term === "vllm") return "vLLM";
  if (term === "aws") return "AWS";
  if (term === "gcp") return "GCP";
  if (term === "api" || term === "apis" || term === "rest apis") return "REST APIs";
  if (term === "figma") return "Figma";
  return term.charAt(0).toUpperCase() + term.slice(1);
}

function RoleComparisonTool() {
  const [leftId, setLeftId] = useState(roleProfiles[0].id);
  const [rightId, setRightId] = useState(roleProfiles[1].id);

  const left = roleProfiles.find((role) => role.id === leftId) ?? roleProfiles[0];
  const right = roleProfiles.find((role) => role.id === rightId) ?? roleProfiles[1];

  const { shared, onlyLeft, onlyRight } = useMemo(() => {
    const leftSkills = new Set(left.skills.map((skill) => skill.toLowerCase()));
    const rightSkills = new Set(right.skills.map((skill) => skill.toLowerCase()));
    return {
      shared: left.skills.filter((skill) => rightSkills.has(skill.toLowerCase())),
      onlyLeft: left.skills.filter((skill) => !rightSkills.has(skill.toLowerCase())),
      onlyRight: right.skills.filter((skill) => !leftSkills.has(skill.toLowerCase())),
    };
  }, [left, right]);

  const midpoint = (role: RoleProfile) => (role.salaryMin + role.salaryMax) / 2;
  const salaryGap = Math.round(Math.abs(midpoint(left) - midpoint(right)));

  return (
    <div className="border-2 border-ink bg-card p-5 shadow-hard sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
            Role A
          </span>
          <select
            value={leftId}
            onChange={(event) => setLeftId(event.target.value)}
            className="mt-2 w-full border-2 border-ink bg-paper px-3 py-2 text-sm font-semibold"
          >
            {roleProfiles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.title}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
            Role B
          </span>
          <select
            value={rightId}
            onChange={(event) => setRightId(event.target.value)}
            className="mt-2 w-full border-2 border-ink bg-paper px-3 py-2 text-sm font-semibold"
          >
            {roleProfiles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {[left, right].map((role, index) => (
          <div key={`${role.id}-${index}`} className="border-2 border-ink bg-paper p-4">
            <p className="inline-block bg-highlight px-1.5 font-hand text-xl leading-none">
              {index === 0 ? "Role A" : "Role B"}
            </p>
            <h3 className="mt-2 font-display text-xl tracking-tight">{role.title}</h3>
            <p className="mt-1 font-display text-lg text-brand tabular-nums">
              {formatLakhs(role.salaryMin)}–{formatLakhs(role.salaryMax)}{" "}
              <span className="font-sans text-xs font-medium text-muted">per year (India)</span>
            </p>

            <h4 className="mt-4 text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Day to day
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm">
              {role.dayToDay.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 className="mt-4 text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Career progression
            </h4>
            <ol className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-semibold">
              {role.progression.map((step, stepIndex) => (
                <li key={step} className="flex items-center gap-1.5">
                  <span className="border border-ink bg-card px-1.5 py-0.5">{step}</span>
                  {stepIndex < role.progression.length - 1 && <span aria-hidden="true">→</span>}
                </li>
              ))}
            </ol>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-bold tracking-[0.12em] text-muted uppercase">Pros</h4>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {role.pros.map((item) => (
                    <li key={item} className="border-l-4 border-brand pl-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
                  Cons
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {role.cons.map((item) => (
                    <li key={item} className="border-l-4 border-flame pl-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 border-2 border-ink bg-wash p-4">
        <h3 className="font-display text-lg tracking-tight">Side by side</h3>
        <p className="mt-2 text-sm">
          Midpoint salary gap:{" "}
          <strong className="tabular-nums">{formatLakhs(salaryGap)}</strong> per year. Higher
          midpoint:{" "}
          <strong>{midpoint(left) >= midpoint(right) ? left.title : right.title}</strong>.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Shared skills
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {shared.length > 0 ? (
                shared.map((skill) => (
                  <span key={skill} className="border border-ink bg-highlight px-2 py-0.5 text-xs">
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-sm text-muted">No overlap</span>
              )}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Only {left.title}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {onlyLeft.map((skill) => (
                <span key={skill} className="border border-ink bg-card px-2 py-0.5 text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Only {right.title}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {onlyRight.map((skill) => (
                <span key={skill} className="border border-ink bg-card px-2 py-0.5 text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeKeywordAnalyser() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysed, setAnalysed] = useState(false);

  const result = useMemo(() => {
    const keywords = extractKeywords(jobDescription);
    const matched = keywords.filter((keyword) => containsTerm(resume, keyword));
    const missing = keywords.filter((keyword) => !containsTerm(resume, keyword));
    const coverage = keywords.length > 0 ? Math.round((matched.length / keywords.length) * 100) : 0;

    const wordCount = resume.trim().split(/\s+/).filter(Boolean).length;
    const lowerResume = resume.toLowerCase();
    const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resume);
    const hasPhone = /(\+?\d[\d\s-]{8,}\d)/.test(resume);
    const hasExperience = /experience|employment|work history/i.test(resume);
    const hasEducation = /education|degree|b\.?tech|m\.?tech|bachelor|master/i.test(resume);
    const hasSkills = /skills|technical skills|technologies/i.test(resume);
    const bulletCount = (resume.match(/^\s*[-•*]/gm) ?? []).length;

    const checks = [
      {
        label: "Contact email present",
        pass: hasEmail,
        fix: "Add a professional email address at the top of your resume.",
      },
      {
        label: "Phone number present",
        pass: hasPhone,
        fix: "Add a phone number with country code so recruiters can call you.",
      },
      {
        label: "Experience section found",
        pass: hasExperience,
        fix: "Add a clear Experience heading with your roles and dates.",
      },
      {
        label: "Education section found",
        pass: hasEducation,
        fix: "Add an Education heading with your degree and institute.",
      },
      {
        label: "Skills section found",
        pass: hasSkills,
        fix: "Add a Skills section listing your tools and languages.",
      },
      {
        label: "Resume length between 300 and 1200 words",
        pass: wordCount >= 300 && wordCount <= 1200,
        fix:
          wordCount < 300
            ? "Your resume is short. Add detail about projects, impact and tools."
            : "Your resume is long. Cut older roles and keep two pages at most.",
      },
      {
        label: "Uses bullet points",
        pass: bulletCount >= 3,
        fix: "Use bullet points for achievements so scanning is easy for recruiters and ATS.",
      },
    ];

    const suggestions: string[] = [];
    if (missing.length > 0) {
      suggestions.push(
        `Add the missing keywords where they are true for your work: ${missing
          .slice(0, 8)
          .map(formatLabel)
          .join(", ")}.`,
      );
    }
    if (coverage < 60 && keywords.length > 0) {
      suggestions.push("Rewrite your summary to mirror the job title and top skills in the post.");
    }
    if (/\btable\b|columns/i.test(lowerResume)) {
      suggestions.push("Avoid tables and columns. Many ATS tools read them out of order.");
    }
    for (const check of checks) {
      if (!check.pass) suggestions.push(check.fix);
    }
    if (suggestions.length === 0) {
      suggestions.push("Strong coverage. Tailor each bullet with numbers where you can.");
    }

    return { keywords, matched, missing, coverage, checks, suggestions, wordCount };
  }, [resume, jobDescription]);

  const scoreTone =
    result.coverage >= 70 ? "bg-highlight" : result.coverage >= 40 ? "bg-wash" : "bg-card";

  return (
    <div className="border-2 border-ink bg-card p-5 shadow-hard sm:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
            Your resume
          </span>
          <textarea
            value={resume}
            onChange={(event) => setResume(event.target.value)}
            rows={10}
            placeholder="Paste your resume text here. Nothing leaves your browser."
            className="mt-2 w-full resize-y border-2 border-ink bg-paper p-3 text-sm"
          />
        </label>
        <label className="block">
          <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
            Job description
          </span>
          <textarea
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            rows={10}
            placeholder="Paste the AI or ML job description you are applying to."
            className="mt-2 w-full resize-y border-2 border-ink bg-paper p-3 text-sm"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setAnalysed(true)}
          disabled={resume.trim() === "" || jobDescription.trim() === ""}
          className="border-2 border-ink bg-highlight px-5 py-2.5 text-sm font-bold tracking-[0.04em] uppercase shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
        >
          Analyse resume
        </button>
        <button
          type="button"
          onClick={() => {
            setResume("");
            setJobDescription("");
            setAnalysed(false);
          }}
          className="border-2 border-ink bg-card px-4 py-2.5 text-sm font-semibold"
        >
          Clear
        </button>
        <span className="text-xs text-muted">Runs fully in your browser. 100% private.</span>
      </div>

      {analysed && resume.trim() !== "" && jobDescription.trim() !== "" && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
            <div className={`border-2 border-ink p-4 text-center shadow-hard-sm ${scoreTone}`}>
              <p className="text-xs font-bold tracking-[0.12em] uppercase">Keyword coverage</p>
              <p className="mt-1 font-display text-4xl tabular-nums">{result.coverage}%</p>
              <p className="mt-1 text-xs">
                {result.matched.length} of {result.keywords.length} keywords
              </p>
            </div>
            <div className="border-2 border-ink bg-paper p-4">
              <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
                Actionable suggestions
              </p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {result.suggestions.map((suggestion) => (
                  <li key={suggestion} className="flex gap-2">
                    <span aria-hidden="true">→</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="border-2 border-ink bg-paper p-4">
              <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
                Matched keywords ({result.matched.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.matched.length > 0 ? (
                  result.matched.map((keyword) => (
                    <span
                      key={keyword}
                      className="border border-ink bg-highlight px-2 py-0.5 text-xs font-medium"
                    >
                      {formatLabel(keyword)}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-muted">No matches yet.</span>
                )}
              </div>
            </div>
            <div className="border-2 border-ink bg-paper p-4">
              <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
                Missing keywords ({result.missing.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.missing.length > 0 ? (
                  result.missing.map((keyword) => (
                    <span key={keyword} className="border border-ink bg-card px-2 py-0.5 text-xs">
                      {formatLabel(keyword)}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-muted">Every keyword is covered.</span>
                )}
              </div>
            </div>
          </div>

          <div className="border-2 border-ink bg-paper p-4">
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">
              ATS compatibility check
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {result.checks.map((check) => (
                <li key={check.label} className="flex items-start gap-2 text-sm">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center border border-ink text-xs font-bold ${
                      check.pass ? "bg-brand text-white" : "bg-card"
                    }`}
                  >
                    {check.pass ? "✓" : "!"}
                  </span>
                  <span>
                    {check.label}
                    {!check.pass && (
                      <span className="block text-xs text-muted">{check.fix}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <section className="border-b-2 border-ink pb-10">
        <p className="inline-block bg-highlight px-1.5 font-hand text-2xl leading-none text-ink">
          free, private, no sign-up
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[0.95] tracking-tight">
          Free AI career tools
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Practical tools for AI and ML job seekers in India. Compare career paths, tune your
          resume for applicant tracking systems, and check salary ranges in INR. Everything runs in
          your browser.
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="flex flex-col border-2 border-ink bg-card p-6 shadow-hard">
          <div className="flex items-start justify-between gap-3">
            <div className="flex size-12 items-center justify-center border-2 border-ink bg-wash text-brand">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6"
                aria-hidden="true"
              >
                <path d="M4 8h14" />
                <path d="M14 4l4 4-4 4" />
                <path d="M20 16H6" />
                <path d="M10 12l-4 4 4 4" />
              </svg>
            </div>
            <span className="inline-flex items-center gap-1 border-2 border-ink bg-brand px-2.5 py-1 text-xs font-bold text-white">
              ✦ New
            </span>
          </div>
          <h2 className="mt-5 font-display text-2xl tracking-tight">
            AI Role Comparison Tool
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Compare two AI career paths side by side. See salary differences, skill overlap,
            day-to-day work, career progression, and pros &amp; cons for 10 AI roles in the Indian
            market.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {[
              "10 AI roles to compare",
              "Salary & skills overlap",
              "Career progression paths",
              "100% private",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="font-bold text-brand">
                  ↗
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#role-comparison"
            className="mt-6 inline-flex items-center justify-center gap-2 border-2 border-ink bg-brand px-5 py-3 text-sm font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            Try it free <span aria-hidden="true">→</span>
          </a>
        </article>

        <article className="flex flex-col border-2 border-ink bg-card p-6 shadow-hard">
          <div className="flex size-12 items-center justify-center border-2 border-ink bg-wash text-brand">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
              aria-hidden="true"
            >
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5" />
              <path d="M9 13h6" />
              <path d="M9 17h4" />
            </svg>
          </div>
          <h2 className="mt-5 font-display text-2xl tracking-tight">
            Resume Keyword Analyser
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Optimise your resume for AI and ML roles. Get instant feedback on keyword coverage,
            ATS compatibility, and actionable suggestions.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {[
              "ATS compatibility check",
              "Keyword analysis",
              "Instant feedback",
              "100% private",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="font-bold text-brand">
                  ↗
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#resume-analyser"
            className="mt-6 inline-flex items-center justify-center gap-2 border-2 border-ink bg-brand px-5 py-3 text-sm font-bold text-white shadow-hard-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            Try it free <span aria-hidden="true">→</span>
          </a>
        </article>
      </section>

      <section id="role-comparison" className="mt-14 scroll-mt-24">
        <h2 className="font-display text-2xl tracking-tight">AI Role Comparison Tool</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Pick two roles to see pay bands in lakhs per annum (LPA), shared skills and where each
          path leads.
        </p>
        <div className="mt-5">
          <RoleComparisonTool />
        </div>
      </section>

      <section id="resume-analyser" className="mt-14 scroll-mt-24">
        <h2 className="font-display text-2xl tracking-tight">Resume Keyword Analyser</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Paste your resume and the job description. The tool finds missing keywords and checks
          basic ATS formatting.
        </p>
        <div className="mt-5">
          <ResumeKeywordAnalyser />
        </div>
      </section>
    </div>
  );
}
