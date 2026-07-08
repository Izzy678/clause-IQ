const docTypes = ["Contracts", "NDAs", "Leases", "Employment", "Policies"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft warm wash behind the type */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background-secondary/70 to-background"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-40 pb-24 lg:px-8 lg:pt-48 lg:pb-32">
        <div className="max-w-4xl">
          <p className="opacity-0-start animate-fade-in-up text-sm font-medium tracking-widest text-accent uppercase">
            AI legal document analysis
          </p>

          <h1 className="opacity-0-start animate-fade-in-up animation-delay-150 display mt-6 text-[2.85rem] text-primary-text sm:text-6xl lg:text-[5.25rem]">
            Understand any legal
            <br />
            document in minutes.
          </h1>

          <p className="opacity-0-start animate-fade-in-up animation-delay-300 mt-8 max-w-xl text-lg leading-relaxed text-secondary-text">
            ClauseIQ reads contracts, agreements, and policies the way a careful
            lawyer would—summarizing the essentials, extracting key clauses, and
            flagging risks in plain English.
          </p>

          <div className="opacity-0-start animate-fade-in-up animation-delay-450 mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#product"
              className="inline-flex items-center justify-center rounded-full bg-primary-text px-7 py-3.5 text-sm font-medium text-background transition-all duration-300 hover:bg-primary-text/85"
            >
              Analyze a document
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3.5 text-sm font-medium text-primary-text transition-all duration-300 hover:bg-background-secondary"
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="opacity-0-start animate-fade-in-up animation-delay-450 mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-8">
          <span className="text-xs tracking-widest text-muted-text uppercase">
            Works with
          </span>
          {docTypes.map((type) => (
            <span key={type} className="text-sm text-secondary-text">
              {type}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
