"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="route-fallback">
      <div className="container">
        <div className="route-fallback-sheet">
          <div className="sheet-folio">
            <span className="site-url">victorbalaban.com</span>
          </div>
          <h1>Unable to display this page</h1>
          <p>
            An unexpected rendering error occurred. Try reloading the view or
            return to the profile card.
          </p>
          <div className="sheet-actions">
            <button className="btn btn--ink" type="button" onClick={reset}>
              Reload view
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
