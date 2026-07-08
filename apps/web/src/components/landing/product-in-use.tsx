import { FadeIn } from "../fade-in";

const clauses = [
  "Confidentiality",
  "Termination",
  "Payment",
  "Non-Compete",
  "Governing Law",
  "Indemnification",
];

const risks = [
  {
    level: "High",
    tone: "text-risk bg-risk/10 border-risk/20",
    title: "Broad non-compete",
    detail:
      "Restricts the employee for 24 months across any competing business nationwide—likely unenforceable and heavily one-sided.",
  },
  {
    level: "Medium",
    tone: "text-warning bg-warning/10 border-warning/20",
    title: "Auto-renewal without notice",
    detail:
      "The agreement renews automatically unless cancelled 90 days in advance. Easy to miss.",
  },
  {
    level: "Low",
    tone: "text-success bg-success/10 border-success/20",
    title: "Undefined \u201creasonable notice\u201d",
    detail:
      "Termination requires \u201creasonable notice,\u201d which isn\u2019t defined anywhere in the document.",
  },
];

const details = [
  { label: "Parties", value: "Northwind Ltd. & J. Carter" },
  { label: "Effective", value: "Jan 1, 2026" },
  { label: "Term", value: "12 months" },
  { label: "Jurisdiction", value: "Delaware, US" },
];

function AppFrame() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/10">
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-border bg-background px-5 py-3.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        <div className="mx-auto flex items-center gap-2 rounded-md bg-surface px-3 py-1 text-xs text-muted-text">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
          </svg>
          Employment_Agreement.pdf
        </div>
      </div>

      <div className="grid lg:grid-cols-[0.85fr_1fr]">
        {/* Document preview */}
        <div className="hidden border-r border-border bg-background-secondary/50 p-6 lg:block">
          <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <div className="font-serif text-sm text-primary-text">
              Employment Agreement
            </div>
            <div className="mt-4 space-y-2">
              {[
                "w-full",
                "w-11/12",
                "w-full",
                "w-4/5",
                "w-full",
                "w-3/4",
              ].map((w, i) => (
                <div key={i} className={`h-2 rounded bg-primary-text/8 ${w}`} />
              ))}
            </div>
            <div className="mt-5 rounded-md bg-accent/10 p-3">
              <div className="h-2 w-2/3 rounded bg-accent/25" />
              <div className="mt-2 h-2 w-full rounded bg-accent/20" />
              <div className="mt-2 h-2 w-5/6 rounded bg-accent/20" />
            </div>
            <div className="mt-5 space-y-2">
              {["w-full", "w-10/12", "w-full", "w-2/3"].map((w, i) => (
                <div key={i} className={`h-2 rounded bg-primary-text/8 ${w}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Analysis panel */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 items-center rounded-full bg-primary-text px-2.5 text-[11px] font-medium tracking-wide text-background uppercase">
              Analysis
            </span>
            <span className="text-xs text-muted-text">Completed in 8s</span>
          </div>

          {/* Summary */}
          <h4 className="mt-6 text-xs font-medium tracking-widest text-muted-text uppercase">
            Summary
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-secondary-text">
            A one-year employment agreement between Northwind Ltd. and J. Carter.
            Compensation and duties are clearly defined, but the restrictive
            covenants and renewal terms favor the employer and deserve review.
          </p>

          {/* Clauses */}
          <h4 className="mt-7 text-xs font-medium tracking-widest text-muted-text uppercase">
            Key clauses
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {clauses.map((c) => (
              <span
                key={c}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs text-primary-text"
              >
                {c}
              </span>
            ))}
          </div>

          {/* Risks */}
          <h4 className="mt-7 text-xs font-medium tracking-widest text-muted-text uppercase">
            Risks flagged
          </h4>
          <div className="mt-3 space-y-3">
            {risks.map((r) => (
              <div
                key={r.title}
                className="rounded-lg border border-border bg-background/60 p-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${r.tone}`}
                  >
                    {r.level}
                  </span>
                  <span className="text-sm font-medium text-primary-text">
                    {r.title}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-secondary-text">
                  {r.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Details */}
          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5">
            {details.map((d) => (
              <div key={d.label}>
                <div className="text-[11px] tracking-widest text-muted-text uppercase">
                  {d.label}
                </div>
                <div className="mt-1 text-sm text-primary-text">{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductInUse() {
  return (
    <section id="product" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-widest text-accent uppercase">
              ClauseIQ in use
            </p>
            <h2 className="display mt-6 text-3xl text-primary-text sm:text-4xl lg:text-[2.75rem]">
              Upload a document. Get a clear, structured read.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-secondary-text">
              Here&apos;s what an analysis looks like—an employment agreement,
              broken down into a summary, its key clauses, flagged risks, and the
              details that are easy to miss.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="mt-14">
            <AppFrame />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
