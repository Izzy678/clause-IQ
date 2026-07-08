export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row lg:px-8">
        <span className="font-serif text-lg text-primary-text">ClauseIQ</span>
        <p className="text-sm text-muted-text">
          The intelligent workspace for legal document analysis.
        </p>
        <p className="text-sm text-muted-text">
          &copy; {new Date().getFullYear()} ClauseIQ
        </p>
      </div>
    </footer>
  );
}
