export default function DashboardPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="display text-4xl text-primary-text">Your workspace</h1>
      <p className="mt-4 text-lg text-secondary-text">
        Upload a legal document to get started. Document upload and analysis are
        coming next.
      </p>

      <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
        <p className="text-sm text-muted-text">
          Drag and drop a PDF, DOCX, or TXT file here
        </p>
        <p className="mt-2 text-xs text-muted-text">Coming soon</p>
      </div>
    </div>
  );
}
