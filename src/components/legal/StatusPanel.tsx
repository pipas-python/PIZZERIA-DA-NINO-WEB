"use client";

import Link from "next/link";
import { SiteShell } from "@/components/legal/SiteShell";
import { type Locale, useLocale } from "@/lib/i18n";

type Kind = "notFound" | "error";

const TEXT: Record<
  Locale,
  Record<Kind, { code: string; title: string; body: string }> & {
    home: string;
    menu: string;
    location: string;
    retry: string;
  }
> = {
  de: {
    notFound: {
      code: "404",
      title: "Seite nicht gefunden",
      body: "Diese Seite existiert nicht oder wurde verschoben.",
    },
    error: {
      code: "500",
      title: "Etwas ist schiefgelaufen",
      body: "Bitte versuchen Sie es erneut oder kehren Sie zur Startseite zurück.",
    },
    home: "Zur Startseite",
    menu: "Speisekarte",
    location: "Standort & Kontakt",
    retry: "Erneut versuchen",
  },
  it: {
    notFound: {
      code: "404",
      title: "Pagina non trovata",
      body: "Questa pagina non esiste o è stata spostata.",
    },
    error: {
      code: "500",
      title: "Qualcosa è andato storto",
      body: "Riprova oppure torna alla home page.",
    },
    home: "Torna alla home",
    menu: "Menu",
    location: "Posizione & Contatti",
    retry: "Riprova",
  },
  fr: {
    notFound: {
      code: "404",
      title: "Page introuvable",
      body: "Cette page n'existe pas ou a été déplacée.",
    },
    error: {
      code: "500",
      title: "Une erreur est survenue",
      body: "Veuillez réessayer ou retourner à l'accueil.",
    },
    home: "Retour à l'accueil",
    menu: "Carte",
    location: "Accès & Contact",
    retry: "Réessayer",
  },
  en: {
    notFound: {
      code: "404",
      title: "Page not found",
      body: "This page doesn't exist or has been moved.",
    },
    error: {
      code: "500",
      title: "Something went wrong",
      body: "Please try again or return to the home page.",
    },
    home: "Back to home",
    menu: "Menu",
    location: "Location & Contact",
    retry: "Try again",
  },
};

export function StatusPanel({ kind, onRetry }: { kind: Kind; onRetry?: () => void }) {
  const [locale] = useLocale();
  const t = TEXT[locale];
  const copy = t[kind];
  const linkStyle = {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 44,
    padding: "0.6rem 1.2rem",
    borderRadius: 999,
    border: "2px solid #1d1d1b",
    fontWeight: 700,
    color: "#1d1d1b",
    textDecoration: "none",
  } as const;

  return (
    <SiteShell>
      <div className="container" style={{ padding: "4rem 0", textAlign: "center", color: "#1d1d1b" }}>
        <p style={{ fontSize: "clamp(4rem, 12vw, 8rem)", fontWeight: 900, color: "#c8190e", lineHeight: 1 }}>
          {copy.code}
        </p>
        <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.6rem)", fontWeight: 900, margin: "0.5rem 0" }}>
          {copy.title}
        </h1>
        <p style={{ maxWidth: 480, margin: "0 auto 2rem" }}>{copy.body}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              style={{
                ...linkStyle,
                background: "#c8190e",
                borderColor: "#c8190e",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              {t.retry}
            </button>
          )}
          <Link href="/" style={linkStyle}>
            {t.home}
          </Link>
          <Link href="/#menu" style={linkStyle}>
            {t.menu}
          </Link>
          <Link href="/#location" style={linkStyle}>
            {t.location}
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
