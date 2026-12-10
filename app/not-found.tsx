import Link from "next/link";

export default function NotFound() {
  return (
    <main className="route-fallback">
      <div className="container">
        <div className="route-fallback-sheet">
          <div className="sheet-folio">
            <span className="site-url">victorbalaban.com</span>
          </div>
          <h1>Page not found</h1>
          <p>
            The page you requested is not available on this site. Return to the
            main profile card or browse open-source tools from there.
          </p>
          <div className="sheet-actions">
            <Link className="btn btn--ink" href="/">
              Return home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
