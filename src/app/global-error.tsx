"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="de">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f4f4f4", color: "#1d1d1b" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: "2rem" }}>
          <div>
            <p style={{ fontSize: "5rem", fontWeight: 900, color: "#c8190e", margin: 0 }}>500</p>
            <h1>Pizzeria da Nino · Technischer Fehler</h1>
            <p>Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.</p>
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: 44,
                padding: "0.6rem 1.4rem",
                borderRadius: 999,
                border: 0,
                background: "#c8190e",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Erneut versuchen
            </button>{" "}
            {/* Hard navigation on purpose: global-error replaces the root layout, so the router may be broken. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ marginLeft: 12, color: "#1d1d1b", fontWeight: 700 }}>
              Startseite
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
